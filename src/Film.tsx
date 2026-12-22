import "./fonts";
import React from "react";
import {
  AbsoluteFill as A,
  Composition,
  OffthreadVideo as V,
  Img,
  Audio,
  staticFile as asset,
  useCurrentFrame,
} from "remotion";

import config from "./project.json";
const project: any = config;
const cues: any[] = project.captions;
const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
const pos: React.CSSProperties = { position: "absolute", textAlign: "center" };
const shadow = "0 15px 40px #0006,0 2px 8px #0004";
const blue = "#116bf4";
const chip = (light = false): React.CSSProperties => ({
  background: light ? "white" : blue,
  color: light ? "#081630" : "white",
  padding: "10px 26px",
  borderRadius: 50,
  display: "inline-block",
  boxShadow: shadow,
  fontSize: 35,
});
const pic = (n: string, w: number) => (
  <Img
    src={asset(n)}
    style={{ width: w, display: "block", borderRadius: 25, boxShadow: shadow }}
  />
);
function Dial({ t }: { t: number }) {
  return (
    <div
      style={{
        ...pos,
        left: 540,
        top: 775,
        transform: "scale(" + (1 + 0.028 * Math.cos(t * 4)) + ")",
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            ...pos,
            inset: -311 + 44 * i,
            borderRadius: "50%",
            border: i === 1 ? "2px solid #448cff" : "1px solid #66d9ff59",
            background:
              i === 2
                ? "linear-gradient(135deg,#5edaff,#1468fd 46%,#00267c)"
                : "transparent",
            boxShadow:
              i === 2 ? "inset 0 0 36px #bafaff88,0 0 100px #0051ff76" : "none",
          }}
        />
      ))}
      {Array.from({ length: 80 }, (_, i) => (
        <div
          key={i}
          style={{
            ...pos,
            width: i % 10 ? 2 : 6,
            height: i % 10 ? 15 : 33,
            background: i % 10 ? "#3c7cca" : "#b3ecff",
            transform:
              "rotate(" + (i * 4.5 + 9 * t) + "deg) translateY(-308px)",
          }}
        />
      ))}
      <svg
        viewBox="0 0 200 200"
        style={{ ...pos, width: 256, top: -128, left: -128 }}
      >
        <path
          d="M62 39 Q62 25 77 33 L173 90 Q187 100 173 110 L77 167 Q62 175 62 161 Z"
          fill="white"
        />
      </svg>
    </div>
  );
}
function Film() {
  const f = useCurrentFrame(),
    t = f / 30;
  const line = cues.filter((c) => c[0][0] <= f).at(-1) || [],
    word = line.filter((w) => w[0] <= f).at(-1);
  const between = (a, b) => t >= a && t < b;
  const h = project.heads.find(([a, b]) => between(a, b));
  const guide = project.guides.find((g) => between(g.start, g.end));
  const active = guide?.rows?.filter((r) => r.frame <= f).at(-1);
  const bg = guide ? "#eef6ff" : "#050913";
  const mask =
    project.matte && h ? asset(project.matte + "/" + f + ".png") : null;
  const matte: React.CSSProperties = mask
    ? {
        WebkitMaskImage: 'url("' + mask + '")',
        WebkitMaskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
      }
    : {};
  const slide = (s: number) => ease((t - s + 0.033) * 3.6);
  const zoom = h
    ? 1 + (h[0] % 2 > 0.8 ? 0.048 : 0.004) + 0.045 * ease((t - h[0]) / 4)
    : 1;
  const top = (label: string, s: number) => (
    <div
      style={{
        ...pos,
        top: 128,
        width: 1020,
        transform: "translateY(" + -50 * (1 - slide(s)) + "px)",
        opacity: slide(s),
      }}
    >
      <div style={chip()}>{label}</div>
    </div>
  );
  return (
    <A
      style={{
        background: bg,
        color: "white",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
        overflow: "hidden",
      }}
    >
      <A
        style={{
          background:
            "radial-gradient(circle at " +
            (74 + Math.sin(t) * 9) +
            "% 18%,#0d6cff55,transparent 31%),radial-gradient(circle at 10% 76%,#008cff40,transparent 35%)",
        }}
      />

      {!guide && (
        <A
          style={{
            transform: "scale(" + zoom + ")",
            transformOrigin: "50% 35%",
          }}
        >
          {project.video && !project.alpha && (
            <V
              muted
              src={asset(project.video)}
              style={{ width: 1080, height: 1920, objectFit: "cover" }}
            />
          )}
          {!project.video && <Dial t={t} />}
          <A
            style={{
              background:
                "linear-gradient(#05173890,transparent 27%,transparent 50%,#020818ba)",
            }}
          />
          {h && (
            <A style={matte}>
              {h[4] &&
                [-1, 1].map((d, i) => {
                  const k = slide(h[0] + 0.23 + i * 0.12);
                  return (
                    <div
                      key={d}
                      style={{
                        ...pos,
                        left: 540 + d * (310 * k) - 143,
                        top: 355 + Math.sin(t * 3 + i) * 12,
                        transform:
                          "rotate(" + d * (11 + 3 * Math.sin(t)) + "deg)",
                        opacity: k,
                      }}
                    >
                      {pic(h[4 + i], 286)}
                    </div>
                  );
                })}
              <div
                style={{
                  ...pos,
                  width: 1080,
                  top: project.video && !mask && !project.alpha ? 88 : 133,
                  transformOrigin: "50% 0%",
                  transform:
                    "translateY(" +
                    572 * (1 - 1 / zoom) +
                    "px) scale(" +
                    1 / zoom +
                    ") " +
                    "scale(" +
                    (0.86 + 0.14 * slide(h[0])) +
                    ") translateY(" +
                    25 * (1 - slide(h[0])) +
                    "px)",
                }}
              >
                <span style={chip(true)}>{h[2]}</span>
                <div
                  style={{
                    fontFamily: "Archivo Black",
                    fontWeight: 400,
                    fontSize: Math.min(
                      project.video && !mask && !project.alpha ? 77 : 106,
                      1170 / h[3].length,
                    ),
                    letterSpacing: "-.055em",
                    lineHeight: 1.04,
                    color: "#54bbff",
                    textShadow: "0 5px 0 #0945b2,0 8px 22px #051644bb",
                  }}
                >
                  {h[3]}
                </div>
              </div>
            </A>
          )}
          {project.video && project.alpha && (
            <V
              transparent
              muted
              src={asset(project.video)}
              style={{ width: 1080, height: 1920, objectFit: "cover" }}
            />
          )}
        </A>
      )}

      {guide && (
        <>
          {top(guide.label, guide.start)}
          <div
            style={{
              ...pos,
              left: 199,
              top: 300,
              width: 622,
              opacity: slide(guide.start),
              transform:
                "scale(" +
                (0.87 + 0.13 * slide(guide.start) + 0.007 * (t - guide.start)) +
                ")",
            }}
          >
            {pic(guide.image, 622)}
            {active && (
              <div
                style={{
                  ...pos,
                  left: 7,
                  right: 7,
                  boxSizing: "border-box",
                  top: (active.y * 622) / guide.width,
                  height: (active.height * 622) / guide.width,
                  border: "4px solid #52baff",
                  background: "#238cff33",
                  borderRadius: 18,
                }}
              />
            )}
          </div>
        </>
      )}
      {line.length > 0 && (
        <A
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            top: 1297,
            right: 58,
          }}
        >
          <div
            style={{
              background: "#050810ed",
              padding: "14px 25px 17px",
              borderRadius: 23,
              whiteSpace: "nowrap",
              boxShadow: shadow,
              fontSize: Math.min(
                56,
                1250 / line.map((w) => w[1]).join(" ").length,
              ),
              letterSpacing: "-0.03em",
              transform:
                "translateY(" +
                (1 - ease((f - line[0][0] + 1) / 4)) * 17 +
                "px)",
            }}
          >
            {line.map((w, i) => (
              <span
                key={i}
                style={{
                  color:
                    w === word ? "#53baff" : w[0] < f ? "white" : "#b2bac8",
                }}
              >
                {i ? " " : ""}
                {w[1]}
              </span>
            ))}
          </div>
        </A>
      )}
      {project.footer && (
        <Img
          src={asset(project.footer)}
          style={{ ...pos, width: 872, left: 68, top: 292 }}
        />
      )}
      {project.cta && f >= project.cta.start && (
        <div
          style={{
            ...pos,
            top: 1070,
            width: 1020,
            opacity: ease((f - project.cta.start) / 7),
            transform:
              "scale(" +
              (0.88 + 0.12 * ease((f - project.cta.start) / 8)) +
              ")",
          }}
        >
          <span style={chip(f >= project.cta.click)}>
            {f >= project.cta.click ? project.cta.after : project.cta.text}
          </span>
        </div>
      )}
      {(project.audio || project.video) && (
        <Audio src={asset(project.audio || project.video)} />
      )}
      {project.music && (
        <Audio src={asset(project.music)} volume={project.gain ?? 0.25} />
      )}
    </A>
  );
}
export const Root = () => (
  <Composition
    id="CobaltPulse"
    component={Film}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={project.duration}
  />
);
