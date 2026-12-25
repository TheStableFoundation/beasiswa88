"use client";

import { useEffect, useState } from "react";
import { DayEight } from "@/components/day-eight";
import { phases } from "@/data/content";
import { scholarships } from "@/data/scholarships";
import {
  dateOfDay,
  endOfDayWib,
  formatDate,
  formatTimeWib,
  phaseState,
  planStatus,
  type PlanStatus,
} from "@/lib/plan";

const STORAGE_KEY = "beasiswa88.rencana.v1";
const CUSTOM = "custom";

type Saved = {
  target: string;
  customDate: string;
  done: Record<string, string[]>;
};

const dated = scholarships.filter((item) => item.deadline !== null);
const byDeadline = [...dated].sort(
  (a, b) => Date.parse(a.deadline!) - Date.parse(b.deadline!),
);

const initial: Saved = { target: byDeadline[0].id, customDate: "", done: {} };

function readSaved(): Partial<Saved> {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function headline(status: PlanStatus | null, custom: boolean): string {
  if (!status) {
    return custom
      ? "Isi tanggal deadline untuk melihat hari ke berapa kamu."
      : "Pilih beasiswa untuk melihat hari ke berapa kamu.";
  }
  if (status.state === "closed") return "Sudah tutup. Pilih target lain.";
  if (status.daysLeft === 0) return "Terakhir hari ini. Kirim sekarang.";
  if (status.state === "waiting") {
    return `${status.daysLeft} hari lagi. Rencana 88 hari mulai dalam ${status.startsIn} hari.`;
  }
  return `${status.daysLeft} hari lagi. Ini hari ke-${status.day} dari 88.`;
}

export function Planner() {
  const [saved, setSaved] = useState<Saved>(initial);
  // The page is prerendered, so today's date only exists in the browser.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const today = new Date();
    const stored = readSaved();
    const open = byDeadline.find((item) => Date.parse(item.deadline!) > +today);
    const known =
      stored.target === CUSTOM || dated.some((item) => item.id === stored.target);
    setSaved({
      target: known ? stored.target! : (open?.id ?? CUSTOM),
      customDate: stored.customDate ?? "",
      done: stored.done ?? {},
    });
    setNow(today);
  }, []);

  function update(next: Saved) {
    setSaved(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private browsing can refuse storage. The plan still works for this visit.
    }
  }

  const chosen = dated.find((item) => item.id === saved.target);
  const deadline = chosen
    ? new Date(chosen.deadline!)
    : endOfDayWib(saved.customDate);
  const status = deadline && now ? planStatus(deadline, now) : null;
  const done = saved.done[saved.target] ?? [];
  const day = status?.state === "running" ? status.day : null;

  function toggle(key: string) {
    const list = done.includes(key)
      ? done.filter((item) => item !== key)
      : [...done, key];
    update({ ...saved, done: { ...saved.done, [saved.target]: list } });
  }

  return (
    <>
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <h1>88 hari menuju beasiswamu.</h1>
            <p className="hero__lead">
              Pilih targetnya. Kami hitung mundur dari deadline dan tunjukkan
              apa yang dikerjakan sekarang.
            </p>

            <label className="field" htmlFor="target">
              Targetmu
            </label>
            <select
              id="target"
              value={saved.target}
              onChange={(event) =>
                update({ ...saved, target: event.target.value })
              }
            >
              {dated.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
              <option value={CUSTOM}>Deadline lain, isi sendiri</option>
            </select>

            {saved.target === CUSTOM ? (
              <>
                <label className="field" htmlFor="custom-date">
                  Tanggal deadline
                </label>
                <input
                  id="custom-date"
                  type="date"
                  value={saved.customDate}
                  onChange={(event) =>
                    update({ ...saved, customDate: event.target.value })
                  }
                />
              </>
            ) : null}

            <div aria-live="polite">
              <p className="hero__status">{headline(status, saved.target === CUSTOM)}</p>
              {deadline ? (
                <p>
                  Tutup {formatDate(deadline)}, {formatTimeWib(deadline)}.
                </p>
              ) : null}
              {chosen?.warning ? (
                <p className="hero__warning">{chosen.warning}</p>
              ) : null}
            </div>

            <a className="button" href="#rencana">
              Lihat rencanamu
            </a>
          </div>

          <DayEight day={day} />
        </div>
      </section>

      <section className="section" id="rencana">
        <div className="shell">
          <h2>Rencanamu</h2>
          <p className="section__lead">
            Lima tahap dalam 88 hari. Centang yang sudah selesai; disimpan di
            browser ini saja.
          </p>

          <ol className="phases">
            {phases.map((phase) => {
              const state = status ? phaseState(phase, status) : "later";
              const open = phase.tasks.filter(
                (task) => !done.includes(`${phase.id}.${task.id}`),
              ).length;
              return (
                <li key={phase.id} className={`phase phase--${state}`}>
                  <div className="phase__when">
                    <h3>{phase.title}</h3>
                    <p>
                      Hari {phase.from} sampai {phase.to}
                    </p>
                    {deadline ? (
                      <p>
                        {formatDate(dateOfDay(deadline, phase.from), false)} –{" "}
                        {formatDate(dateOfDay(deadline, phase.to))}
                      </p>
                    ) : null}
                    {state === "now" ? (
                      <p className="phase__flag">Sekarang</p>
                    ) : null}
                    {state === "late" && open > 0 ? (
                      <p className="phase__flag">Kejar dulu</p>
                    ) : null}
                  </div>
                  <ul>
                    {phase.tasks.map((task) => {
                      const key = `${phase.id}.${task.id}`;
                      return (
                        <li key={key}>
                          <label className="task">
                            <input
                              type="checkbox"
                              checked={done.includes(key)}
                              onChange={() => toggle(key)}
                            />
                            <span>{task.label}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
