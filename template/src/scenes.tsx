import React from 'react';
import { AbsoluteFill, interpolate, spring, random, Easing } from 'remotion';
import katex from 'katex';
import { C, colorOf, FONT_BODY, FONT_TITLE } from './theme';
import type { Layout } from './Main';

const FPS = 30;
const sp = (t: number, at: number, cfg: any = {}) =>
  t < at ? 0 : spring({ frame: Math.round((t - at) * FPS), fps: FPS, config: { damping: 14, mass: 0.8, ...cfg } });
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lin = (t: number, a: number, d: number) => clamp01((t - a) / d);

export const Tex: React.FC<{ tex: string; size: number; color?: string }> = ({ tex, size, color }) => (
  <span
    style={{ fontSize: size, color: color || C.text, display: 'inline-block', lineHeight: 1.25 }}
    dangerouslySetInnerHTML={{ __html: katex.renderToString('\\displaystyle ' + tex, { throwOnError: false, displayMode: false }) }}
  />
);

// Titre révélé mot par mot
const WordReveal: React.FC<{ text: string; t: number; at: number; size: number; color?: string; stagger?: number; weight?: number }> = ({
  text, t, at, size, color, stagger = 0.09, weight = 800,
}) => (
  <span style={{ fontFamily: FONT_TITLE, fontWeight: weight, fontSize: size, color: color || C.text, lineHeight: 1.15 }}>
    {text.split(' ').map((w, i) => {
      const p = sp(t, at + i * stagger, { damping: 13 });
      return (
        <span key={i} style={{
          display: 'inline-block', marginRight: '0.28em', opacity: p,
          transform: `translateY(${(1 - p) * 40}px) rotate(${(1 - p) * 6}deg)`, filter: `blur(${(1 - p) * 6}px)`,
        }}>{w}</span>
      );
    })}
  </span>
);

// Encadré façon « à la main »
const HandBox: React.FC<{ t: number; at: number; color?: string }> = ({ t, at, color = C.yellow }) => {
  const p = Easing.out(Easing.cubic)(lin(t, at, 0.7));
  if (p <= 0) return null;
  return (
    <svg style={{ position: 'absolute', left: -28, top: -20, width: 'calc(100% + 56px)', height: 'calc(100% + 40px)', overflow: 'visible' }}
      viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M3,8 C25,3 70,5 97,6 C98,35 97,70 96,93 C70,97 30,96 4,94 C2,70 3,35 4,4 L12,6"
        fill="none" stroke={color} strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinecap="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};

// Surlignage façon marqueur
const Highlight: React.FC<{ t: number; at: number; color?: string }> = ({ t, at, color = C.yellow }) => {
  const p = Easing.out(Easing.cubic)(lin(t, at, 0.5));
  return (
    <div style={{
      position: 'absolute', left: -10, bottom: 2, height: '42%', width: `calc(${p * 100}% + 20px)`,
      background: color, opacity: 0.28, borderRadius: 8, transform: 'skewX(-12deg)', zIndex: -1,
    }} />
  );
};

const Heading: React.FC<{ text: string; t: number; at: number; L: Layout }> = ({ text, t, at, L }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, textAlign: L.v ? 'center' : 'left' }}>
    <WordReveal text={text} t={t} at={at} size={L.v ? 50 : 52} color={C.text} stagger={0.06} />
    <div style={{
      height: 6, borderRadius: 3, marginTop: 10, background: `linear-gradient(90deg, ${C.yellow}, ${C.pink})`,
      width: `${Easing.out(Easing.cubic)(lin(t, at + 0.2, 0.6)) * (L.v ? 40 : 22)}%`, marginLeft: L.v ? 'auto' : 0, marginRight: L.v ? 'auto' : 0,
    }} />
  </div>
);

