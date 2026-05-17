import { LazyStore } from "@tauri-apps/plugin-store";

export const STORE_ACCOUNT = ".account.dat";
export const STORE_ACCESS_TOKEN_KEY = "access_token";
export const STORE_PROVIDER_KEY = "provider";
export const STORE_SMBCLOUD_AUTH_ENV_KEY = "smbcloud_auth_environment";

export function storeAccount() {
  return new LazyStore(STORE_ACCOUNT);
}
