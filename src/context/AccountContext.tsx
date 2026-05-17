import React, { createContext, useContext, useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  STORE_ACCESS_TOKEN_KEY,
  STORE_PROVIDER_KEY,
  STORE_SMBCLOUD_AUTH_ENV_KEY,
  storeAccount,
} from "../lib/store";

export type AccountUser = {
  email: string;
  name: string;
};

export type SmbcloudAuthEnvironment = "development" | "production";

const DEFAULT_SMBCLOUD_AUTH_ENVIRONMENT: SmbcloudAuthEnvironment =
  import.meta.env.DEV ? "development" : "production";

type AccountContextType = {
  loggedIn: boolean;
  accessToken?: string;
  user?: AccountUser;
  provider?: "smbcloud";
  smbcloudAuthEnvironment: SmbcloudAuthEnvironment;
  setSmbcloudAuthEnvironment: (
    environment: SmbcloudAuthEnvironment,
  ) => Promise<void>;
  onLoggedOut: () => Promise<void>;
  onLoggedIn: (accessToken: string) => Promise<void>;
};

const AccountContext = createContext<AccountContextType>({
  loggedIn: false,
  accessToken: undefined,
  user: undefined,
  provider: undefined,
  smbcloudAuthEnvironment: DEFAULT_SMBCLOUD_AUTH_ENVIRONMENT,
  setSmbcloudAuthEnvironment: async () => undefined,
  onLoggedOut: async () => undefined,
  onLoggedIn: async () => undefined,
});

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [accessToken, setAccessToken] = useState<string>();
  const [user, setUser] = useState<AccountUser>();
  const [provider, setProvider] = useState<"smbcloud">();
  const [smbcloudAuthEnvironment, setSmbcloudAuthEnvironmentState] =
    useState<SmbcloudAuthEnvironment>(DEFAULT_SMBCLOUD_AUTH_ENVIRONMENT);

  const syncEnvironment = async (environment: SmbcloudAuthEnvironment) => {
    await invoke("switch_smbcloud_environment", {
      authEnvironment: environment,
    });
  };

  const onLoggedOut = async () => {
    const store = storeAccount();
    await store.delete(STORE_ACCESS_TOKEN_KEY);
    await store.delete(STORE_PROVIDER_KEY);
    setLoggedIn(false);
    setAccessToken(undefined);
    setUser(undefined);
    setProvider(undefined);
  };

  const onLoggedIn = async (token: string) => {
    const store = storeAccount();
    await store.set(STORE_ACCESS_TOKEN_KEY, token);
    await store.set(STORE_PROVIDER_KEY, "smbcloud");
    const nextUser = await loadUser(token, smbcloudAuthEnvironment);
    setUser(nextUser);
    setProvider("smbcloud");
    setLoggedIn(true);
    setAccessToken(token);
  };

  const setSmbcloudAuthEnvironment = async (
    environment: SmbcloudAuthEnvironment,
  ) => {
    const store = storeAccount();
    await store.set(STORE_SMBCLOUD_AUTH_ENV_KEY, environment);
    setSmbcloudAuthEnvironmentState(environment);
    await syncEnvironment(environment);
  };

  useEffect(() => {
    const init = async () => {
      try {
        const store = storeAccount();
        const storedEnvironment =
          (await store.get<SmbcloudAuthEnvironment>(
            STORE_SMBCLOUD_AUTH_ENV_KEY,
          )) ?? DEFAULT_SMBCLOUD_AUTH_ENVIRONMENT;
        const storedToken = await store.get<string>(STORE_ACCESS_TOKEN_KEY);

        setSmbcloudAuthEnvironmentState(storedEnvironment);
        await syncEnvironment(storedEnvironment);

        if (!storedToken) {
          setReady(true);
          return;
        }

        const nextUser = await loadUser(storedToken, storedEnvironment);
        setUser(nextUser);
        setProvider("smbcloud");
        setLoggedIn(true);
        setAccessToken(storedToken);
      } catch (error) {
        console.error("Failed to initialise account state", error);
        await onLoggedOut();
      } finally {
        setReady(true);
      }
    };

    void init();
  }, []);

  if (!ready) {
    return (
      <div className="page-container">
        <section className="empty-panel">
          <div className="section__eyebrow">Beasiswa88</div>
          <h1 className="section__title">Menyiapkan akun</h1>
          <p className="section__copy">
            Kami lagi memuat sesi kamu di perangkat ini.
          </p>
        </section>
      </div>
    );
  }

  return (
    <AccountContext.Provider
      value={{
        loggedIn,
        accessToken,
        user,
        provider,
        smbcloudAuthEnvironment,
        setSmbcloudAuthEnvironment,
        onLoggedOut,
        onLoggedIn,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  return useContext(AccountContext);
}

async function loadUser(
  accessToken: string,
  smbcloudAuthEnvironment: SmbcloudAuthEnvironment,
): Promise<AccountUser> {
  const currentUser = await invoke<{ email: string }>("current_user", {
    accessToken,
    authEnvironment: smbcloudAuthEnvironment,
  });

  return {
    email: currentUser.email,
    name: currentUser.email,
  };
}