// ---------- Accroche ----------
const Hook: React.FC<P> = ({ sc, t, L }) => {
  const { w, h } = L.content;
  let shake = 0;
  sc.items.forEach((it: any) => {
    if (it.shake && t >= it.at && t < it.at + 0.35) shake = 1 - (t - it.at) / 0.35;
  });
  const sx = (random(`s${Math.round(t * 30)}`) - 0.5) * 34 * shake;
  const sy = (random(`y${Math.round(t * 30)}`) - 0.5) * 34 * shake;
  const zoom = 1 + (t - sc.start) * 0.02;
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px) scale(${zoom})` }}>
      {sc.items.map((it: any, i: number) => {
        const p = sp(t, it.at, { damping: 9, stiffness: 180 });
        if (p <= 0) return null;
        const scale = interpolate(p, [0, 1], [3.2, 1]);
        const x = w / 2 + (it.x || 0) * w * (L.v ? 0.55 : 1);
        const y = h / 2 + (it.y || 0) * h;
        const col = colorOf(it.color || (it.tex ? 'yellow' : undefined));
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale}) rotate(${it.rot || 0}deg)`,
            opacity: clamp01(p * 1.5), whiteSpace: L.v && !it.tex ? 'normal' : 'nowrap', width: L.v && !it.tex ? 940 : undefined, textAlign: 'center',
          }}>
            {it.tex ? (
              <div style={{
                padding: '10px 34px', borderRadius: 28, background: 'rgba(255,255,255,0.07)', border: `3px solid ${col}`,
                boxShadow: `0 0 40px ${col}55`,
              }}><Tex tex={it.tex} size={L.v ? 100 : 130} color={col} /></div>
            ) : (
              <div style={{
                fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 72 : 84, lineHeight: 1.15, color: it.color ? col : C.text,
                textShadow: `0 6px 0 ${C.pink}, 0 0 40px rgba(255,92,138,0.5)`, letterSpacing: 1,
              }}>{it.text}</div>
            )}
          </div>
        );
      })}
      {sc.counter && t >= sc.counter.at && (() => {
        const c = sc.counter;
        const v = Math.round(interpolate(lin(t, c.at, 1.0), [0, 1], [c.from, c.to]));
        const p = sp(t, c.at, { damping: 10 });
        return (
          <div style={{
            position: 'absolute', left: w / 2, top: L.v ? h * 0.92 : h * 0.93, transform: `translate(-50%,-50%) scale(${p})`,
            fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 80 : 72, color: C.pink, padding: '4px 30px',
            borderRadius: 20, background: 'rgba(255,92,138,0.12)', border: `3px solid ${C.pink}`, whiteSpace: 'nowrap',
          }}>{c.prefix || ''}{v}{c.suffix || ''}</div>
        );
      })()}
    </div>
  );
};

// ---------- Titre ----------
const Title: React.FC<P> = ({ sc, t, L }) => {
  const p = sp(t, sc.at);
  const sweep = lin(t, sc.at + 0.6, 0.9);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{
        fontFamily: FONT_BODY, fontWeight: 700, fontSize: L.v ? 32 : 30, color: C.bg1, background: C.yellow,
        padding: '10px 26px', borderRadius: 40, letterSpacing: 2, transform: `translateY(${(1 - p) * -60}px)`, opacity: p,
      }}>{sc.kicker}</div>
      <div style={{ position: 'relative', marginTop: 30, overflow: 'hidden', padding: '0 20px' }}>
        <WordReveal text={sc.title} t={t} at={sc.at + 0.15} size={L.v ? 104 : 120} stagger={0.12} />
        <div style={{
          position: 'absolute', top: 0, bottom: 0, width: 160, left: `${-20 + sweep * 130}%`,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)', transform: 'skewX(-20deg)',
          opacity: sweep > 0 && sweep < 1 ? 1 : 0,
        }} />
      </div>
      <div style={{ marginTop: 26, fontSize: L.v ? 40 : 40, color: C.cyan, fontWeight: 700, opacity: lin(t, sc.at + 0.9, 0.5), maxWidth: L.v ? 900 : 1400 }}>
        {sc.subtitle}
      </div>
    </div>
  );
};

