"use client";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Aperture,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Copy,
  Coins,
  RotateCcw,
  ScanLine,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  X,
  Target,
  ReceiptText,
  Wallet,
  TriangleAlert,
} from "lucide-react";
import "./appraisal.css";
import type { Catalog } from "./visuals";
import { Gallery } from "./Gallery";
import { Sprite, Skyline } from "./Art";
import { inspect, payout, valid, grade } from "./engine";
import {
  H,
  P,
  R,
  names,
  presets,
  ranks,
  unlockRank,
  examples,
  revision,
  type Settings,
  type Draft,
  type Kind,
} from "./rules";

type Field = keyof Draft;
type Option = [string | boolean, string, number?, ReactNode?];
const fmt = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 4 });
const delta = (n: number) =>
  n > 0 ? "+" + n : n < 0 ? "−" + Math.abs(n) : "0";
const key = "probably-stolen.appraisal.v2";
const kinds = Object.keys(names) as Kind[];

const picture = (
  item: Kind,
  metal?: "silver" | "gold" | "carbon",
  color?: "low" | "standard" | "high",
) => <Sprite item={item} metal={metal} color={color} />;
function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-inner">
        <div className="row spaced">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Preferences({
  rank,
  initial,
  save,
}: {
  rank: number;
  initial: Settings;
  save: (s: Settings) => void;
}) {
  const [s, edit] = useState(initial);
  const number = (k: "fee" | "rate", title: string) => (
    <label>
      {title}
      <input
        type="number"
        value={Number.isFinite(s[k]) ? s[k] : ""}
        min="0"
        max={k === "rate" ? 100 : 9999999}
        step={k === "rate" ? 0.01 : 1}
        onChange={(e) => edit({ ...s, [k]: e.target.valueAsNumber })}
      />
    </label>
  );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (valid(s)) save(s);
      }}
    >
      <p>
        Adjust the payout model for <b>{ranks[rank]}</b>. Each rank has its own
        settings.
      </p>
      <div className="fields">
        {number("fee", "Base fee (CR)")}
        {number("rate", "Commission rate (%)")}
        <label>
          Calculation basis
          <select
            value={s.basis}
            onChange={(e) =>
              edit({ ...s, basis: e.target.value as Settings["basis"] })
            }
          >
            <option value="value">Appraised value</option>
            <option value="estimate">Submitted estimate</option>
          </select>
        </label>
        <label>
          Rounding method
          <select
            value={s.round}
            onChange={(e) =>
              edit({ ...s, round: e.target.value as Settings["round"] })
            }
          >
            <option value="floor">Round down</option>
            <option value="nearest">Nearest integer</option>
            <option value="ceil">Round up</option>
            <option value="exact">No rounding</option>
          </select>
        </label>
      </div>
      <p className="dim">
        Base fee + rounded commission. The default assumes a Perfect appraisal.
        Actual fees and rounding can vary.
      </p>
      {!valid(s) && (
        <p role="alert">
          Use a whole fee from 0 to 9,999,999 and a rate of 0–100% with up to
          two decimal places.
        </p>
      )}
      <div className="row spaced">
        <button type="button" onClick={() => edit(presets[rank])}>
          <RotateCcw />
          Restore defaults
        </button>
        <button className="solid" disabled={!valid(s)}>
          Save settings
        </button>
      </div>
    </form>
  );
}
export default function Calculator({
  standalone = false,
  previewGallery,
}: { standalone?: boolean; previewGallery?: Catalog } = {}) {
  const Toolbar = standalone ? "header" : "div";
  const Content = standalone ? "main" : "div";
  const shell = useRef<HTMLDivElement>(null);
  const [kind, choose] = useState<Kind>("H"),
    [draft, setDraft] = useState<Draft>(examples.H),
    [demo, setDemo] = useState(true);
  const [dialog, open] = useState<"gallery" | "settings" | null>(null),
    [light, theme] = useState(false);
  const [printed, setPrinted] = useState<
    Partial<Record<"year" | "month" | "facility", string>>
  >({});
  const [rank, setRank] = useState(0),
    [config, setConfig] = useState(presets),
    [status, setStatus] = useState(""),
    [copied, mark] = useState("");
  const [submitted, send] = useState(""),
    [manual, override] = useState(""),
    [more, expand] = useState(false);
  const report = useRef<HTMLElement>(null);
  const [atReport, setAtReport] = useState(false);
  useEffect(() => {
    const measure = () =>
      setAtReport(
        !!report.current &&
          report.current.getBoundingClientRect().top < (standalone ? 80 : 135),
      );
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [kind, draft, standalone]);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "null");
      if (
        Array.isArray(data?.config) &&
        data.config.length === 4 &&
        data.config.every(valid)
      )
        setConfig(data.config);
      if (Number.isInteger(data?.rank) && ranks[data.rank]) setRank(data.rank);
      theme(localStorage.getItem(key + ".theme") === "light");
    } catch {
      setStatus("Local storage unavailable. Changes apply to this session.");
    }
  }, []);
  function persist(i: number, values: Settings[], message: string) {
    setConfig(values);
    setRank(i);
    try {
      localStorage.setItem(key, JSON.stringify({ rank: i, config: values }));
      setStatus(message);
    } catch {
      setStatus("Using settings for this session only.");
    }
  }
  const d = draft,
    r = inspect(kind, d),
    s = config[rank];
  const required = unlockRank[kind];
  const value = manual === "" ? r.trueValue : Number(manual),
    estimate = submitted === "" ? value : Number(submitted);
  const g = value !== null && estimate !== null ? grade(value, estimate) : null;
  const pay =
    value !== null && estimate !== null ? payout(value, estimate, s) : null;
  function clearAmounts() {
    override("");
    send("");
    mark("");
  }
  function load(k: Kind, example = false) {
    clearAmounts();
    setPrinted({});
    setDemo(example);
    choose(k);
    setDraft(example ? examples[k] : {});
    expand(false);
  }
  function update(patch: Draft) {
    if (patch.missingDate)
      setPrinted((prev) => ({ ...prev, year: "", month: "" }));
    if (patch.missingFacility)
      setPrinted((prev) => ({ ...prev, facility: "" }));
    clearAmounts();
    setDemo(false);
    setDraft({ ...d, ...patch });
  }
  async function copy() {
    if (r.total === null) return;
    try {
      await navigator.clipboard.writeText(String(r.total));
      mark("Copied");
    } catch {
      mark("Copy manually");
    }
    setTimeout(() => mark(""), 1800);
  }
  function group(field: Field, title: string, options: Option[], extra = "") {
    return (
      <fieldset className={extra}>
        <legend>{title}</legend>
        <div className={"options n" + options.length}>
          {options.map(([v, t, price, pic]) => {
            const active = d[field] === v;
            return (
              <button
                key={t}
                aria-pressed={active}
                onClick={() => update({ [field]: active ? undefined : v })}
              >
                {pic}
                <span>{t}</span>
                {price !== undefined && (
                  <small
                    className={price < 0 ? "minus" : price > 0 ? "plus" : ""}
                  >
                    {delta(price)}
                  </small>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }
  const yn = (field: Field, label: string, price?: number) =>
    group(field, label, [
      [true, "Yes", price],
      [false, "No"],
    ]);
  const hand = (
    <>
      {group(
        "material",
        "Material",
        [
          ["aluminum", "Aluminum", H.material.aluminum, picture("H")],
          ["carbon", "Carbon", H.material.carbon, picture("H", "carbon")],
          ["gold", "Gold plated", H.material.gold, picture("H", "gold")],
        ],
        "illustrated",
      )}
      {group("condition", "Condition", [
        ["clean", "Pristine", H.condition.clean],
        ["worn", "Worn", H.condition.worn],
        ["damaged", "Damaged", H.condition.damaged],
      ])}
      {group("interface", "Control interface", [
        ["emg", "EMG", H.interface.emg],
        ["plus", "EMG+", H.interface.plus],
        ["neural", "Neural", H.interface.neural],
        ["unspecified", "Unspecified", H.interface.unspecified],
      ])}
      <div className="pair">
        {yn("armor", "Armored", H.armor)}
        {yn("blade", "Blade", H.blade)}
      </div>
    </>
  );
  const plasma = (
    <>
      {group("wear", "Wear", [
        ["none", "None", P.wear.none],
        ["light", "Light", P.wear.light],
        ["heavy", "Heavy", P.wear.heavy],
      ])}
      <div className="pair triple">
        {yn("crack", "Cracked", P.crack)}
        {yn("screws", "Exposed screws", P.screws)}
        {yn("reinforced", "Reinforced", P.reinforced)}
      </div>
      {group(
        "grade",
        "Plasma grade",
        [
          ["low", "Low", P.grade.low, picture("P", undefined, "low")],
          ["standard", "Standard", P.grade.standard, picture("P")],
          ["high", "High", P.grade.high, picture("P", undefined, "high")],
        ],
        "illustrated",
      )}
      {group("seal", "Manufacturer seal", [
        ...Object.entries(P.seals).map(([k, v]): Option => [k, k, v.bonus]),
        ["none", "No match"],
      ])}
      <p className="subnote">
        {d.seal && d.seal !== "none" ? P.seals[d.seal].name + " · " : ""}Seal
        bonuses require all conditions to match.
      </p>
    </>
  );
  const entry = (
    f: "month" | "year" | "facility",
    title: string,
    placeholder: string,
    disabled = false,
  ) => (
    <label>
      {title}
      <input
        inputMode="numeric"
        placeholder={placeholder}
        value={printed[f] ?? d[f] ?? ""}
        disabled={disabled}
        onChange={(e) => {
          const str = e.target.value;
          if (!/^\d*$/.test(str) || str.length > (f === "year" ? 3 : 2)) return;
          setPrinted((prev) => ({ ...prev, [f]: str }));
          const complete =
            f === "year" ? str.length === 3 : str !== "" && str !== "0";
          update({ [f]: complete ? Number(str) : undefined });
        }}
      />
    </label>
  );
  const rib = (
    <>
      {group("wrapper", "Packaging", [
        ["intact", "Intact"],
        ["torn", "Torn / open"],
        ["missing", "Missing"],
      ])}
      <div className="pair">
        <div>
          <div className="fields">
            {entry("month", "Month", "01–12", d.missingDate)}
            {entry(
              "year",
              "Year",
              `${R.runs[0][0]}–${R.runs[1][1]}`,
              d.missingDate,
            )}
          </div>
          <label className="tick">
            <input
              type="checkbox"
              checked={!!d.missingDate}
              onChange={(e) =>
                update({
                  missingDate: e.target.checked,
                  month: undefined,
                  year: undefined,
                })
              }
            />{" "}
            Date missing
          </label>
        </div>
        <div>
          {entry(
            "facility",
            "Packing facility",
            `01–${R.maxFactory}`,
            d.missingFacility,
          )}
          <label className="tick">
            <input
              type="checkbox"
              checked={!!d.missingFacility}
              onChange={(e) =>
                update({
                  missingFacility: e.target.checked,
                  facility: undefined,
                })
              }
            />{" "}
            Number missing
          </label>
        </div>
      </div>
      <div className="pair">
        {group("davre", "Davre logo", [
          ["correct", "Genuine"],
          ["wrong", "Wrong"],
          ["missing", "Missing"],
        ])}
        {group("sticker", "Ribwich sticker", [
          ["correct", "Genuine"],
          ["wrong", "Wrong"],
          ["absent", "Absent"],
        ])}
      </div>
      <div className="pair triple">
        {yn("sesame", "Sesame bun")}
        {yn("extra_pickles", "Extra pickles")}
        {yn("double", "Double meat", R.double)}
      </div>
    </>
  );
  const details = (
    <>
      <div className="row spaced">
        <h2>
          <Wallet />
          Payout
        </h2>
        <button className="link" onClick={() => open("settings")}>
          <Settings2 />
          Advanced
        </button>
      </div>
      <select
        className="rank"
        aria-label="Appraiser rank"
        value={rank}
        onChange={(e) => persist(Number(e.target.value), config, "")}
      >
        {ranks.map((v, i) => (
          <option key={v} value={i}>
            {v}
          </option>
        ))}
      </select>
      {rank < required && (
        <p className="dim unlock" role="status">
          {names[kind]} unlocks at {ranks[required]}. You can still compare
          payouts.
        </p>
      )}
      <div className="row spaced">
        <span>Base fee</span>
        <b>{g?.tier === "Refused" ? 0 : fmt(s.fee)} CR</b>
      </div>
      <div className="row spaced">
        <span>Commission · {s.rate}%</span>
        <b>
          {pay && g?.tier !== "Refused" ? fmt(pay.commission) + " CR" : "—"}
        </b>
      </div>
      <div className="row spaced sum">
        <span>
          {!g
            ? "Estimated payout"
            : g.tier === "Refused"
              ? "Refused"
              : pay?.conditional
                ? "If accepted"
                : "Perfect payout"}
        </span>
        <b>{pay ? fmt(pay.total) + " CR" : "—"}</b>
      </div>
      {r.provisional && !manual && (
        <p className="warning">
          Enter a known true value under Check appraisal grade to calculate a
          payout.
        </p>
      )}
      {pay?.conditional && (
        <p className="dim assumption">
          Hypothetical payout if accepted at the selected {s.rate}% rate. Actual
          commission may differ.
        </p>
      )}
      {status && <p role="status">{status}</p>}
      <p className="dim">
        {s.basis === "value" ? "Value" : "Submitted estimate"} × {s.rate}% ·{" "}
        {
          {
            floor: "rounded down",
            ceil: "rounded up",
            nearest: "nearest whole",
            exact: "no rounding",
          }[s.round]
        }
        . Estimated fees only.
      </p>
      <button
        className="row spaced grade-trigger"
        aria-expanded={more}
        onClick={() => {
          expand(!more);
          if (more) clearAmounts();
        }}
      >
        <span className="row">
          <Target />
          Check appraisal grade
        </span>
        {more ? <ChevronDown /> : <ChevronRight />}
      </button>
      {more && (
        <div className="grade">
          <div className="fields">
            <label>
              True value
              <input
                inputMode="numeric"
                value={manual}
                onChange={(e) => {
                  if (/^\d{0,7}$/.test(e.target.value))
                    override(e.target.value);
                }}
                placeholder={String(r.trueValue ?? "Value")}
              />
            </label>
            <label>
              Your estimate
              <input
                inputMode="numeric"
                value={submitted}
                onChange={(e) => {
                  if (/^\d{0,7}$/.test(e.target.value)) send(e.target.value);
                }}
                placeholder={String(value ?? "Estimate")}
              />
            </label>
          </div>
          {g ? (
            <>
              <p className="row spaced">
                <b>{g.tier}</b> {fmt(g.error)}% off
              </p>
              <p>
                Perfect range · {g.min}–{g.max} CR
              </p>
            </>
          ) : (
            <p>
              {r.provisional
                ? "A conditional estimate cannot determine the grade. Enter a known true value."
                : "Enter a positive true value or finish inspection."}
            </p>
          )}
          <p className="dim">
            {manual ? "Payout uses your manual value. " : ""}Poor grades may be
            refused by rank. Non-perfect fees can vary.
          </p>
          <button className="link" onClick={clearAmounts}>
            {r.provisional ? "Clear manual values" : "Use calculated value"}
          </button>
        </div>
      )}
    </>
  );
  return (
    <div
      ref={shell}
      className={
        "psa not-prose" +
        (standalone ? "" : " embedded") +
        (light ? " light" : "")
      }
    >
      <Toolbar className="toolbar">
        <div className="wrap row spaced">
          {standalone ? (
            <div className="row brand">
              <Aperture />
              <strong>Probably Stolen</strong>
              <span> / </span>
              <span>Tools</span>
            </div>
          ) : (
            <div className="eyebrow row">Target rules · {revision}</div>
          )}
          <div className="row actions">
            <button onClick={() => open("gallery")}>
              <BookOpen />
              Visual guide
            </button>
            <button
              aria-label={light ? "Dark mode" : "Light mode"}
              onClick={() => {
                theme(!light);
                try {
                  localStorage.setItem(
                    key + ".theme",
                    light ? "dark" : "light",
                  );
                } catch {}
              }}
            >
              {light ? <Moon /> : <Sun />}
            </button>
          </div>
        </div>
      </Toolbar>
      <Content className="wrap">
        {standalone && (
          <div className="hero">
            <Skyline />
            <div>
              <div className="eyebrow row">
                <span className="dot" />
                TARGET RULES · {revision}
              </div>
              <h1>Appraisal Calculator</h1>
            </div>
          </div>
        )}
        <nav aria-label="Item type">
          {kinds.map((i) => (
            <button
              key={i}
              aria-pressed={kind === i}
              onClick={() => {
                if (i !== kind) load(i);
              }}
            >
              {picture(i)}
              <span>{names[i]}</span>
              <i>{i === kind && <Check />}</i>
            </button>
          ))}
        </nav>
        <div className="columns">
          <section className="box inspection">
            <div className="row spaced heading">
              <h2>
                <ScanLine />
                Inspection
              </h2>
              <div className="row actions">
                <button className="link" onClick={() => load(kind, true)}>
                  <Sparkles />
                  Load example
                </button>
                <button onClick={() => load(kind)}>
                  <RotateCcw />
                  Reset
                </button>
              </div>
            </div>
            {kind === "H" ? hand : kind === "R" ? rib : plasma}
            {r.issues.length > 0 ? (
              <div className="callout warning">
                <TriangleAlert />
                <div>
                  <b>
                    {r.issues.some((reason) => !reason.startsWith("Packaging"))
                      ? "Counterfeit"
                      : "Invalid packaging"}{" "}
                    · {R.fixed} CR
                  </b>
                  {r.issues.map((x) => (
                    <p key={x}>{x}</p>
                  ))}
                </div>
              </div>
            ) : (
              <div className={"callout" + (r.bonus ? " active" : "")}>
                <ShieldCheck />
                <div>
                  <b>
                    {r.provisional
                      ? "Deluxe features present"
                      : r.bonus
                        ? r.bonus + " bonus applied"
                        : kind === "P"
                          ? "Seal requirements"
                          : kind === "R"
                            ? "Authenticity check"
                            : "Set bonus"}
                  </b>
                  <p>{r.hint}</p>
                </div>
              </div>
            )}
            {r.notes.map((n) => (
              <p className="warning" key={n}>
                {n}
              </p>
            ))}
            <p className="dim tip">
              <CircleHelp />
              Tap a selected option to mark it unobserved.
            </p>
          </section>
          <aside ref={report}>
            <section className="box receipt" aria-live="polite">
              <div className="row spaced">
                <h2>
                  <ReceiptText />
                  {r.provisional ? "Conditional estimate" : "Appraised value"}
                </h2>
                {demo && <span className="tag">Example</span>}
              </div>
              <div className="row spaced total">
                <div>
                  <Coins />
                  <strong data-testid="total">
                    {r.total === null ? "—" : fmt(r.total)}
                  </strong>{" "}
                  CR
                </div>
                <button onClick={copy} disabled={r.total === null}>
                  <Copy />
                  {copied || "Copy"}
                </button>
              </div>
              {r.provisional && (
                <p className="warning">
                  Unconfirmed Deluxe + Double Meat Patty combination.
                </p>
              )}
              {r.pending.length > 0 && (
                <p className="pending">Check next · {r.pending.join(", ")}</p>
              )}
              {r.issues.length > 0 && (
                <p className="warning">{r.issues.join(" ")}</p>
              )}
              <div className="breakdown">
                {r.lines.map(([label, n], i) => (
                  <div className="row spaced" key={label}>
                    <span>{label}</span>
                    <b className={n < 0 ? "minus" : i && n > 0 ? "plus" : ""}>
                      {i ? delta(n) : n}
                    </b>
                  </div>
                ))}
              </div>
            </section>
            <section className="box payout">{details}</section>
          </aside>
        </div>
        {standalone && (
          <footer>
            Unofficial calculator · Target rules {revision} · Manual-based
            estimates · No game connection
          </footer>
        )}
      </Content>
      <div className="mobile-total">
        <button
          onClick={() => {
            const dest = report.current;
            const behavior = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches
              ? "instant"
              : "smooth";
            if (atReport) {
              if (standalone) window.scrollTo({ top: 0, behavior });
              else shell.current?.scrollIntoView({ behavior });
            } else dest?.scrollIntoView({ behavior });
          }}
        >
          <span>
            {atReport
              ? "Back to inspection"
              : r.provisional
                ? "Conditional estimate"
                : demo
                  ? "Example · breakdown"
                  : r.total === null
                    ? r.pending.length + " to check"
                    : "View breakdown"}
          </span>
          <strong>{r.total === null ? "—" : fmt(r.total)} CR</strong>
          {atReport ? <ArrowUp /> : <ArrowDown />}
        </button>
      </div>
      {dialog && (
        <Dialog
          title={
            dialog === "gallery"
              ? "Visual attribute guide"
              : "Advanced settings"
          }
          close={() => open(null)}
        >
          {dialog === "gallery" ? (
            <Gallery
              initial={kind}
              previewGallery={standalone ? previewGallery : undefined}
              apply={(patch) => {
                update(patch);
                open(null);
              }}
            />
          ) : (
            <Preferences
              rank={rank}
              initial={s}
              save={(v) => {
                persist(
                  rank,
                  config.map((o, i) => (i === rank ? v : o)),
                  "Settings saved locally.",
                );
                open(null);
              }}
            />
          )}
        </Dialog>
      )}
    </div>
  );
}
