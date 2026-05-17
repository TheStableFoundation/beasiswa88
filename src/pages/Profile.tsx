import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  SmbcloudAuthEnvironment,
  useAccount,
} from "../context/AccountContext";

type SignupResult = {
  message: string;
  code?: number | null;
};

type AccountStatus =
  | "NotFound"
  | { Ready: { access_token: string } }
  | { Incomplete: { status: number } };

export default function ProfilePage() {
  const {
    loggedIn,
    user,
    accessToken,
    onLoggedIn,
    onLoggedOut,
    smbcloudAuthEnvironment,
    setSmbcloudAuthEnvironment,
  } = useAccount();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState<"signin" | "signup" | "delete" | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDebugBuild, setIsDebugBuild] = useState(false);

  useEffect(() => {
    const loadBuildMode = async () => {
      try {
        const response = await invoke<boolean>("is_debug_build");
        setIsDebugBuild(response);
      } catch {
        setIsDebugBuild(false);
      }
    };

    void loadBuildMode();
  }, []);

  const handleSignup = async () => {
    setPending("signup");
    setInfoMessage(null);
    setErrorMessage(null);

    try {
      const result = await invoke<SignupResult>("signup_user", {
        input: { email: email.trim(), password },
        authEnvironment: smbcloudAuthEnvironment,
      });
      setInfoMessage(
        result.message ||
          "Akun berhasil dibuat. Cek email kamu dulu sebelum mencoba masuk.",
      );
      setPassword("");
      setMode("signin");
    } catch (error) {
      setErrorMessage(extractErrorMessage(error));
    } finally {
      setPending(null);
    }
  };

  const handleSignin = async () => {
    setPending("signin");
    setInfoMessage(null);
    setErrorMessage(null);

    try {
      const result = await invoke<AccountStatus>("sign_in_user", {
        input: { email: email.trim(), password },
        authEnvironment: smbcloudAuthEnvironment,
      });

      if (isReadyStatus(result)) {
        await onLoggedIn(result.Ready.access_token);
        setPassword("");
        setInfoMessage("Kamu sudah masuk. Lanjutkan dari halaman chat atau beasiswa.");
        return;
      }

      if (isIncompleteStatus(result)) {
        setErrorMessage(
          "Akun belum siap dipakai. Biasanya ini berarti email kamu masih perlu dikonfirmasi.",
        );
        return;
      }

      setErrorMessage("Email atau password belum cocok.");
    } catch (error) {
      setErrorMessage(extractErrorMessage(error));
    } finally {
      setPending(null);
    }
  };

  const handleLogout = async () => {
    try {
      if (accessToken) {
        await invoke("sign_out_user", {
          accessToken,
          authEnvironment: smbcloudAuthEnvironment,
        });
      }
    } catch {
      // Local sign-out still matters even if the remote call fails.
    } finally {
      await onLoggedOut();
      setInfoMessage("Kamu sudah keluar dari akun ini.");
    }
  };

  const handleDelete = async () => {
    if (!accessToken) {
      return;
    }

    const confirmed = window.confirm(
      "Hapus akun ini permanen? Tindakan ini tidak bisa dibatalkan.",
    );

    if (!confirmed) {
      return;
    }

    setPending("delete");
    setInfoMessage(null);
    setErrorMessage(null);

    try {
      await invoke("delete_current_user", {
        accessToken,
        authEnvironment: smbcloudAuthEnvironment,
      });
      await onLoggedOut();
      setInfoMessage("Akun kamu sudah dihapus dari aplikasi ini.");
    } catch (error) {
      setErrorMessage(extractErrorMessage(error));
    } finally {
      setPending(null);
    }
  };

  const handleEnvironmentChange = async (
    nextEnvironment: SmbcloudAuthEnvironment,
  ) => {
    if (nextEnvironment === smbcloudAuthEnvironment) {
      return;
    }

    try {
      await setSmbcloudAuthEnvironment(nextEnvironment);
      setInfoMessage(`Lingkungan auth dipindah ke ${nextEnvironment}.`);
      setErrorMessage(null);
      if (loggedIn) {
        await onLoggedOut();
      }
    } catch (error) {
      setErrorMessage(extractErrorMessage(error));
    }
  };

  return (
    <section className="page">
      {infoMessage ? <div className="info-banner">{infoMessage}</div> : null}
      {errorMessage ? <div className="error-banner">{errorMessage}</div> : null}

      {loggedIn && user ? (
        <div className="profile-layout">
          <article className="profile-panel section">
            <div className="section__eyebrow">Akun aktif</div>
            <h1 className="section__title">{user.email}</h1>
            <p className="section__copy">
              Sesi kamu tersimpan di perangkat ini. Kamu bisa lanjut lihat jalur beasiswa atau buka chat AI kapan saja.
            </p>

            <div className="grid grid--2">
              <article className="card">
                <h2 className="card__title">Status akun</h2>
                <p className="card__copy">Masuk dengan email dan password via smbCloud Auth.</p>
              </article>
              <article className="card">
                <h2 className="card__title">Lingkungan aktif</h2>
                <p className="card__copy">{smbcloudAuthEnvironment}</p>
              </article>
            </div>
          </article>

          <aside className="profile-panel section">
            <div className="section__eyebrow">Tindakan</div>
            <h2 className="section__title">Kelola sesi kamu</h2>
            <div className="row-actions">
              <button type="button" className="button" onClick={handleLogout}>
                Keluar
              </button>
              <button
                type="button"
                className="button-danger"
                onClick={handleDelete}
                disabled={pending === "delete"}
              >
                {pending === "delete" ? "Menghapus..." : "Hapus akun"}
              </button>
            </div>

            {isDebugBuild ? (
              <div className="section">
                <p className="muted">
                  Mode debug aktif. Kamu bisa pindah antara development dan production untuk auth serta telemetry.
                </p>
                <div className="segment">
                  {(["development", "production"] as const).map((environment) => (
                    <button
                      key={environment}
                      type="button"
                      className={
                        environment === smbcloudAuthEnvironment
                          ? "segment__button segment__button--active"
                          : "segment__button"
                      }
                      onClick={() => void handleEnvironmentChange(environment)}
                    >
                      {environment}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : (
        <div className="auth-layout">
          <article className="auth-panel section">
            <div className="section__eyebrow">Masuk atau daftar</div>
            <h1 className="section__title">Simpan progres kamu di Beasiswa88.</h1>
            <p className="section__copy">
              Auth di sini sederhana saja: email dan password. Setelah masuk, kamu bisa pakai chat AI dan simpan sesi di perangkat ini.
            </p>

            <div className="segment">
              <button
                type="button"
                className={
                  mode === "signin"
                    ? "segment__button segment__button--active"
                    : "segment__button"
                }
                onClick={() => setMode("signin")}
              >
                Masuk
              </button>
              <button
                type="button"
                className={
                  mode === "signup"
                    ? "segment__button segment__button--active"
                    : "segment__button"
                }
                onClick={() => setMode("signup")}
              >
                Daftar
              </button>
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                placeholder="kamu@example.com"
                autoComplete="email"
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                placeholder="Minimal satu password yang kamu ingat"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </div>

            <div className="row-actions">
              {mode === "signin" ? (
                <button
                  type="button"
                  className="button"
                  onClick={handleSignin}
                  disabled={pending === "signin" || !email.trim() || !password}
                >
                  {pending === "signin" ? "Masuk..." : "Masuk"}
                </button>
              ) : (
                <button
                  type="button"
                  className="button"
                  onClick={handleSignup}
                  disabled={pending === "signup" || !email.trim() || !password}
                >
                  {pending === "signup" ? "Mendaftar..." : "Buat akun"}
                </button>
              )}
            </div>
          </article>

          <article className="card section">
            <div className="section__eyebrow">Catatan kecil</div>
            <h2 className="section__title">Biar alurnya jelas</h2>
            <ul className="list">
              <li className="list-item">
                <span className="list-item__bullet" />
                <div>
                  <strong>Daftar dulu, cek email.</strong>
                  Beberapa akun butuh konfirmasi email sebelum bisa dipakai untuk masuk.
                </div>
              </li>
              <li className="list-item">
                <span className="list-item__bullet" />
                <div>
                  <strong>Sesi tersimpan di perangkat.</strong>
                  Jadi kamu tidak perlu login ulang setiap kali membuka aplikasi ini.
                </div>
              </li>
              <li className="list-item">
                <span className="list-item__bullet" />
                <div>
                  <strong>Mode development ada di debug build.</strong>
                  Itu cuma untuk testing. Versi biasa akan fokus ke production.
                </div>
              </li>
            </ul>

            {isDebugBuild ? (
              <div className="section">
                <p className="muted">Pilih lingkungan auth untuk build debug ini.</p>
                <div className="segment">
                  {(["development", "production"] as const).map((environment) => (
                    <button
                      key={environment}
                      type="button"
                      className={
                        environment === smbcloudAuthEnvironment
                          ? "segment__button segment__button--active"
                          : "segment__button"
                      }
                      onClick={() => void handleEnvironmentChange(environment)}
                    >
                      {environment}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        </div>
      )}
    </section>
  );
}

function isReadyStatus(
  value: AccountStatus,
): value is { Ready: { access_token: string } } {
  return typeof value === "object" && value !== null && "Ready" in value;
}

function isIncompleteStatus(
  value: AccountStatus,
): value is { Incomplete: { status: number } } {
  return typeof value === "object" && value !== null && "Incomplete" in value;
}

function extractErrorMessage(error: unknown) {
  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object") {
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }

    if ("Error" in error && error.Error && typeof error.Error === "object") {
      const nested = error.Error as { message?: string };
      if (typeof nested.message === "string") {
        return nested.message;
      }
    }
  }

  return "Ada masalah saat memproses permintaan akun kamu.";
}
