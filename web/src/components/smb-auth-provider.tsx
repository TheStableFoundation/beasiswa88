"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type SmbAuthEnvironment = "development" | "production";

type AccountUser = {
  email: string;
  name: string;
};

type AuthContextValue = {
  status: "loading" | "authenticated" | "anonymous";
  busy: boolean;
  user: AccountUser | null;
  accessToken: string | null;
  environmentName: SmbAuthEnvironment;
  environmentOverride: SmbAuthEnvironment | null;
  showDebugSettings: boolean;
  signUp: (email: string, password: string) => Promise<string>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  updateEnvironment: (nextOverride: SmbAuthEnvironment | null) => void;
};

type RuntimeModule = typeof import("@smbcloud/sdk-auth");

const STORAGE_KEY = "beasiswa88.web.auth.access_token";
const ENVIRONMENT_OVERRIDE_KEY = "beasiswa88.web.auth.environment";
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isValidEnvironment(value: string | null): value is SmbAuthEnvironment {
  return value === "development" || value === "production";
}

function automaticEnvironment(): SmbAuthEnvironment {
  if (typeof window === "undefined") {
    return "production";
  }

  const hostname = window.location.hostname;
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1"
  ) {
    return "development";
  }

  return "production";
}

function storedEnvironmentOverride(): SmbAuthEnvironment | null {
  if (typeof window === "undefined") {
    return null;
  }

  const override = window.localStorage.getItem(ENVIRONMENT_OVERRIDE_KEY);
  return isValidEnvironment(override) ? override : null;
}

function queryEnvironmentOverride(): SmbAuthEnvironment | null {
  if (typeof window === "undefined") {
    return null;
  }

  const override = new URLSearchParams(window.location.search).get("env");
  return isValidEnvironment(override) ? override : null;
}

function resolvedEnvironment(): SmbAuthEnvironment {
  return (
    queryEnvironmentOverride() ||
    storedEnvironmentOverride() ||
    automaticEnvironment()
  );
}

