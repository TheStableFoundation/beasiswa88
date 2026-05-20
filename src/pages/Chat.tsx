import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from "@tauri-apps/api/event";
import { Link } from "react-router-dom";
import { useAccount } from "../context/AccountContext";
import {
  TAURI_CHAT_CLEAR_HISTORY,
  TAURI_CHAT_GET_HISTORY,
  TAURI_CHAT_GET_STATUS,
  TAURI_CHAT_LOAD_MODEL,
  TAURI_CHAT_SEND_MESSAGE,
} from "../lib/tauri";

type ChatStatus = "unloaded" | "loading" | "ready" | "generating" | "error";

type ChatStatusPayload = {
  status: ChatStatus;
  model_name: string | null;
  error: string | null;
};

type ChatStatusResponse = {
  status: ChatStatus;
  model_name: string | null;
  approx_memory: string | null;
  history_length: number;
};

type ChatReplyPayload = {
  reply: string | null;
  duration: string | null;
  error: string | null;
};

type ChatMessagePayload = {
  role: string;
  content: string;
};

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
  duration?: string;
  createdAt: number;
};

const EVENT_CHAT_STATUS_CHANGED = "chat_status_changed";
const EVENT_CHAT_REPLY = "chat_reply";
const QUICK_PROMPTS = [
  "Bantu bikin outline essay.",
  "Apa isi CV yang bagus?",
  "Latihan interview beasiswa.",
  "Bikin checklist sebelum submit.",
];

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: createId(),
    role: "assistant",
    text: "Halo. Saya bisa bantu essay, CV, dan latihan interview. Tulis saja pertanyaanmu.",
    createdAt: Date.now(),
  };
}

function getStatusLabel(status: ChatStatus) {
  switch (status) {
    case "loading":
      return "menyiapkan";
    case "ready":
      return "siap";
    case "generating":
      return "menjawab";
    case "error":
      return "error";
    default:
      return "belum siap";
  }
}

