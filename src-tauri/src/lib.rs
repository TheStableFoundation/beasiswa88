pub mod chat;
pub mod constants;
pub mod events;
pub mod setup;
mod smbcloud;

use chat::{
    chat_clear_history, chat_get_history, chat_get_status, chat_load_model, chat_send_message,
    chat_unload_model,
};
use smbcloud::{
    current_user, delete_current_user, sign_in_user, sign_out_user, signup_user,
    switch_smbcloud_environment,
};

#[tauri::command]
fn is_debug_build() -> bool {
    cfg!(debug_assertions)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            setup::setup(app)?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            chat_load_model,
            chat_unload_model,
            chat_get_status,
            chat_send_message,
            chat_clear_history,
            chat_get_history,
            is_debug_build,
            signup_user,
            sign_in_user,
            current_user,
            sign_out_user,
            delete_current_user,
            switch_smbcloud_environment,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
