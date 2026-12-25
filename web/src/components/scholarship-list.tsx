"use client";

import { useEffect, useState } from "react";
import { scholarships } from "@/data/scholarships";
import { formatDate, formatTimeWib, planStatus } from "@/lib/plan";

export function ScholarshipList() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  return (
    <ul className="rows">
      {scholarships.map((item) => {
        const deadline = item.deadline ? new Date(item.deadline) : null;
        const status = deadline && now ? planStatus(deadline, now) : null;
        const closed = status?.state === "closed";

        return (
          <li key={item.id} className={closed ? "row row--closed" : "row"}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.forWhom}</p>
              {item.warning ? <p className="row__warning">{item.warning}</p> : null}
            </div>
            <div>
              <p className="row__date">
                {deadline
                  ? `${formatDate(deadline)}, ${formatTimeWib(deadline)}`
                  : "Tergantung kampus"}
              </p>
              {status && status.state !== "closed" ? (
                <p>{status.daysLeft} hari lagi</p>
              ) : null}
              {closed ? <p>Sudah tutup</p> : null}
              <p className="row__note">{item.deadlineNote}</p>
            </div>
            <div>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                Halaman resmi<span className="sr-only"> {item.name}</span>
              </a>
              <p className="row__note">
                Dicek {formatDate(new Date(`${item.checked}T12:00:00+07:00`))}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
