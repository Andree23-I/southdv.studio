import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const AuditReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background subtle pulse & neon gradient
  const bgGlow = interpolate(
    Math.sin((frame / fps) * 2),
    [-1, 1],
    [0.15, 0.35]
  );

  return (
    <AbsoluteFill className="bg-[#05070c] text-white font-sans overflow-hidden select-none">
      <Audio src={staticFile("audit-voce.mp3")} />

      {/* Cyber Grid & Ambient Glows */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #00f0ff 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{
          backgroundColor: `rgba(0, 240, 255, ${bgGlow})`,
        }}
      />
      <div
        className="absolute bottom-10 -right-40 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
        style={{
          backgroundColor: `rgba(28, 156, 240, ${bgGlow * 0.8})`,
        }}
      />

      {/* Top Header Bar */}
      <div className="absolute top-16 left-12 right-12 flex items-center justify-between z-50">
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.2)]">
          <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xl font-mono font-bold tracking-wider text-cyan-300">
            SOUTHDV.STUDIO
          </span>
        </div>
        <span className="px-4 py-2 rounded-full bg-slate-800/80 text-sm font-mono text-gray-400 border border-slate-700">
          WEB SPEED LAB ⚡
        </span>
      </div>

      {/* SCENE 1: 0s - 5.7s (Frames 0 - 171) */}
      <Sequence from={0} durationInFrames={171}>
        <SceneOne />
      </Sequence>

      {/* SCENE 2: 5.7s - 8.5s (Frames 171 - 255) */}
      <Sequence from={171} durationInFrames={84}>
        <SceneTwo />
      </Sequence>

      {/* SCENE 3: 8.5s - 14.7s (Frames 255 - 441) */}
      <Sequence from={255} durationInFrames={186}>
        <SceneThree />
      </Sequence>

      {/* SCENE 4: 14.7s - 20.7s (Frames 441 - 621) */}
      <Sequence from={441} durationInFrames={180}>
        <SceneFour />
      </Sequence>

      {/* SCENE 5: 20.7s - 28.0s (Frames 621 - 840) */}
      <Sequence from={621} durationInFrames={219}>
        <SceneFive />
      </Sequence>

      {/* Persistent Word-by-word Subtitle / Captions Bar at bottom */}
      <CaptionsTicker frame={frame} fps={fps} />

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-900 z-50">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400"
          style={{ width: `${(frame / 840) * 100}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 1: The Shocking Stat (53% Abbandona)
// ==========================================
const SceneOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });
  const statPop = spring({
    frame: frame - 15,
    fps,
    config: { damping: 10, mass: 0.5 },
  });
  const cardSlide = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  return (
    <div className="absolute inset-0 pt-36 px-12 flex flex-col items-center">
      <div
        className="w-full text-center"
        style={{ transform: `scale(${titleScale})` }}
      >
        <span className="inline-block px-5 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-lg font-bold uppercase tracking-widest mb-4">
          ⚠️ Ricerca Ufficiale Google
        </span>
        <h1 className="text-6xl font-extrabold tracking-tight leading-[1.15]">
          Sai perché il
        </h1>
      </div>

      <div
        className="my-6 text-center"
        style={{ transform: `scale(${Math.max(0, statPop)})` }}
      >
        <span className="text-[140px] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-red-400 drop-shadow-[0_0_50px_rgba(239,68,68,0.4)]">
          53%
        </span>
        <p className="text-4xl font-extrabold text-white mt-[-20px]">
          dei clienti chiude il tuo sito
        </p>
        <p className="text-3xl font-bold text-cyan-400 mt-2">
          prima ancora di vederlo?
        </p>
      </div>

      {/* Mockup Smartphone with Loading Spinner */}
      <div
        className="w-[82%] max-w-[420px] aspect-[9/13] mt-4 rounded-[40px] bg-slate-900/90 border-4 border-slate-700 shadow-2xl p-6 flex flex-col justify-between relative overflow-hidden backdrop-blur-xl"
        style={{ transform: `translateY(${(1 - Math.max(0, cardSlide)) * 120}px)` }}
      >
        {/* Fake URL Bar */}
        <div className="h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center px-4 gap-2 text-xs text-gray-400">
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="font-mono">iltuonegozio.it</span>
        </div>

        {/* Center Spinner */}
        <div className="flex flex-col items-center justify-center gap-4 my-auto">
          <div className="w-20 h-20 border-4 border-slate-700 border-t-red-500 rounded-full animate-spin" />
          <span className="text-red-400 font-mono font-bold text-2xl tracking-wider">
            Caricamento in corso...
          </span>
          <span className="text-gray-400 text-sm">Tempo di attesa: 4.7 secondi</span>
        </div>

        <div className="bg-red-950/60 border border-red-500/40 rounded-2xl p-4 text-center">
          <span className="text-red-300 font-bold text-sm">
            ❌ 53% di rimbalzo immediato
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 2: The Root Problem (Lentezza Mobile)
// ==========================================
const SceneTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <div className="absolute inset-0 pt-40 px-12 flex flex-col items-center justify-center text-center">
      <span className="px-5 py-2 rounded-full bg-slate-800 text-gray-400 font-mono text-lg uppercase tracking-wider mb-6">
        La Vera Diagnosi
      </span>
      <h2 className="text-5xl font-bold text-gray-300 leading-tight">
        Il problema non è la grafica.
      </h2>
      <div
        className="my-8"
        style={{ transform: `scale(${pop})` }}
      >
        <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-300 drop-shadow-[0_0_40px_rgba(239,68,68,0.5)]">
          È LA LENTEZZA
        </span>
        <h3 className="text-6xl font-black text-white mt-2">
          DA SMARTPHONE.
        </h3>
      </div>

      <div className="w-full max-w-[500px] p-8 rounded-3xl bg-slate-900/80 border border-red-500/30 shadow-xl backdrop-blur-xl mt-4">
        <div className="text-8xl font-black text-red-500 font-mono">
          &gt; 3.0s
        </div>
        <p className="text-2xl font-bold text-white mt-3">
          Soglia critica Google
        </p>
        <p className="text-lg text-gray-400 mt-2">
          Se supera i 3 secondi, il cliente torna indietro e cerca su Google un tuo concorrente.
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 3: Comparison (WordPress vs Next.js)
// ==========================================
const SceneThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideLeft = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const slideRight = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, mass: 0.7 },
  });

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center">
      <div className="text-center mb-8">
        <span className="px-5 py-2 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-sm font-mono font-bold uppercase tracking-wider">
          SPEED BENCHMARK
        </span>
        <h2 className="text-5xl font-extrabold text-white mt-3 leading-tight">
          Il Confronto Reale
        </h2>
      </div>

      <div className="w-full flex flex-col gap-6 max-w-[540px]">
        {/* Card 1: Traditional WordPress */}
        <div
          className="p-8 rounded-3xl bg-red-950/20 border-2 border-red-500/40 shadow-xl backdrop-blur-xl relative overflow-hidden"
          style={{ transform: `translateX(${(1 - Math.max(0, slideLeft)) * -100}px)` }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-red-400">
              ❌ Sito Tradizionale (WordPress)
            </span>
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-mono font-bold">
              LENTO
            </span>
          </div>
          <div className="text-7xl font-black font-mono text-red-500">
            4.7s
          </div>
          <p className="text-base text-gray-300 mt-3">
            Plugin pesanti · Rotella che gira · Clienti persi
          </p>
        </div>

        {/* Card 2: southdv.studio Next.js */}
        <div
          className="p-8 rounded-3xl bg-cyan-950/30 border-2 border-cyan-400 shadow-[0_0_50px_rgba(0,240,255,0.2)] backdrop-blur-xl relative overflow-hidden"
          style={{ transform: `translateX(${(1 - Math.max(0, slideRight)) * 100}px)` }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-cyan-300">
              ⚡ Codice Puro (southdv.studio)
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
              ISTANTANEO
            </span>
          </div>
          <div className="text-7xl font-black font-mono text-cyan-400 drop-shadow-[0_0_30px_rgba(0,240,255,0.5)]">
            0.2s
          </div>
          <p className="text-base text-white mt-3">
            Next.js reattivo · 100% Core Web Vitals · Zero attese
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 4: The Google Solution
// ==========================================
const SceneFour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });
  const score = Math.min(99, Math.round(interpolate(frame, [0, 45], [20, 99], { extrapolateRight: "clamp" })));

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center text-center">
      <span className="px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono font-bold uppercase tracking-wider mb-4">
        Diagnosi Ufficiale Google 🧪
      </span>
      <h2 className="text-5xl font-black text-white leading-tight">
        Abbiamo creato uno strumento
      </h2>
      <h3 className="text-4xl font-extrabold text-cyan-400 mt-2">
        100% GRATUITO
      </h3>

      {/* Google Gauge Score Card */}
      <div
        className="w-full max-w-[500px] p-8 rounded-3xl bg-slate-900/90 border-2 border-emerald-500/40 shadow-2xl backdrop-blur-xl mt-8 flex flex-col items-center"
        style={{ transform: `scale(${pop})` }}
      >
        {/* Circular Gauge */}
        <div className="relative w-48 h-48 flex items-center justify-center my-2">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#1e293b"
              strokeWidth="16"
              fill="transparent"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#10b981"
              strokeWidth="16"
              strokeDasharray={502}
              strokeDashoffset={502 - (502 * score) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-6xl font-black font-mono text-emerald-400">
              {score}
            </span>
            <span className="text-xs text-gray-400 font-mono">/ 100</span>
          </div>
        </div>

        <p className="text-2xl font-bold text-white mt-4">
          Google PageSpeed Insights
        </p>
        <div className="flex flex-col gap-2 mt-4 text-sm text-left w-full px-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span> Prestazioni massime da smartphone
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span>✓</span> Misurazione ufficiale dei tempi di caricamento
          </div>
          <div className="flex items-center gap-2 text-cyan-400">
            <span>✓</span> Nessun costo o carta di credito richiesta
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 5: Call to Action (WhatsApp & Bio)
// ==========================================
const SceneFive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });
  const pulse = Math.sin((frame / fps) * 4) * 0.05 + 1;

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center text-center">
      <span className="px-5 py-2 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-sm font-mono font-bold uppercase tracking-wider mb-4">
        FAI IL TEST ADESSO
      </span>
      <h2 className="text-5xl font-black text-white leading-tight">
        Ricevi il Responso
      </h2>
      <h3 className="text-4xl font-extrabold text-emerald-400 mt-2">
        SU WHATSAPP IN 60s
      </h3>

      {/* Giant CTA Card */}
      <div
        className="w-full max-w-[520px] p-8 rounded-3xl bg-slate-900/90 border-2 border-cyan-400 shadow-[0_0_60px_rgba(0,240,255,0.25)] backdrop-blur-xl mt-8 flex flex-col items-center"
        style={{ transform: `scale(${pop})` }}
      >
        <span className="text-gray-400 text-lg mb-2">1. Clicca sul link in bio:</span>
        <div
          className="w-full py-5 px-6 rounded-2xl bg-cyan-400 text-slate-950 font-black text-2xl tracking-tight shadow-xl flex items-center justify-center gap-2"
          style={{ transform: `scale(${pulse})` }}
        >
          <span>⚡ southdvstudio.eu/audit-gratuito</span>
        </div>

        <div className="w-full mt-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-2xl font-bold text-slate-950 flex-shrink-0">
            💬
          </div>
          <div>
            <p className="text-base font-bold text-emerald-300">
              Report rapido su WhatsApp
            </p>
            <p className="text-xs text-gray-400">
              Ti inviamo il punteggio reale e i consigli per velocizzarlo.
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-6 font-mono">
          Salerno & tutta Italia · 0€ · Zero vincoli commerciali
        </p>
      </div>
    </div>
  );
};

// ==========================================
// CAPTIONS TICKER (Word-by-word highlight)
// ==========================================
const CaptionsTicker: React.FC<{ frame: number; fps: number }> = ({ frame }) => {
  let line1 = "";
  let line2 = "";

  if (frame < 171) {
    line1 = "Sai perché più della metà delle persone";
    line2 = "abbandona il tuo sito prima ancora di vederlo?";
  } else if (frame < 255) {
    line1 = "Il problema è la lentezza da cellulare:";
    line2 = "se supera 3 secondi, il cliente va da un concorrente.";
  } else if (frame < 441) {
    line1 = "I siti tradizionali impiegano oltre 4.7s.";
    line2 = "I nostri siti in Next.js aprono in soli 0.2 secondi!";
  } else if (frame < 621) {
    line1 = "Abbiamo creato uno strumento di diagnosi gratuito";
    line2 = "con i dati ufficiali di Google PageSpeed.";
  } else {
    line1 = "Vai su southdvstudio.eu/audit-gratuito o link in bio";
    line2 = "per ricevere la diagnosi su WhatsApp in 60 secondi!";
  }

  return (
    <div className="absolute bottom-10 left-10 right-10 z-50">
      <div className="p-6 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl backdrop-blur-xl text-center">
        <p className="text-2xl font-extrabold text-white tracking-wide">
          {line1}
        </p>
        <p className="text-2xl font-extrabold text-cyan-300 tracking-wide mt-1">
          {line2}
        </p>
      </div>
    </div>
  );
};
