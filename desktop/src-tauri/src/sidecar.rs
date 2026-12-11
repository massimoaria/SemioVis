//! Backend sidecar: starts the bundled FastAPI binary, learns its port and
//! waits until it answers, then exposes {state, port, token} to the UI.
//!
//! - The backend binds port 0 and prints `SEMIOVIS_PORT=<n>` on stdout.
//! - A random per-launch token is passed in SEMIOVIS_TOKEN; the UI sends it in
//!   X-SemioVis-Token, so no other local process can drive the API.
//! - The backend gets our PID (PARENT_PID) and exits if we disappear; on a
//!   normal exit we kill it ourselves (RunEvent::Exit).
//! - All backend output goes to <app log dir>/backend.log.

use std::fs::{self, File, OpenOptions};
use std::io::{BufRead, BufReader, Read, Write};
use std::net::{Ipv4Addr, SocketAddr, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::sync::Mutex;
use std::time::{Duration, Instant};

use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager};

const PORT_PREFIX: &str = "SEMIOVIS_PORT=";
const DEV_PORT: u16 = 8000;
const START_TIMEOUT: Duration = Duration::from_secs(90);

#[derive(Clone, Serialize, Default)]
pub struct BackendInfo {
    /// "starting" | "ready" | "error"
    pub state: String,
    pub port: u16,
    pub token: String,
    pub error: String,
    pub log_dir: String,
}

#[derive(Default)]
pub struct Backend {
    info: Mutex<BackendInfo>,
    child: Mutex<Option<Child>>,
}

impl Backend {
    fn update(&self, app: &AppHandle, f: impl FnOnce(&mut BackendInfo)) {
        let snapshot = {
            let mut info = self.info.lock().unwrap();
            f(&mut info);
            info.clone()
        };
        let _ = app.emit("backend-state", snapshot);
    }

    /// Kill the backend (and, through its shutdown, llama-server).
    pub fn stop(&self) {
        if let Some(mut child) = self.child.lock().unwrap().take() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
}

#[tauri::command]
pub fn backend_info(state: tauri::State<'_, Backend>) -> BackendInfo {
    state.info.lock().unwrap().clone()
}

fn exe(name: &str) -> String {
    if cfg!(windows) {
        format!("{name}.exe")
    } else {
        name.to_string()
    }
}

fn random_token() -> String {
    let mut buf = [0u8; 32];
    getrandom::fill(&mut buf).expect("OS random generator unavailable");
    buf.iter().map(|b| format!("{b:02x}")).collect()
}

/// True once GET /health answers 200 (no HTTP client dependency needed).
fn health_ok(port: u16) -> bool {
    let addr = SocketAddr::from((Ipv4Addr::LOCALHOST, port));
    let Ok(mut stream) = TcpStream::connect_timeout(&addr, Duration::from_millis(500)) else {
        return false;
    };
    let _ = stream.set_read_timeout(Some(Duration::from_secs(2)));
    if stream
        .write_all(b"GET /health HTTP/1.0\r\nHost: 127.0.0.1\r\n\r\n")
        .is_err()
    {
        return false;
    }
    let mut head = [0u8; 12];
    stream.read_exact(&mut head).is_ok() && head[9..12] == *b"200"
}

pub fn start(app: AppHandle) {
    let state = app.state::<Backend>();

    // `cargo tauri dev`: the developer runs the backend by hand on port 8000.
    if cfg!(debug_assertions) {
        state.update(&app, |i| {
            i.state = "ready".into();
            i.port = DEV_PORT;
        });
        return;
    }

    let log_dir = app.path().app_log_dir().unwrap_or_else(|_| std::env::temp_dir());
    state.update(&app, |i| {
        i.state = "starting".into();
        i.log_dir = log_dir.display().to_string();
    });

    if let Err(e) = spawn(&app, &log_dir) {
        state.update(&app, |i| {
            i.state = "error".into();
            i.error = e;
        });
    }
}

fn spawn(app: &AppHandle, log_dir: &Path) -> Result<(), String> {
    let res = app.path().resource_dir().map_err(|e| e.to_string())?;
    // `"resources": ["../bin/**/*"]` lands under <resources>/_up_/bin on every OS.
    let bin = res.join("_up_").join("bin");
    let backend: PathBuf = bin.join("semiovis_api").join(exe("semiovis_api"));
    let llama: PathBuf = bin.join("llama").join(exe("llama-server"));
    if !backend.is_file() {
        return Err(format!("Backend not found at {}", backend.display()));
    }

    let data_dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&data_dir).map_err(|e| e.to_string())?;
    fs::create_dir_all(log_dir).map_err(|e| e.to_string())?;
    let log_path = log_dir.join("backend.log");
    let log = OpenOptions::new()
        .create(true)
        .append(true)
        .open(&log_path)
        .map_err(|e| format!("Cannot open {}: {e}", log_path.display()))?;
    let stderr_log = log.try_clone().map_err(|e| e.to_string())?;

    let token = random_token();
    let mut cmd = Command::new(&backend);
    // Run from the data dir so no stray .env file is ever picked up.
    cmd.current_dir(&data_dir)
        .env("API_PORT", "0")
        .env("API_HOST", "127.0.0.1")
        .env("APP_ENV", "production")
        .env("SEMIOVIS_TOKEN", &token)
        .env("PARENT_PID", std::process::id().to_string())
        .env("DATA_DIR", &data_dir)
        .env("LLM_DIR", data_dir.join("llm"))
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::from(stderr_log));
    if llama.is_file() {
        cmd.env("LLAMA_SERVER_PATH", &llama);
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }

    let mut child = cmd
        .spawn()
        .map_err(|e| format!("Cannot start backend: {e}"))?;
    let stdout = child.stdout.take().expect("stdout is piped");
    app.state::<Backend>().child.lock().unwrap().replace(child);

    let app = app.clone();
    std::thread::spawn(move || watch(app, stdout, log, token));
    Ok(())
}

/// Read the port line, wait for /health, then keep copying stdout to the log.
fn watch(app: AppHandle, stdout: std::process::ChildStdout, mut log: File, token: String) {
    let state = app.state::<Backend>();
    let mut lines = BufReader::new(stdout).lines();
    let started = Instant::now();

    let port = loop {
        match lines.next() {
            Some(Ok(line)) => {
                let _ = writeln!(log, "{line}");
                if let Some(p) = line.strip_prefix(PORT_PREFIX) {
                    if let Ok(p) = p.trim().parse::<u16>() {
                        break Some(p);
                    }
                }
            }
            _ => break None, // stdout closed: the backend exited
        }
    };

    let ready = port.is_some_and(|p| {
        while started.elapsed() < START_TIMEOUT {
            if health_ok(p) {
                return true;
            }
            std::thread::sleep(Duration::from_millis(250));
        }
        false
    });

    match (port, ready) {
        (Some(p), true) => state.update(&app, |i| {
            i.state = "ready".into();
            i.port = p;
            i.token = token;
        }),
        _ => state.update(&app, |i| {
            i.state = "error".into();
            i.error = "The analysis engine did not start. See backend.log in the log folder."
                .into();
        }),
    }

    for line in lines.map_while(Result::ok) {
        let _ = writeln!(log, "{line}");
    }
}
