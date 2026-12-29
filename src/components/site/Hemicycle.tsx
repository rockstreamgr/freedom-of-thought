const SEATS = 720;
const NOMINATORS = 40;
const ROWS = 12;
const INNER = 235;
const OUTER = 495;
const SECTORS = 8;
const AISLE = 0.011;
const CENTER = 505;

/** Lays out one dot per seat in Parliament, in curved rows split by aisles. */
function layoutSeats(): string[] {
  const radii = Array.from(
    { length: ROWS },
    (_, row) => INNER + (row * (OUTER - INNER)) / (ROWS - 1),
  );
  const total = radii.reduce((sum, radius) => sum + radius, 0);
  let placed = 0;
  let lengthSoFar = 0;

  return radii.flatMap((radius) => {
    lengthSoFar += radius;
    const end = Math.round((SEATS * lengthSoFar) / total);
    const count = end - placed;
    placed = end;
    return Array.from({ length: count }, (_, seat) => {
      const across = (seat + 0.5) / count;
      const sector = Math.floor(across * SECTORS);
      const angle = Math.PI * (sector * AISLE + across * (1 - (SECTORS - 1) * AISLE));
      const x = CENTER - radius * Math.cos(angle);
      const y = CENTER - radius * Math.sin(angle);
      return `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    });
  });
}

const seats = layoutSeats();
const STEP = SEATS / NOMINATORS;
/** Forty seats scattered evenly across the chamber: the members who sign a nomination. */
const isNominator = (index: number) => index % STEP === (Math.floor(index / STEP) * 7) % STEP;
const nominators = seats.filter((_, i) => isNominator(i)).join("");
const others = seats.filter((_, i) => !isNominator(i)).join("");

export function Hemicycle({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 1010 515"
      role="img"
      aria-label={label}
      className="block w-full"
      fill="none"
      strokeLinecap="round"
    >
      <path d={others} strokeWidth="11" className="stroke-primary-foreground/35" />
      <path
        d={nominators}
        strokeWidth="14"
        className="animate-in fade-in fill-mode-backwards stroke-gold delay-300 duration-1000"
      />
    </svg>
  );
}
