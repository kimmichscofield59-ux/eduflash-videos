import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring,
  continueRender, delayRender, random, Easing,
} from 'remotion';
import 'katex/dist/katex.min.css';
import { C, FONT_BODY, FONT_TITLE } from './theme';
import { SceneView } from './scenes';

export type DayData = any;

// ---------- Mise en page selon le format ----------
export type Layout = {
  W: number; H: number; v: boolean;
  content: { x: number; y: number; w: number; h: number };
  sub: React.CSSProperties; subMax: number;
  avatar: { x: number; y: number; size: number };
  s: number; // échelle typographique
};
export const layoutOf = (fmt: string): Layout =>
  fmt === 'v'
    ? {
        W: 1080, H: 1920, v: true,
        content: { x: 50, y: 250, w: 980, h: 1040 },
        sub: { left: 50, right: 50, top: 1330, height: 190 }, subMax: 4,
        avatar: { x: 56, y: 1560, size: 200 }, s: 1.0,
      }
    : {
        W: 1920, H: 1080, v: false,
        content: { x: 110, y: 130, w: 1700, h: 690 },
        sub: { left: 300, right: 90, bottom: 46, height: 120 }, subMax: 7,
        avatar: { x: 44, y: 846, size: 190 }, s: 1.0,
      };

// ---------- Polices locales ----------
const fontCss = `
@font-face{font-family:'Poppins';font-weight:600;src:url('${staticFile('fonts/Poppins-600.woff2')}') format('woff2');}
@font-face{font-family:'Poppins';font-weight:800;src:url('${staticFile('fonts/Poppins-800.woff2')}') format('woff2');}
@font-face{font-family:'Inter';font-weight:500;src:url('${staticFile('fonts/Inter-500.woff2')}') format('woff2');}
@font-face{font-family:'Inter';font-weight:700;src:url('${staticFile('fonts/Inter-700.woff2')}') format('woff2');}
.katex{font-size:1em;}
`;
const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const faces = [
      new FontFace('Poppins', `url(${staticFile('fonts/Poppins-600.woff2')})`, { weight: '600' }),
      new FontFace('Poppins', `url(${staticFile('fonts/Poppins-800.woff2')})`, { weight: '800' }),
      new FontFace('Inter', `url(${staticFile('fonts/Inter-500.woff2')})`, { weight: '500' }),
      new FontFace('Inter', `url(${staticFile('fonts/Inter-700.woff2')})`, { weight: '700' }),
    ];
    Promise.all(faces.map((f) => f.load().then((ff) => (document as any).fonts.add(ff))))
      .then(() => (document as any).fonts.ready)
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