function shouldShowDebugSettings() {
  if (typeof window === "undefined") {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  const hostname = window.location.hostname;

  return (
    params.get("debug") === "1" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1"
  );
}

function normalizedError(error: unknown) {
  if (!error) return "Permintaan gagal.";
  if (typeof error === "string") return error;
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return "Permintaan gagal.";
}

function isReadyStatus(
  result: unknown,
): result is { Ready: { access_token: string } } {
  return typeof result === "object" && result !== null && "Ready" in result;
}

function isIncompleteStatus(
  result: unknown,
): result is { Incomplete: unknown } {
  return typeof result === "object" && result !== null && "Incomplete" in result;
}

function runtimeEnvironmentValue(
  runtime: RuntimeModule,
  environmentName: SmbAuthEnvironment,
) {
  return environmentName === "development"
    ? runtime.Environment.Dev
    : runtime.Environment.Production;
}

function requiredPublicValue(name: string, value: string | undefined) {
  if (value && value.length > 0) {
    return value;
  }

  throw new Error(`${name} belum diisi.`);
}

function clientConfig(environmentName: SmbAuthEnvironment) {
  return environmentName === "development"
    ? {
        appId: requiredPublicValue(
          "NEXT_PUBLIC_SMBCLOUD_APP_ID_DEV",
          process.env.NEXT_PUBLIC_SMBCLOUD_APP_ID_DEV,
        ),
        appSecret: requiredPublicValue(
          "NEXT_PUBLIC_SMBCLOUD_APP_SECRET_DEV",
          process.env.NEXT_PUBLIC_SMBCLOUD_APP_SECRET_DEV,
        ),
      }
    : {
        appId: requiredPublicValue(
          "NEXT_PUBLIC_SMBCLOUD_APP_ID_PRODUCTION",
          process.env.NEXT_PUBLIC_SMBCLOUD_APP_ID_PRODUCTION,
        ),
        appSecret: requiredPublicValue(
          "NEXT_PUBLIC_SMBCLOUD_APP_SECRET_PRODUCTION",
          process.env.NEXT_PUBLIC_SMBCLOUD_APP_SECRET_PRODUCTION,
        ),
      };
}

async function loadRuntime(): Promise<RuntimeModule> {
  const runtime = await import("@smbcloud/sdk-auth");
  await runtime.default();
  return runtime;
}

async function loadProfile(
  runtime: RuntimeModule,
  environmentName: SmbAuthEnvironment,
  accessToken: string,
) {
  const config = clientConfig(environmentName);
  const profile = await runtime.me_with_client(
    runtimeEnvironmentValue(runtime, environmentName),
    config.appId,
    config.appSecret,
    accessToken,
  );

  return {
    email: profile?.email ?? "",
    name: profile?.name ?? profile?.email ?? "User",
  };
}

export function SmbAuthProvider({ children }: { children: ReactNode }) {
  const runtimeRef = useRef<RuntimeModule | null>(null);
  const [status, setStatus] = useState<
    "loading" | "authenticated" | "anonymous"
  >("loading");
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [environmentName, setEnvironmentName] =
    useState<SmbAuthEnvironment>("production");
  const [environmentOverride, setEnvironmentOverride] =
    useState<SmbAuthEnvironment | null>(null);
  const [showDebugSettings, setShowDebugSettings] = useState(false);

  async function ensureRuntime() {
    if (runtimeRef.current) {
      return runtimeRef.current;
    }

    const runtime = await loadRuntime();
    runtimeRef.current = runtime;
    return runtime;
  }

  function clearSession() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    setUser(null);
    setAccessToken(null);
    setStatus("anonymous");
  }

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      const nextEnvironment = resolvedEnvironment();
      const nextOverride = storedEnvironmentOverride();

      setEnvironmentName(nextEnvironment);
      setEnvironmentOverride(nextOverride);
      setShowDebugSettings(shouldShowDebugSettings());

      if (typeof window === "undefined") {
        setStatus("anonymous");
        return;
      }

      const token = window.localStorage.getItem(STORAGE_KEY);
      if (!token) {
        setStatus("anonymous");
        return;
      }

      try {
        const runtime = await ensureRuntime();
        const profile = await loadProfile(runtime, nextEnvironment, token);

        if (!active) return;

        setUser(profile);
        setAccessToken(token);
        setStatus("authenticated");
      } catch {
        if (!active) return;
        clearSession();
      }
    };

    void initialize();

    return () => {
      active = false;
    };
  }, []);

  async function signUp(email: string, password: string) {
    setBusy(true);
    try {
      const runtime = await ensureRuntime();
      const config = clientConfig(environmentName);
      const result = await runtime.signup_with_client(
        runtimeEnvironmentValue(runtime, environmentName),
        config.appId,
        config.appSecret,
        email.trim(),
        password,
      );

      return result?.message || "Akun jadi. Cek email dulu sebelum masuk.";
    } catch (error) {
      throw new Error(normalizedError(error));
    } finally {
      setBusy(false);
    }
  }

  async function signIn(email: string, password: string) {
    setBusy(true);
    try {
      const runtime = await ensureRuntime();
      const config = clientConfig(environmentName);
      const result = await runtime.login_with_client(
        runtimeEnvironmentValue(runtime, environmentName),
        config.appId,
        config.appSecret,
        email.trim(),
        password,
      );

      if (!isReadyStatus(result)) {
        if (isIncompleteStatus(result)) {
          throw new Error("Akun belum siap. Cek email dulu.");
        }

        throw new Error("Email atau password belum cocok.");
      }

      const token = result.Ready.access_token;
      const profile = await loadProfile(runtime, environmentName, token);

      window.localStorage.setItem(STORAGE_KEY, token);
      setAccessToken(token);
      setUser(profile);
      setStatus("authenticated");
    } catch (error) {
      clearSession();
      throw new Error(normalizedError(error));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      if (!accessToken) {
        clearSession();
        return;
      }

      const runtime = await ensureRuntime();
      const config = clientConfig(environmentName);

      await runtime.logout_with_client(
        runtimeEnvironmentValue(runtime, environmentName),
        config.appId,
        config.appSecret,
        accessToken,
      );
    } catch {
      // Clear local session even if logout fails.
    } finally {
      clearSession();
      setBusy(false);
    }
  }

  async function deleteAccount() {
    setBusy(true);
    try {
      if (!accessToken) {
        clearSession();
        return;
      }

      const runtime = await ensureRuntime();
      const config = clientConfig(environmentName);

      await runtime.remove_with_client(
        runtimeEnvironmentValue(runtime, environmentName),
        config.appId,
        config.appSecret,
        accessToken,
      );

      clearSession();
    } catch (error) {
      throw new Error(normalizedError(error));
    } finally {
      setBusy(false);
    }
  }

  function updateEnvironment(nextOverride: SmbAuthEnvironment | null) {
    if (typeof window === "undefined") {
      return;
    }

    if (nextOverride) {
      window.localStorage.setItem(ENVIRONMENT_OVERRIDE_KEY, nextOverride);
    } else {
      window.localStorage.removeItem(ENVIRONMENT_OVERRIDE_KEY);
    }

    runtimeRef.current = null;
    window.localStorage.removeItem(STORAGE_KEY);

    const nextEnvironment =
      queryEnvironmentOverride() || nextOverride || automaticEnvironment();

    setEnvironmentName(nextEnvironment);
    setEnvironmentOverride(nextOverride);
    setUser(null);
    setAccessToken(null);
    setStatus("anonymous");
  }

  return (
    <AuthContext.Provider
      value={{
        status,
        busy,
        user,
        accessToken,
        environmentName,
        environmentOverride,
        showDebugSettings,
        signUp,
        signIn,
        signOut,
        deleteAccount,
        updateEnvironment,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useSmbAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useSmbAuth must be used within SmbAuthProvider");
  }

  return context;
}
