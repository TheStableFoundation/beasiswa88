#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use super::ENGINE;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
#[tauri::command]
pub async fn chat_clear_history() -> Result<String, String> {
    if ENGINE.is_loaded().await {
        let history_count = ENGINE.history().await.len();
        ENGINE.clear_history().await;
        Ok(format!("Cleared chat history ({history_count} entries)."))
    } else {
        Ok("No chat model loaded.".to_string())
    }
}

#[cfg(not(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
)))]
#[tauri::command]
pub async fn chat_clear_history() -> Result<String, String> {
    Ok("Chat is not supported on this platform yet.".to_string())
}
