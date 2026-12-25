use std::{env, fs, path::Path};

/// The smbCloud credentials that `src/smbcloud/mod.rs` reads with `option_env!`.
const SMBCLOUD_KEYS: [&str; 4] = [
    "SMBCLOUD_APP_ID_DEV",
    "SMBCLOUD_APP_SECRET_DEV",
    "SMBCLOUD_APP_ID_PRODUCTION",
    "SMBCLOUD_APP_SECRET_PRODUCTION",
];

fn main() {
    pass_smbcloud_env();
    tauri_build::build()
}

/// `option_env!` only sees the compiler's environment, not `.env` files.
/// Pass the credentials from the repo's `.env` to the compiler, unless the
/// environment already sets them (the release workflow does).
fn pass_smbcloud_env() {
    let manifest_dir = env::var("CARGO_MANIFEST_DIR").expect("CARGO_MANIFEST_DIR is set by cargo");
    let env_file = Path::new(&manifest_dir).join("../.env");

    println!("cargo:rerun-if-changed={}", env_file.display());
    for key in SMBCLOUD_KEYS {
        println!("cargo:rerun-if-env-changed={key}");
    }

    let Ok(contents) = fs::read_to_string(&env_file) else {
        return;
    };

    for line in contents.lines() {
        let line = line.trim();
        let line = line.strip_prefix("export ").unwrap_or(line);
        let Some((key, value)) = line.split_once('=') else {
            continue;
        };
        let key = key.trim();
        let value = value.trim().trim_matches('"').trim_matches('\'');

        if SMBCLOUD_KEYS.contains(&key) && env::var_os(key).is_none() && !value.is_empty() {
            println!("cargo:rustc-env={key}={value}");
        }
    }
}
