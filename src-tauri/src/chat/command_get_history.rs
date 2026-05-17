use super::ChatMessagePayload;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use {
    super::ENGINE,
    onde::inference::ChatRole,
};

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
#[tauri::command]
pub async fn chat_get_history() -> Vec<ChatMessagePayload> {
    ENGINE
        .history()
        .await
        .into_iter()
        .map(|message| ChatMessagePayload {
            role: match message.role {
                ChatRole::User => "user".to_string(),
                ChatRole::Assistant => "assistant".to_string(),
                ChatRole::System => "system".to_string(),
            },
            content: message.content,
        })
        .collect()
}

#[cfg(not(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
)))]
#[tauri::command]
pub async fn chat_get_history() -> Vec<ChatMessagePayload> {
    Vec::new()
}
