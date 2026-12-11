//! API keys for the cloud interpreters, kept in the operating system's
//! credential store (macOS Keychain, Windows Credential Manager) instead of
//! the webview's localStorage.

const SERVICE: &str = "SemioVis";
const NAMES: [&str; 4] = ["anthropic", "gemini", "openai", "mistral"];

fn entry(name: &str) -> Result<keyring::Entry, String> {
    if !NAMES.contains(&name) {
        return Err(format!("unknown key: {name}"));
    }
    keyring::Entry::new(SERVICE, &format!("api-key-{name}")).map_err(|e| e.to_string())
}

/// The stored key, or None when there is none.
#[tauri::command]
pub fn secret_get(name: String) -> Result<Option<String>, String> {
    match entry(&name)?.get_password() {
        Ok(v) => Ok(Some(v)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(e) => Err(e.to_string()),
    }
}

/// Store a key; an empty value deletes it.
#[tauri::command]
pub fn secret_set(name: String, value: String) -> Result<(), String> {
    let e = entry(&name)?;
    let value = value.trim();
    if value.is_empty() {
        return match e.delete_credential() {
            Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
            Err(err) => Err(err.to_string()),
        };
    }
    e.set_password(value).map_err(|err| err.to_string())
}
