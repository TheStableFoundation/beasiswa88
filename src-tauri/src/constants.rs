use serde::{Deserialize, Serialize};

pub const STORE: &str = ".beasiswa88.dat";
pub const ACCOUNT_STORE: &str = ".account.dat";
pub const SMBCLOUD_AUTH_ENV_KEY: &str = "smbcloud_auth_environment";

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "snake_case")]
pub enum ChatStatus {
    Unloaded,
    Loading,
    Ready,
    Generating,
    Error,
}
