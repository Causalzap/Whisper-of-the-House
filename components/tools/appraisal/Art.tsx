import type { Kind } from "./rules";

const palettes = {
  silver: ["#f4fafb", "#b7cbda", "#748ea8", "#465676", "#27334d"],
  carbon: ["#d4e9ff", "#859fbf", "#4f6386", "#364361", "#202640"],
  gold: ["#fff5bc", "#ffd16c", "#d58938", "#995234", "#583745"],
};
export function Sprite({
  item,
  metal = "silver",
  color = "standard",
}: {
  item: Kind;
  metal?: keyof typeof palettes;
  color?: "low" | "standard" | "high";
}) {
  const [white, hi, mid, lo, shadow] = palettes[metal];
  const [glow, core, dim] =
    color === "standard"
      ? ["#99eeff", "#4faefd", "#225cc2"]
      : color === "high"
        ? ["#ffbade", "#ff5ab6", "#a23d9d"]
        : ["#a5f7ee", "#36c7b2", "#19797e"];
  return (
    <svg
      viewBox="0 0 88 70"
      fill="none"
      aria-hidden="true"
      className="sprite"
      stroke="#111729"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <ellipse fill="#080d2070" stroke="none" cx="44" cy="61" rx="29" ry="4" />
      {item === "H" ? (
        <g transform="rotate(17 44 35)">
          <path
            d="M29 36L29 26H60V50L55 57H34L26 51L16 35L18 30L23 30Z"
            fill={lo}
          />
          {[
            [26, 14],
            [35, 6],
            [45, 4],
            [55, 9],
          ].map(([x, y], i) => (
            <g
              key={i}
              transform={
                "translate(" +
                x +
                " " +
                y +
                ") rotate(" +
                (i * 5 - 8) +
                " 4 " +
                (30 - y) +
                ")"
              }
            >
              <rect x="0" y="0" width="8" height={36 - y} rx="3" fill={lo} />
              {[0, 1, 2].map((n) => (
                <g
                  key={n}
                  transform={"translate(0 " + n * ((34 - y) / 3) + ")"}
                >
                  <rect
                    x="0"
                    width="7.8"
                    height={(34 - y) / 3 - 0.8}
                    rx="1.5"
                    fill={mid}
                    strokeWidth="1.2"
                  />
                  <path
                    fill={hi}
                    stroke="none"
                    d={"M1 1H5V" + ((34 - y) / 3 - 2) + "H1Z"}
                  />
                  <path d="M1 2H4" stroke={white} strokeWidth="1.3" />
                </g>
              ))}
            </g>
          ))}
          <path d="M29 34L34 30H59L63 34L61 48L55 57H34L28 48Z" fill={mid} />
          <path
            d="M32 34L38 32H58L53 45L41 51L35 47Z"
            fill={hi}
            stroke="none"
          />
          <path
            d="M35 52L27 50L15 35L15 30L21 29L27 35L31 36L39 46Z"
            fill={hi}
          />
          <path d="M19 39L26 34M26 46L31 37" stroke={shadow} />
          <path d="M34 31H56M29 35L35 39" stroke={white} />
          <path d="M43 36H53L56 40L53 48H43L40 44Z" fill={shadow} />
          <path d="M45 39H52L50 45H44Z" stroke="#55d8e5" fill="#94fff0" />
          <path d="M38 54H57V65H35V60Z" fill={shadow} />
          <path d="M35 54H58V61H34Z" fill={mid} />
          <path d="M37 56H52" stroke={white} />
          <path d="M52 54V61M42 54V61" stroke={lo} />
        </g>
      ) : item === "R" ? (
        <g transform="rotate(-9 44 35)">
          <path
            d="M9 42L78 40L75 52Q72 60 48 60H29Q11 60 9 48Z"
            fill="#d77d32"
          />
          <path d="M13 49Q44 56 74 49" stroke="#ffbc58" strokeWidth="5" />
          <path
            d="M11 31Q16 25 36 26L73 27L79 37L76 45L67 48L58 46L49 49L40 46L30 48L15 46L9 41Z"
            fill="#76303b"
          />
          <path
            d="M12 36Q41 28 75 35L73 40L60 42L37 39L29 42L11 40Z"
            fill="#d95736"
            stroke="none"
          />
          <path
            d="M8 30L23 24L69 20L80 30L71 36L58 33L49 40L35 34L20 38Z"
            fill="#a2bd45"
          />
          <path
            d="M8 28Q12 10 41 10Q70 9 78 23V29Q43 36 8 31Z"
            fill="#dc7729"
          />
          <path
            d="M11 27Q18 10 45 12Q69 11 76 25Q34 32 11 27Z"
            fill="#feb748"
            stroke="none"
          />
          <path d="M17 23L25 17L38 14H49" stroke="#ffda7c" strokeWidth="3" />
          <path
            d="M27 22l4 -2M43 17l4 1M48 25l4 -2M63 20l4 2M36 26l3 -2"
            stroke="#fff0af"
            strokeWidth="2.5"
          />
        </g>
      ) : (
        <g transform="rotate(-24 44 35)">
          <rect x="10" y="21" width="67" height="29" rx="5" fill="#26355a" />
          <rect x="18" y="23" width="51" height="24" fill={dim} stroke={core} />
          <path
            d="M18 41L26 31L32 36L43 25L50 31L63 26L71 42L53 39L40 44L31 39Z"
            stroke="none"
            fill={core}
          />
          <path
            d="M17 35H28L34 32L38 37L49 33H69"
            stroke={glow}
            strokeWidth="4"
          />
          <path
            d="M19 35H31L34 33L38 37L44 35H69M17 26H68"
            stroke="#f4faff"
            strokeWidth="1.3"
          />
          {[7, 65].map((x) => (
            <g key={x} transform={"translate(" + x + " 0)"}>
              <rect y="19" width="14" height="32" rx="3" fill="#465575" />
              <path d="M1 24H13V30H1Z" fill="#a2bad0" stroke="none" />
              <path d="M1 44H13V48H1Z" fill="#2c3658" stroke="none" />
              <rect x="4" y="18" width="6" height="34" rx="1" fill="#718099" />
              <path d="M5 23H9V30H5Z" fill="#d5e4f3" stroke="none" />
            </g>
          ))}
          <path d="M25 42H32M57 30H61" stroke={glow} />
        </g>
      )}
    </svg>
  );
}
export function Skyline() {
  return (
    <svg
      className="sky"
      viewBox="0 0 580 126"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax slice"
    >
      <defs>
        <linearGradient id="haze" x2="0" y2="1">
          <stop stopColor="#343473" stopOpacity="0" />
          <stop offset="1" stopColor="#8672b0" stopOpacity=".52" />
        </linearGradient>
        <linearGradient id="luna" x2="0" y2="1">
          <stop stopColor="#ffdda7" />
          <stop offset="1" stopColor="#f48394" />
        </linearGradient>
      </defs>
      <path fill="url(#haze)" d="M0 0H580V126H0Z" />
      <circle cx="386" cy="55" r="32" fill="url(#luna)" />
      {[49, 58, 65, 71, 78].map((y, i) => (
        <rect
          key={y}
          x="352"
          y={y}
          width="68"
          height={i * 0.6 + 1}
          fill="#4c4478"
          opacity=".65"
        />
      ))}
      {Array.from({ length: 43 }, (_, i) => (
        <rect
          key={i}
          x={(i * 173) % 575}
          y={6 + ((i * i * 13) % 85)}
          width={i % 4 ? 1 : 2}
          height={i % 4 ? 1 : 2}
          fill="#c1daff"
          opacity=".7"
        />
      ))}
      {[0, 1, 2].map((l) => (
        <g key={l} fill={["#464375", "#2d3055", "#191e39"][l]}>
          {Array.from({ length: 25 }, (_, i) => {
            const x = i * 25 + l * 8,
              h =
                16 +
                ((i * 13 + i * i * 5 + l * 7) % 47) * (1 - 0.25 * l) +
                (i === 18 || i === 11 || i === 21 ? 32 : 0);
            return (
              <g key={x} transform={"translate(" + x + " " + (126 - h) + ")"}>
                <rect width="26" height={h} />
                <rect x="4" y="-6" height="10" width="14" />
                {i % 3 === 0 && (
                  <>
                    <rect x="7" y="-20" width="2" height="20" />
                    <rect x="7" y="-21" width="2" height="2" fill="#ff9596" />
                  </>
                )}
                {Array.from({ length: Math.floor(h / 6) }, (_, j) => (
                  <rect
                    key={j}
                    x={3 + ((j * 13) % 17)}
                    y={j * 6 + 2}
                    width={i % 4 === 1 ? 7 : 3}
                    height="2"
                    opacity={l === 1 ? 0.85 : 0.44}
                    fill={(i + j) % 3 ? "#849ddd" : "#ffb58b"}
                  />
                ))}
                {i % 5 === 1 && (
                  <rect
                    x="2"
                    width="2"
                    height={h * 0.63}
                    fill={i % 2 ? "#80e6ec" : "#f790b7"}
                  />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
