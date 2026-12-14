import { useState } from "react";
import { Check, Maximize2 } from "lucide-react";
import {
  labels,
  cues,
  topics,
  approvedGallery,
  type Catalog,
  type View,
} from "./visuals";
import { P, type Kind, type Draft } from "./rules";
import { Sprite } from "./Art";

function Detail({ view }: { view: View }) {
  const [x, y, w, h] = view.rect;
  return (
    <div
      className="frame"
      style={{
        aspectRatio: w + "/" + h,
        width: "min(100%, " + Math.min(w * 1.25, (150 * w) / h) + "px)",
      }}
    >
      <img
        alt={view.alt}
        className="manual"
        src={view.src}
        style={{
          position: "absolute",
          width: (100 * view.width) / w + "%",
          height: (100 * view.height) / h + "%",
          maxWidth: "none",
          maxHeight: "none",
          left: (-100 * x) / w + "%",
          top: (-100 * y) / h + "%",
        }}
      />
    </div>
  );
}
export function Gallery({
  initial,
  previewGallery,
  apply,
}: {
  initial: Kind;
  previewGallery?: Catalog;
  apply: (patch: Draft) => void;
}) {
  const [item, set] = useState(initial),
    [topic, go] = useState(0);
  const catalog = previewGallery ?? approvedGallery;
  const selected = topics[item][topic];
  const views = catalog[item]?.filter((v) => v.topic === selected) ?? [];
  return (
    <>
      <div className="row gallery-tabs">
        {(Object.keys(labels) as Kind[]).map((i) => (
          <button
            key={i}
            aria-pressed={item === i}
            onClick={() => {
              set(i);
              go(0);
            }}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      {views.length > 0 ? (
        <>
          <div className="row pages">
            {topics[item].map((name, i) => (
              <button
                key={name}
                aria-pressed={topic === i}
                onClick={() => go(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="views">
            {views.map((v) => (
              <div className="detail-card" key={v.title}>
                <a
                  aria-label={"Open original for " + v.title}
                  href={v.src}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Detail view={v} />
                  <Maximize2 />
                </a>
                {v.patch && item === initial ? (
                  <button onClick={() => apply(v.patch!)}>
                    <Check />
                    {v.title}
                  </button>
                ) : (
                  <strong>{v.title}</strong>
                )}
              </div>
            ))}
          </div>
          <p className="dim">
            {previewGallery && "Private references · "}Open an image for the
            full frame.
            {item === initial && views.some((v) => v.patch)
              ? " Select a checkmarked label to apply only that attribute."
              : ""}
          </p>
        </>
      ) : (
        <>
          <div className="samples">
            {(item === "H"
              ? ["Aluminum", "Carbon", "Gold"]
              : item === "P"
                ? ["Low grade", "Standard", "High grade"]
                : ["Ribwich"]
            ).map((name, i) => (
              <div key={name}>
                <Sprite
                  item={item}
                  metal={(["silver", "carbon", "gold"] as const)[i]}
                  color={(["low", "standard", "high"] as const)[i]}
                />
                {name}
              </div>
            ))}
          </div>
          <p className="dim">
            Illustrations are schematic. Compare details with your in-game
            guide.
          </p>
        </>
      )}
      {cues[item].map(([name, text]) => (
        <p key={name}>
          <strong>{name}</strong> · {text}
        </p>
      ))}
      {item === "P" &&
        Object.entries(P.seals).map(([name, r]) => (
          <p key={name}>
            <b>
              {name} · {r.name} +{r.bonus}
            </b>{" "}
            — {r.hint}
          </p>
        ))}
    </>
  );
}