// ---------- Cartes qui pivotent en 3D ----------
const Cards: React.FC<P> = ({ sc, t, L }) => {
  const n = sc.items.length;
  const cols = L.v ? (n === 4 ? 2 : 1) : sc.cols || n;
  const stamp = sc.stamp;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Heading text={sc.heading} t={t} L={L} at={sc.at} />
      <div style={{
        position: 'absolute', left: 0, right: 0, top: L.v ? 150 : 140, bottom: L.v ? 120 : 40,
        display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: L.v ? 30 : 40, alignContent: 'center',
        perspective: 1400,
      }}>
        {sc.items.map((it: any, i: number) => {
          const p = sp(t, it.at, { damping: 12 });
          const rot = interpolate(p, [0, 1], [-100, 0]);
          return (
            <div key={i} style={{
              minHeight: L.v ? (n === 4 ? 260 : 240) : n === 4 ? 300 : 340, padding: L.v ? '22px 24px' : '24px 20px', boxSizing: 'border-box', borderRadius: 30, background: C.card,
              border: `2px solid ${p > 0.5 ? [C.cyan, C.yellow, C.pink, C.green][i % 4] : C.cardBorder}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
              transform: `rotateY(${rot}deg) translateY(${(1 - p) * 30}px)`, opacity: clamp01(p * 2), backfaceVisibility: 'hidden',
              boxShadow: p > 0.5 ? `0 20px 50px rgba(0,0,0,0.35)` : 'none',
            }}>
              {it.title && <div style={{ fontSize: L.v ? 32 : 30, color: C.dim, fontWeight: 700 }}>{it.title}</div>}
              <Tex tex={it.tex} size={L.v ? (n === 4 ? 62 : 58) : n === 4 ? 76 : 54} />
            </div>
          );
        })}
      </div>
      {stamp && t >= stamp.at && (() => {
        const p = sp(t, stamp.at, { damping: 9, stiffness: 200 });
        return (
          <div style={{
            position: 'absolute', left: '50%', bottom: L.v ? 0 : -10,
            transform: `translateX(-50%) scale(${interpolate(p, [0, 1], [2.6, 1])}) rotate(-4deg)`, opacity: clamp01(p * 2),
            fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 46 : 50, color: C.yellow, whiteSpace: 'nowrap',
            border: `5px solid ${C.yellow}`, borderRadius: 18, padding: '6px 30px', background: 'rgba(10,15,44,0.85)',
          }}>{stamp.text}</div>
        );
      })()}
    </div>
  );
};

// ---------- Équations qui se transforment étape par étape ----------
const Steps: React.FC<P> = ({ sc, t, L }) => {
  const steps = sc.steps;
  const gap = L.v ? 210 : 175;
  const areaTop = L.v ? 160 : 130;
  const areaH = L.content.h - areaTop;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Heading text={sc.heading} t={t} L={L} at={sc.at} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: areaTop, height: areaH }}>
        {steps.map((st: any, i: number) => {
          const p = sp(t, st.at, { damping: 15 });
          if (p <= 0) return null;
          let level = 0;
          for (let j = i + 1; j < steps.length; j++) level += sp(t, steps[j].at, { damping: 16 });
          const isLast = level < 0.5;
          const y = areaH * (L.v ? 0.45 : 0.58) - level * gap;
          const scale = (1 - Math.min(level, 1.5) * 0.22) * interpolate(p, [0, 1], [0.85, 1]);
          const op = clamp01(p * 1.6) * clamp01(1.8 - level) * (isLast ? 1 : 0.75);
          const size = L.v ? 56 : 66;
          return (
            <div key={i} style={{
              position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center',
              transform: `translateY(-50%) translateY(${(1 - p) * 50}px) scale(${scale})`, opacity: op,
              filter: `blur(${(1 - p) * 8}px)`,
            }}>
              <div style={{ position: 'relative', padding: '8px 18px' }}>
                <Tex tex={st.tex} size={size} color={st.box && t >= st.at ? C.text : C.text} />
                {st.box && <HandBox t={t} at={st.at + 0.25} />}
                {st.box && <Highlight t={t} at={st.at + 0.15} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Énoncé ----------
const Statement: React.FC<P> = ({ sc, t, L }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <Heading text={sc.heading} t={t} L={L} at={sc.at} />
    <div style={{
      position: 'absolute', left: 0, right: 0, top: L.v ? 170 : 150, bottom: 20, display: 'flex', flexDirection: 'column',
      justifyContent: 'center', gap: L.v ? 50 : 40, alignItems: L.v ? 'center' : 'flex-start',
    }}>
      {sc.lines.map((ln: any, i: number) => {
        const p = sp(t, ln.at + i * 0.08, { damping: 14 });
        return (
          <div key={i} style={{
            position: 'relative', opacity: clamp01(p * 1.5), transform: `translateX(${(1 - p) * -80}px)`,
            padding: ln.small ? '18px 26px' : '10px 24px', borderRadius: 20,
            background: ln.small ? C.card : 'transparent', border: ln.small ? `2px solid ${C.cardBorder}` : 'none',
            maxWidth: '100%', textAlign: L.v ? 'center' : 'left',
          }}>
            {ln.tex ? <><Tex tex={ln.tex} size={L.v ? 60 : 70} /><Highlight t={t} at={ln.at + 0.3} color={C.cyan} /></> : (
              <div style={{ fontSize: L.v ? 38 : 38, fontWeight: 700, lineHeight: 1.5, color: C.text }}>
                {ln.text.split('   ').map((s: string, k: number) => (
                  <div key={k} style={{ opacity: lin(t, ln.at + 0.3 + k * 0.25, 0.3) }}>{s}</div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

// ---------- Courbes qui se tracent ----------
const Graph: React.FC<P> = ({ sc, t, L }) => {
  const vw = sc.view;
  const gw = L.v ? L.content.w : L.content.w * 0.56;
  const gh = L.v ? 560 : L.content.h - 130;
  const gx = 0;
  const gy = L.v ? 140 : 120;
  const X = (x: number) => ((x - vw.xmin) / (vw.xmax - vw.xmin)) * gw;
  const Y = (y: number) => gh - ((y - vw.ymin) / (vw.ymax - vw.ymin)) * gh;
  const axP = Easing.out(Easing.cubic)(lin(t, sc.start + 0.1, 0.6));
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Heading text={sc.heading} t={t} L={L} at={sc.at} />
      <div style={{
        position: 'absolute', left: gx, top: gy, width: gw, height: gh, borderRadius: 24, background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${C.cardBorder}`,
      }}>
        <svg width={gw} height={gh} style={{ overflow: 'visible' }}>
          <defs><clipPath id={`clip-${sc.id}`}><rect x={0} y={0} width={gw} height={gh} rx={24} /></clipPath></defs>
          {/* axes */}
          <line x1={X(vw.xmin)} x2={X(vw.xmin) + (X(vw.xmax) - X(vw.xmin)) * axP} y1={Y(0)} y2={Y(0)} stroke={C.dim} strokeWidth={3} />
          <line x1={X(0)} x2={X(0)} y1={Y(vw.ymin)} y2={Y(vw.ymin) - (Y(vw.ymin) - Y(vw.ymax)) * axP} stroke={C.dim} strokeWidth={3} />
          <text x={X(vw.xmax) - 14} y={Y(0) - 14} fill={C.dim} fontSize={30} fontStyle="italic" opacity={axP} textAnchor="end">{sc.xlabel || 'x'}</text>
          <text x={X(0) + 14} y={Y(vw.ymax) + 34} fill={C.dim} fontSize={30} fontStyle="italic" opacity={axP}>{sc.ylabel || 'y'}</text>
          {sc.curves.map((c: any, i: number) => {
            const prog = Easing.inOut(Easing.cubic)(lin(t, c.at, c.draw || 2));
            if (prog <= 0) return null;
            const pts = c.pts.filter((p: number[]) => p[1] > vw.ymin - 1 && p[1] < vw.ymax + 1);
            const n = Math.max(2, Math.round(pts.length * prog));
            const sub = pts.slice(0, n);
            const d = sub.map((p: number[], k: number) => `${k ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
            const head = sub[sub.length - 1];
            const col = colorOf(c.color);
            return (
              <g key={i} clipPath={`url(#clip-${sc.id})`}>
                <path d={d} fill="none" stroke={col} strokeWidth={14} opacity={0.18} strokeLinecap="round" />
                <path d={d} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />
                {prog < 1 && <circle cx={X(head[0])} cy={Y(head[1])} r={12} fill={C.text} style={{ filter: `drop-shadow(0 0 12px ${col})` }} />}
              </g>
            );
          })}
          {(sc.points || []).map((p: any, i: number) => {
            const k = sp(t, p.at, { damping: 9 });
            if (k <= 0) return null;
            const col = colorOf(p.color || 'yellow');
            const filled = !p.hole || (p.fillAt != null && t >= p.fillAt);
            const fillP = p.hole && p.fillAt != null ? sp(t, p.fillAt, { damping: 8 }) : 1;
            const pulse = p.big ? (Math.sin((t - p.at) * 6) + 1) / 2 : 0;
            const cx = X(p.x), cy = Y(p.y);
            const right = cx < gw * 0.6;
            return (
              <g key={i} transform={`translate(${cx},${cy}) scale(${k})`}>
                {p.big && <circle r={26 + pulse * 16} fill="none" stroke={col} strokeWidth={4} opacity={1 - pulse * 0.6} />}
                {p.y !== 0 && <line x1={0} x2={0} y1={0} y2={Y(0) - cy} stroke={col} strokeDasharray="8 8" strokeWidth={2} opacity={0.6} />}
                <circle r={13} fill={filled ? col : C.bg1} stroke={col} strokeWidth={5} transform={`scale(${p.hole ? 0.8 + 0.4 * fillP : 1})`} />
                <text x={right ? 24 : -24} y={p.y >= 0 ? -22 : 44} fill={col} fontSize={L.v ? 36 : 34} fontWeight={700}
                  textAnchor={right ? 'start' : 'end'} fontFamily={FONT_BODY}>{p.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      {/* panneau latéral : formule, note, puces */}
      <div style={{
        position: 'absolute', left: L.v ? 0 : gw + 50, right: 0, top: L.v ? gy + gh + 30 : gy, bottom: L.v ? 0 : 20,
        display: 'flex', flexDirection: 'column', gap: L.v ? 22 : 30, justifyContent: L.v ? 'flex-start' : 'center',
        alignItems: L.v ? 'center' : 'flex-start',
      }}>
        {sc.formula && t >= sc.formula.at && (() => {
          const p = sp(t, sc.formula.at);
          return (
            <div style={{
              position: 'relative', padding: '22px 28px', borderRadius: 24, background: 'rgba(61,217,255,0.08)',
              border: `2px solid ${C.cyan}`, opacity: p, transform: `translateY(${(1 - p) * 30}px) rotateX(${(1 - p) * 70}deg)`,
              maxWidth: '100%',
            }}>
              {(sc.formula.lines || [sc.formula.tex]).map((ln: string, k: number) => (<div key={k}><Tex tex={ln} size={sc.formula.lines ? (L.v ? 44 : 40) : L.v ? 54 : 52} /></div>))}
            </div>
          );
        })()}
        {sc.note && t >= sc.note.at && (() => {
          const p = sp(t, sc.note.at, { damping: 10 });
          return (
            <div style={{ position: 'relative', fontSize: L.v ? 40 : 38, fontWeight: 700, color: C.yellow, transform: `scale(${p}) rotate(-2deg)`, opacity: p }}>
              {sc.note.text}
              <svg style={{ position: 'absolute', left: 0, bottom: -14, width: '100%', height: 16 }} viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M2,6 C30,2 60,9 98,4" stroke={C.yellow} strokeWidth={3} fill="none" vectorEffect="non-scaling-stroke"
                  pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, sc.note.at + 0.2, 0.5)} />
              </svg>
            </div>
          );
        })()}
        {sc.chips && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: L.v ? 'center' : 'flex-start' }}>
            {sc.chips.map((c: any, i: number) => {
              const p = sp(t, c.at, { damping: 8, stiffness: 160 });
              return (
                <div key={i} style={{
                  padding: '12px 24px', borderRadius: 40, background: [C.cyan, C.yellow, C.pink][i % 3], color: C.bg1,
                  fontWeight: 800, fontSize: L.v ? 32 : 30, transform: `scale(${p}) translateY(${(1 - p) * -40}px)`, opacity: clamp01(p * 2),
                }}>{c.text}</div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- Fin : annonce + abonnement + confettis ----------
const Outro: React.FC<P> = ({ sc, t, L, day }) => {
  const p = sp(t, sc.at, { damping: 10 });
  const subAt = sc.subscribeAt;
  const sb = sp(t, subAt, { damping: 9 });
  const clickT = subAt + 0.9;
  const clicked = t >= clickT;
  const cursorP = Easing.inOut(Easing.cubic)(lin(t, subAt + 0.2, 0.7));
  const { w, h } = L.content;
  const confT = t - (sc.at + 0.2);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: L.v ? 'flex-start' : 'center', paddingTop: L.v ? 40 : 0, textAlign: 'center' }}>
        <div style={{
          fontFamily: FONT_BODY, fontWeight: 800, fontSize: L.v ? 44 : 40, color: C.bg1, background: C.yellow, padding: '10px 30px',
          borderRadius: 40, transform: `scale(${p}) rotate(${(1 - p) * -10}deg)`, letterSpacing: 2,
        }}>{sc.next}</div>
        <div style={{ marginTop: 26 }}><WordReveal text={sc.nextTitle} t={t} at={sc.at + 0.25} size={L.v ? 84 : 96} /></div>
        <div style={{ marginTop: 14, fontSize: L.v ? 40 : 40, color: C.cyan, fontWeight: 700, opacity: lin(t, sc.at + 0.6, 0.4) }}>{sc.nextSub}</div>
        <div style={{ marginTop: L.v ? 60 : 50, position: 'relative', transform: `scale(${sb * (clicked ? 1 + 0.08 * Math.max(0, 1 - (t - clickT) * 4) : 1)})` }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16, padding: '20px 44px', borderRadius: 16,
            background: clicked ? '#3A3F5C' : '#FF0033', color: '#fff', fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 48 : 46,
            boxShadow: clicked ? 'none' : '0 0 40px rgba(255,0,51,0.55)',
          }}>
            {clicked ? 'ABONNÉ ✓' : "S'ABONNER"} <span style={{ transform: `rotate(${clicked ? Math.sin(t * 20) * 18 * Math.max(0, 1 - (t - clickT)) : 0}deg)`, display: 'inline-block' }}>🔔</span>
          </div>
          {sb > 0 && (
            <div style={{
              position: 'absolute', left: interpolate(cursorP, [0, 1], [w * 0.4, 160]), top: interpolate(cursorP, [0, 1], [260, 50]),
              fontSize: 64, transform: `scale(${t >= clickT && t < clickT + 0.15 ? 0.8 : 1})`, opacity: lin(t, subAt + 0.1, 0.2),
            }}>👆</div>
          )}
        </div>
        {L.v && (
          <div style={{
            marginTop: 70, padding: '18px 34px', borderRadius: 24, background: 'rgba(255,0,51,0.15)', border: '3px solid #FF0033',
            fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 48, color: '#fff', transform: `scale(${sp(t, sc.at + 0.4, { damping: 10 })})`,
          }}>▶ Vidéo complète sur YouTube</div>
        )}
      </div>
      {/* confettis */}
      {confT > 0 && Array.from({ length: 90 }).map((_, i) => {
        const x0 = random(`cx${i}`) * w;
        const delay = random(`cd${i}`) * 1.2;
        const tt = confT - delay;
        if (tt < 0) return null;
        const y = -80 + tt * (300 + random(`cv${i}`) * 300) + tt * tt * 60;
        const x = x0 + Math.sin(tt * 3 + i) * 50;
        const col = [C.yellow, C.cyan, C.pink, C.green, C.violet][i % 5];
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y - L.content.y, width: 16, height: 26, background: col, borderRadius: 4,
            transform: `rotate(${tt * 360 * (random(`cr${i}`) - 0.5) * 2}deg)`, opacity: y > h + 200 ? 0 : 0.95,
          }} />
        );
      })}
    </div>
  );
};

type P = { sc: any; t: number; L: Layout; idx: number; day: any };
const MAP: Record<string, React.FC<P>> = { hook: Hook, title: Title, cards: Cards, steps: Steps, statement: Statement, graph: Graph, outro: Outro };

// ---------- Enveloppe de scène : transitions variées ----------
export const SceneView: React.FC<P> = (props) => {
  const { sc, t, L, idx } = props;
  const Comp = MAP[sc.type];
  const e = Easing.out(Easing.cubic)(lin(t, sc.start, 0.45));
  const x = 1 - lin(t, sc.end - 0.18, 0.18);
  const kind = idx === 0 ? 'none' : ['wipe', 'zoom', 'slide', 'flip', 'blur'][idx % 5];
  let style: React.CSSProperties = {};
  if (kind === 'wipe') style = { clipPath: `inset(0 ${(1 - e) * 100}% 0 0)` };
  if (kind === 'zoom') style = { transform: `scale(${0.7 + 0.3 * e})`, opacity: e };
  if (kind === 'slide') style = { transform: `translateX(${(1 - e) * 300}px)`, opacity: e };
  if (kind === 'flip') style = { transform: `perspective(1600px) rotateX(${(1 - e) * 60}deg)`, opacity: e };
  if (kind === 'blur') style = { filter: `blur(${(1 - e) * 20}px)`, opacity: e };
  return (
    <AbsoluteFill style={{ opacity: x }}>
      <div style={{ position: 'absolute', left: L.content.x, top: L.content.y, width: L.content.w, height: L.content.h, ...style }}>
        {Comp ? <Comp {...props} /> : null}
      </div>
    </AbsoluteFill>
  );
};