// ---------- Fond animé ----------
const Background: React.FC<{ t: number; L: Layout }> = ({ t, L }) => {
  const blobs = [0, 1, 2, 3].map((i) => {
    const x = (0.2 + 0.6 * random(`bx${i}`)) * L.W + Math.sin(t * 0.3 + i) * 120;
    const y = (0.2 + 0.6 * random(`by${i}`)) * L.H + Math.cos(t * 0.25 + i * 2) * 120;
    const col = [C.violet, C.cyan, C.pink, C.yellow][i];
    return (
      <div key={i} style={{
        position: 'absolute', left: x - 300, top: y - 300, width: 600, height: 600, borderRadius: '50%',
        background: col, opacity: 0.1, filter: 'blur(120px)',
      }} />
    );
  });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 20%, ${C.bg2} 0%, ${C.bg1} 70%)` }}>
      {blobs}
      <AbsoluteFill style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        backgroundSize: '60px 60px', backgroundPosition: `${(t * 6) % 60}px ${(t * 6) % 60}px`,
      }} />
    </AbsoluteFill>
  );
};

// ---------- Logo ----------
const Logo: React.FC<{ L: Layout }> = ({ L }) => (
  <div style={{
    position: 'absolute', right: L.v ? 50 : 60, top: L.v ? 150 : 34, display: 'flex', alignItems: 'center', gap: 10,
    fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 40 : 34, color: C.text, letterSpacing: 0.5,
  }}>
    <span style={{
      display: 'inline-flex', width: L.v ? 54 : 46, height: L.v ? 54 : 46, borderRadius: 14, alignItems: 'center',
      justifyContent: 'center', background: `linear-gradient(135deg, ${C.yellow}, ${C.pink})`, fontSize: L.v ? 32 : 28,
    }}>⚡</span>
    <span>Edu<span style={{ color: C.yellow }}>Flash</span></span>
  </div>
);

// ---------- Barre de progression par partie ----------
const Progress: React.FC<{ t: number; L: Layout; parts: any[] }> = ({ t, L, parts }) => {
  const left = L.v ? 50 : 60;
  const width = L.v ? L.W - 100 : L.W - 420;
  const top = L.v ? 70 : 40;
  return (
    <div style={{ position: 'absolute', left, top, width, display: 'flex', gap: 10 }}>
      {parts.map((p, i) => {
        const f = Math.max(0, Math.min(1, (t - p.start) / (p.end - p.start)));
        const active = t >= p.start && t < p.end;
        return (
          <div key={i} style={{ flex: p.end - p.start, minWidth: 0 }}>
            <div style={{ height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.15)', overflow: 'hidden' }}>
              <div style={{
                width: `${f * 100}%`, height: '100%', borderRadius: 5,
                background: `linear-gradient(90deg, ${C.cyan}, ${C.yellow})`,
                boxShadow: active ? `0 0 14px ${C.yellow}` : 'none',
              }} />
            </div>
            <div style={{
              marginTop: 8, fontFamily: FONT_BODY, fontWeight: 700, fontSize: L.v ? 22 : 20, whiteSpace: 'nowrap',
              overflow: 'hidden', textOverflow: 'ellipsis', color: active ? C.yellow : C.dim,
              opacity: L.v && !active ? 0 : 1,
            }}>{p.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Photo du présentateur en cercle + anneaux qui pulsent avec la voix ----------
const Avatar: React.FC<{ L: Layout; level: number; t: number }> = ({ L, level, t }) => {
  const { x, y, size } = L.avatar;
  const pop = spring({ frame: Math.round(t * 30), fps: 30, config: { damping: 12 } });
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: size, height: size, transform: `scale(${pop})` }}>
      {[0, 1, 2].map((k) => {
        const sc = 1 + 0.06 + level * (0.1 + k * 0.09) + Math.sin(t * 6 + k) * 0.01 * level;
        return (
          <div key={k} style={{
            position: 'absolute', inset: 0, borderRadius: '50%', border: `${4 - k}px solid ${[C.yellow, C.cyan, C.pink][k]}`,
            transform: `scale(${sc})`, opacity: 0.15 + level * (0.75 - k * 0.2),
          }} />
        );
      })}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', border: `5px solid ${C.text}`,
        boxShadow: `0 0 ${20 + level * 30}px rgba(255,200,61,${0.3 + level * 0.4})`, background: C.bg2,
      }}>
        <Img src={staticFile('prof.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    </div>
  );
};

// ---------- Sous-titres karaoké ----------
const Subtitles: React.FC<{ t: number; L: Layout; sentences: any[] }> = ({ t, L, sentences }) => {
  const s = sentences.find((x) => t >= x.start - 0.05 && t < x.end + 0.12);
  if (!s) return null;
  const words = s.words;
  const chunks: any[][] = [];
  let cur: any[] = [];
  words.forEach((w: any, i: number) => {
    cur.push({ ...w, i });
    const endPunct = /[.,:;!?]$/.test(w.w);
    if (cur.length >= L.subMax || (endPunct && cur.length >= 2 && i < words.length - 1)) {
      chunks.push(cur);
      cur = [];
    }
  });
  if (cur.length) chunks.push(cur);
  let ci = 0;
  chunks.forEach((c, k) => { if (t >= c[0].s - 0.05) ci = k; });
  const chunk = chunks[ci];
  const enter = Math.min(1, Math.max(0, (t - chunk[0].s + 0.05) / 0.12));
  return (
    <div style={{
      position: 'absolute', ...L.sub, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        padding: L.v ? '18px 28px' : '14px 30px', borderRadius: 22, background: 'rgba(5,8,25,0.72)',
        border: '1px solid rgba(255,255,255,0.12)', textAlign: 'center', maxWidth: '100%',
        fontFamily: FONT_TITLE, fontWeight: 800, fontSize: L.v ? 58 : 46, lineHeight: 1.2,
        transform: `translateY(${(1 - enter) * 12}px)`, opacity: 0.4 + 0.6 * enter,
      }}>
        {chunk.map((w: any) => {
          const active = t >= w.s && t < w.e + 0.04;
          const said = t >= w.e;
          return (
            <span key={w.i} style={{
              display: 'inline-block', margin: '0 0.18em',
              color: active ? C.yellow : said ? C.text : 'rgba(244,246,255,0.45)',
              transform: `scale(${active ? 1.08 : 1})`,
              textShadow: active ? `0 0 18px rgba(255,200,61,0.6)` : 'none',
            }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Composition principale ----------
export const Main: React.FC<{ day: DayData }> = ({ day }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const L = layoutOf(day.format);
  const level = day.env[Math.min(day.env.length - 1, frame)] || 0;
  const sceneIdx = day.scenes.findIndex((s: any) => t >= s.start && t < s.end);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_BODY, color: C.text, overflow: 'hidden' }}>
      <style>{fontCss}</style>
      <Background t={t} L={L} />
      {day.scenes.map((sc: any, i: number) =>
        t >= sc.start - 0.01 && t < sc.end + 0.01 ? (
          <SceneView key={sc.id} sc={sc} t={t} L={L} idx={i} day={day} />
        ) : null,
      )}
      {/* balayage lumineux à chaque changement de scène */}
      {sceneIdx > 0 && (() => {
        const sc = day.scenes[sceneIdx];
        const p = (t - sc.start) / 0.55;
        if (p < 0 || p > 1) return null;
        return (
          <AbsoluteFill style={{ pointerEvents: 'none' }}>
            <div style={{
              position: 'absolute', top: -L.H * 0.5, height: L.H * 2, width: L.W * 0.25,
              left: interpolate(p, [0, 1], [-L.W * 0.4, L.W * 1.2], { easing: Easing.inOut(Easing.cubic) }),
              transform: 'rotate(18deg)',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.16), rgba(61,217,255,0.22), transparent)',
            }} />
          </AbsoluteFill>
        );
      })()}
      <Progress t={t} L={L} parts={day.parts} />
      <Logo L={L} />
      <Subtitles t={t} L={L} sentences={day.sentences} />
      <Avatar L={L} level={level} t={t} />
      <Audio src={staticFile(day.audio)} />
    </AbsoluteFill>
  );
};
