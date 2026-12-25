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

/** Configuration errors name environment variables, which mean nothing to a student. */
function readableError(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  if (!message || message.includes("NEXT_PUBLIC_")) {
    return "Layanan akun sedang tidak tersedia. Coba lagi nanti.";
  }
  return message;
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
      setMessage(readableError(error));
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
      setMessage(readableError(error));
    }
  }

  if (status === "loading") {
    return (
      <div className="account-grid">
        <article className="auth-card">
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
          <article className="auth-card">
            <h1>{user.email}</h1>
            <p>Kamu sudah masuk.</p>

            <div className="account-meta-grid">
              <div className="account-meta-card">
                <span className="auth-label">Status</span>
                <strong>Aktif</strong>
              </div>
              <div className="account-meta-card">
                <span className="auth-label">Environment</span>
                <strong>{environmentLabel}</strong>
              </div>
            </div>

            <div className="actions">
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
            <article className="auth-card">
              <h2>Environment auth</h2>
              <p>Dipakai sekarang: {environmentLabel}.</p>
              <div className="account-badge-row">
                <span className="tag">
                  Override: {environmentOverride ?? "automatic"}
                </span>
              </div>
              <div className="actions">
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
      <article className="auth-card">
        <h1>{mode === "signup" ? "Buat akun" : "Masuk"}</h1>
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

      <aside className="auth-aside">
        <p>
          Setelah daftar, cek emailmu. Akun tidak wajib untuk memakai rencana 88
          hari.
        </p>

        {showDebugSettings ? (
          <div className="auth-debug-block">
            <p className="auth-label">Debug</p>
            <div className="account-badge-row">
              <span className="tag">Sekarang: {environmentLabel}</span>
              <span className="tag">
                Override: {environmentOverride ?? "automatic"}
              </span>
            </div>
            <div className="actions">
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
      </aside>
    </div>
  );
}