export default function ChatPage() {
  const { loggedIn } = useAccount();
  const [messages, setMessages] = useState<ChatMessage[]>([
    createWelcomeMessage(),
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isPreparingModel, setIsPreparingModel] = useState(false);
  const [modelStatus, setModelStatus] = useState<ChatStatus>("unloaded");
  const [modelName, setModelName] = useState<string | null>(null);
  const [modelMemory, setModelMemory] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [helperText, setHelperText] = useState(
    "Model akan diunduh sekali. Setelah itu chat jalan di perangkat ini.",
  );

  const replyUnlistenRef = useRef<UnlistenFn | undefined>(undefined);
  const unlistenStatusRef = useRef<UnlistenFn | undefined>(undefined);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(() => {
    return input.trim().length > 0 && !isSending;
  }, [input, isSending]);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      const response = await invoke<ChatStatusResponse>(TAURI_CHAT_GET_STATUS);
      setModelStatus(response.status);
      setModelName(response.model_name);
      setModelMemory(response.approx_memory);
    } catch {
      // Keep default unloaded state if the bridge is not ready yet.
    }
  }, []);

  const restoreHistory = useCallback(async () => {
    try {
      const history = await invoke<ChatMessagePayload[]>(
        TAURI_CHAT_GET_HISTORY,
      );
      const restored = history
        .filter((item) => item.role === "assistant" || item.role === "user")
        .map((item, index) => ({
          id: createId(),
          role: item.role as "assistant" | "user",
          text: item.content,
          createdAt: Date.now() + index,
        }));

      if (restored.length > 0) {
        setMessages(restored);
      }
    } catch {
      // Fresh install, nothing to restore.
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
    void restoreHistory();

    const setupListeners = async () => {
      unlistenStatusRef.current = await listen<ChatStatusPayload>(
        EVENT_CHAT_STATUS_CHANGED,
        (event) => {
          setModelStatus(event.payload.status);
          setModelName(event.payload.model_name);

          if (event.payload.status === "loading") {
            setHelperText(
              "Sedang siapkan model. Download pertama memang agak lama.",
            );
          }

          if (event.payload.status === "generating") {
            setHelperText("AI lagi jawab. Masih jalan di perangkat kamu.");
          }

          if (event.payload.status === "ready") {
            setHelperText("Model siap. Tanya apa saja.");
          }

          if (event.payload.error) {
            setError(event.payload.error);
          }
        },
      );
    };

    void setupListeners();

    return () => {
      unlistenStatusRef.current?.();
      replyUnlistenRef.current?.();
    };
  }, [fetchStatus, restoreHistory]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const registerReplyListener = async () => {
    replyUnlistenRef.current?.();
    replyUnlistenRef.current = await listen<ChatReplyPayload>(
      EVENT_CHAT_REPLY,
      (event) => {
        replyUnlistenRef.current?.();
        replyUnlistenRef.current = undefined;

        setIsSending(false);
        setIsPreparingModel(false);

        if (event.payload.error) {
          setError(event.payload.error);
          setMessages((current) => [
            ...current,
            {
              id: createId(),
              role: "assistant",
              text: "Saya belum bisa jawab. Coba lagi.",
              createdAt: Date.now(),
            },
          ]);
          return;
        }

        const replyText = event.payload.reply;
        if (replyText !== null) {
          setError(null);
          setMessages((current) => [
            ...current,
            {
              id: createId(),
              role: "assistant",
              text: replyText,
              duration: event.payload.duration ?? undefined,
              createdAt: Date.now(),
            },
          ]);
        }
      },
    );
  };

  const submitPrompt = async (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed || isSending) {
      return;
    }

    setError(null);
    setInput("");
    setIsSending(true);
    setHelperText("Pesan terkirim. Kalau model belum siap, app akan menyiapkannya.");
    setMessages((current) => [
      ...current,
      {
        id: createId(),
        role: "user",
        text: trimmed,
        createdAt: Date.now(),
      },
    ]);

    await registerReplyListener();

    try {
      await invoke(TAURI_CHAT_SEND_MESSAGE, { message: trimmed });
    } catch (invokeError) {
      replyUnlistenRef.current?.();
      replyUnlistenRef.current = undefined;
      setIsSending(false);
      setError(extractErrorMessage(invokeError));
    }
  };

  const handlePrepareModel = async () => {
    setError(null);
    setIsPreparingModel(true);
    setHelperText("Sedang siapkan model. Download pertama bisa agak lama.");

    try {
      await invoke<string>(TAURI_CHAT_LOAD_MODEL);
      await fetchStatus();
    } catch (invokeError) {
      setError(extractErrorMessage(invokeError));
    } finally {
      setIsPreparingModel(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await invoke(TAURI_CHAT_CLEAR_HISTORY);
      setMessages([createWelcomeMessage()]);
      setError(null);
    } catch (invokeError) {
      setError(extractErrorMessage(invokeError));
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitPrompt(input);
  };

  if (!loggedIn) {
    return (
      <section className="page">
        <div className="locked-panel">
          <div className="hero-spotlight" aria-hidden="true">
            <span className="hero-spotlight__ring hero-spotlight__ring--orange" />
            <span className="hero-spotlight__ring hero-spotlight__ring--light" />
            <span className="hero-spotlight__spark" />
          </div>
          <div className="section__eyebrow">Chat lokal</div>
          <h1 className="section__title">Masuk dulu untuk pakai chat Beasiswa88.</h1>
          <p className="section__copy">
            Chat ini buat essay, interview, dan cek dokumen. Modelnya jalan di
            perangkatmu.
          </p>
          <div className="grid grid--3">
            <article className="card">
              <h2 className="card__title">Essay</h2>
              <p className="card__copy">
                Minta outline, cek alur, atau rapikan paragraf pembuka.
              </p>
            </article>
            <article className="card">
              <h2 className="card__title">CV dan dokumen</h2>
              <p className="card__copy">
                Buka chat kalau kamu bingung isi pengalaman atau bukti pendukung.
              </p>
            </article>
            <article className="card">
              <h2 className="card__title">Privat</h2>
              <p className="card__copy">
                Setelah model terpasang, chat tetap diproses di perangkat.
              </p>
            </article>
          </div>
          <div className="row-actions">
            <Link to="/profile" className="button">
              Masuk atau buat akun
            </Link>
            <Link to="/scholarships" className="button-secondary">
              Lihat jalur beasiswa
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="status-panel">
        <div className="status-panel__group">
          <div className={`status-pill status-pill--${modelStatus}`}>
            <span className="status-dot" />
            {getStatusLabel(modelStatus)}
          </div>
          <p className="helper-text">
            {modelName
              ? `${modelName}${modelMemory ? ` • ${modelMemory}` : ""}`
              : helperText}
          </p>
        </div>

        <div className="row-actions">
          <button
            type="button"
            className="button-secondary"
            onClick={handlePrepareModel}
            disabled={isPreparingModel || isSending}
          >
            {isPreparingModel ? "Menyiapkan..." : "Siapkan AI"}
          </button>
          <button
            type="button"
            className="button-quiet"
            onClick={handleClearHistory}
            disabled={isSending || isPreparingModel}
          >
            Hapus riwayat
          </button>
        </div>
      </div>

      {error ? <div className="error-banner">{error}</div> : null}

      <div className="chat-shell">
        <div className="chat-window">
          {messages.map((message) => (
            <article
              key={message.id}
              className={`message message--${message.role}`}
            >
              <p className="message__text">{message.text}</p>
              <span className="message__meta">
                {message.role === "assistant" ? "Beasiswa88 AI" : "Kamu"}
                {message.duration ? ` • ${message.duration}` : ""}
              </span>
            </article>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-compose">
          <div className="quick-prompts">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="quick-prompts__item"
                onClick={() => void submitPrompt(prompt)}
                disabled={isSending}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <div className="chat-form__row">
              <label htmlFor="chat-message" className="muted">
                Tulis pertanyaanmu. Essay, CV, interview, atau strategi aplikasi.
              </label>
              <textarea
                id="chat-message"
                value={input}
                onChange={(event) => setInput(event.currentTarget.value)}
                placeholder="Contoh: bantu rapikan pembuka essay saya."
              />
            </div>

            <div className="chat-form__row-inline">
              <p className="helper-text">{helperText}</p>
              <button type="submit" className="button" disabled={!canSend}>
                {isSending ? "Mengirim..." : "Kirim"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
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

  return "Ada masalah saat bicara dengan model AI.";
}
