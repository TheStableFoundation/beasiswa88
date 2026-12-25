import { BIRD_PATH } from "@/components/brand-mark";
import { PLAN_DAYS } from "@/lib/plan";

const PER_LOOP = PLAN_DAYS / 2;
const TOP = { x: 200, y: 150, r: 112 };
const BOTTOM = { x: 200, y: 436, r: 130 };

/**
 * One tick per plan day. Days 1 to 44 go round the lower loop from its top,
 * days 45 to 88 round the upper loop from its bottom.
 */
const marks = Array.from({ length: PLAN_DAYS }, (_, index) => {
  const lower = index < PER_LOOP;
  const loop = lower ? BOTTOM : TOP;
  const step = ((index % PER_LOOP) + 0.5) / PER_LOOP;
  const angle = lower
    ? -Math.PI / 2 - step * Math.PI * 2
    : Math.PI / 2 + step * Math.PI * 2;
  const point = (radius: number) => ({
    x: Number((loop.x + radius * Math.cos(angle)).toFixed(2)),
    y: Number((loop.y + radius * Math.sin(angle)).toFixed(2)),
  });
  return { day: index + 1, point, r: loop.r };
});

export function DayEight({ day }: { day: number | null }) {
  const today = day ? marks[day - 1] : null;
  const bird = today?.point(today.r + 60);

  return (
    <svg
      className="eight"
      viewBox="-40 -20 480 630"
      role="img"
      aria-label={
        day
          ? `Angka delapan dari ${PLAN_DAYS} tanda hari. Hari ini hari ke-${day}.`
          : `Angka delapan dari ${PLAN_DAYS} tanda hari.`
      }
    >
      {marks.map((mark) => {
        const isToday = mark.day === day;
        const inner = mark.point(mark.r - (isToday ? 22 : 13));
        const outer = mark.point(mark.r + (isToday ? 22 : 13));
        return (
          <line
            key={mark.day}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            className={
              isToday
                ? "eight__mark eight__mark--today"
                : day && mark.day < day
                  ? "eight__mark eight__mark--done"
                  : "eight__mark"
            }
            style={{ transitionDelay: `${mark.day * 9}ms` }}
          />
        );
      })}
      {bird ? (
        <g
          className="eight__bird"
          style={{ transform: `translate(${bird.x}px, ${bird.y}px)` }}
        >
          <path d={BIRD_PATH} transform="scale(1.5) translate(-22 -18)" />
        </g>
      ) : null}
    </svg>
  );
}
