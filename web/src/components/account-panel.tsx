"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSmbAuth } from "@/components/smb-auth-provider";
import { ConfirmDialog } from "@/components/confirm-dialog";

type Mode = "signup" | "signin";

function idleMessage(mode: Mode) {
  return mode === "signup"
    ? "Buat akun dulu. Lalu cek emailmu."
    : "Masuk pakai akun Beasiswa88 kamu.";
}

export function AccountPanel() {
  const {
    status,
    busy,
    user,
    environmentName,
    environmentOverride,
    showDebugSettings,
    signIn,
    signOut,
    signUp,
    deleteAccount,
    updateEnvironment,
  } = useSmbAuth();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(idleMessage("signin"));
  const [tone, setTone] = useState<"neutral" | "success" | "error">(
    "neutral",
  );

  useEffect(() => {
    setTone("neutral");
    setMessage(idleMessage(mode));
  }, [mode]);

  const environmentLabel = useMemo(() => {
    return environmentName === "development" ? "Development" : "Production";
  }, [environmentName]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      if (mode === "signup") {
        const nextMessage = await signUp(email, password);
        setTone("success");
        setMessage(nextMessage);
        setPassword("");
        return;
      }

      await signIn(email, password);
      setTone("success");
      setMessage("Kamu sudah masuk.");
    } catch (error) {
      setTone("error");
      setMessage(error instanceof Error ? error.message : "Permintaan gagal.");
    }
  }

  async function confirmDelete() {
    setShowDeleteConfirm(false);
    try {
      await deleteAccount();
      setTone("success");
      setMessage("Akun sudah dihapus.");
    } catch (error) {
      setTone("error");
      setMessage(error instanceof Error ? error.message : "Permintaan gagal.");
    }
  }

  if (status === "loading") {
    return (
      <div className="account-grid">
        <article className="content-card auth-card">
          <div className="eyebrow">Account</div>
          <h1>Memuat akun...</h1>
          <p>Sedang cek sesi kamu.</p>
        </article>
      </div>
    );
  }

  if (status === "authenticated" && user) {
    return (
      <>
        <ConfirmDialog
          open={showDeleteConfirm}
          title="Hapus akun permanen?"
          message="Ini tidak bisa dibatalkan. Semua data kamu akan dihapus."
          confirmLabel="Ya, hapus akun"
          cancelLabel="Batal"
          onConfirm={() => void confirmDelete()}
          onCancel={() => setShowDeleteConfirm(false)}
        />

        <div className="account-grid">
          <article className="content-card auth-card auth-card--wide">
            <div className="eyebrow">Akun</div>
            <h1>{user.email}</h1>
            <p>Kamu sudah masuk.</p>

            <div className="account-meta-grid">
              <div className="account-meta-card">
                <span className="content-card__eyebrow">Status</span>
                <strong>Aktif</strong>
              </div>
              <div className="account-meta-card">
                <span className="content-card__eyebrow">Environment</span>
                <strong>{environmentLabel}</strong>
              </div>
            </div>

            <div className="hero-actions">
              <button type="button" className="button" onClick={() => void signOut()} disabled={busy}>
                {busy ? "Tunggu..." : "Keluar"}
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={busy}
              >
                Hapus akun
              </button>
            </div>
          </article>

          {showDebugSettings ? (
            <article className="content-card auth-card">
              <div className="eyebrow">Debug</div>
              <h2>Environment auth</h2>
              <p>Dipakai sekarang: {environmentLabel}.</p>
              <div className="account-badge-row">
                <span className="tag-pill">
                  Override: {environmentOverride ?? "automatic"}
                </span>
              </div>
              <div className="hero-actions">
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => updateEnvironment("development")}
                  disabled={busy}
                >
                  Development
                </button>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => updateEnvironment("production")}
                  disabled={busy}
                >
                  Production
                </button>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => updateEnvironment(null)}
                  disabled={busy || !environmentOverride}
                >
                  Automatic
                </button>
              </div>
            </article>
          ) : null}
        </div>
      </>
    );
  }

  return (
    <div className="account-grid">
      <article className="content-card auth-card auth-card--wide">
        <div className="eyebrow">Account</div>
        <h1>{mode === "signup" ? "Buat akun" : "Masuk"}</h1>
        <p>{mode === "signup" ? "Bikin akun Beasiswa88 dulu." : "Masuk pakai akunmu."}</p>

        <div className={`auth-notice auth-notice--${tone}`}>
          {message}
        </div>

        <div className="auth-segment">
          <button
            type="button"
            className={mode === "signin" ? "button" : "button button--secondary"}
            onClick={() => setMode("signin")}
            disabled={busy}
          >
            Masuk
          </button>
          <button
            type="button"
            className={mode === "signup" ? "button" : "button button--secondary"}
            onClick={() => setMode("signup")}
            disabled={busy}
          >
            Daftar
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={busy}
              placeholder="kamu@example.com"
              className="auth-input"
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={busy}
              placeholder="Minimal 8 karakter"
              className="auth-input"
            />
          </label>

          <button type="submit" className="button auth-submit" disabled={busy}>
            {busy ? "Tunggu..." : mode === "signup" ? "Buat akun" : "Masuk"}
          </button>
        </form>
      </article>

      <article className="content-card auth-card">
        <div className="eyebrow">Catatan</div>
        <h2>Biar jelas</h2>
        <ul className="stack-list">
          <li>
            <strong>Cek email setelah daftar</strong>
            <span>Beberapa akun perlu konfirmasi dulu.</span>
          </li>
          <li>
            <strong>Pakai environment yang benar</strong>
            <span>Local biasanya development. Public site biasanya production.</span>
          </li>
          <li>
            <strong>Kredensial ini public-client</strong>
            <span>Gunakan NEXT_PUBLIC_SMBCLOUD_APP_ID_* dan NEXT_PUBLIC_SMBCLOUD_APP_SECRET_*.</span>
          </li>
        </ul>

        {showDebugSettings ? (
          <div className="auth-debug-block">
            <p className="content-card__eyebrow">Debug</p>
            <div className="account-badge-row">
              <span className="tag-pill">Sekarang: {environmentLabel}</span>
              <span className="tag-pill">
                Override: {environmentOverride ?? "automatic"}
              </span>
            </div>
            <div className="hero-actions">
              <button
                type="button"
                className="button button--secondary"
                onClick={() => updateEnvironment("development")}
                disabled={busy}
              >
                Development
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => updateEnvironment("production")}
                disabled={busy}
              >
                Production
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => updateEnvironment(null)}
                disabled={busy || !environmentOverride}
              >
                Automatic
              </button>
            </div>
          </div>
        ) : null}
      </article>
    </div>
  );
}
