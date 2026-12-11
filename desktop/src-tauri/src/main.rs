// SemioVis — Tauri v2 entry point.
// No console window behind the app on Windows release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod secrets;
mod sidecar;

use tauri::Manager;

fn main() {
    let app = tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .manage(sidecar::Backend::default())
        .invoke_handler(tauri::generate_handler![
            sidecar::backend_info,
            secrets::secret_get,
            secrets::secret_set
        ])
        .setup(|app| {
            sidecar::start(app.handle().clone());
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building SemioVis");

    app.run(|handle, event| {
        if let tauri::RunEvent::Exit = event {
            handle.state::<sidecar::Backend>().stop();
        }
    });
}
