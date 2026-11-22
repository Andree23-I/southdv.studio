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

export const AuditReelBold: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 29.62s at 30 fps = 888 frames
  const totalFrames = 888;

  // Background subtle pulse
  const glow = interpolate(Math.sin((frame / fps) * 2), [-1, 1], [0.25, 0.45]);

  return (
    <AbsoluteFill className="bg-[#080c14] text-white font-sans overflow-hidden select-none">
      {/* Audio: Perfect Natural Italian Voice (No tongue-twisters, no bio mention) */}
      <Audio src={staticFile("voce-perfetta-diego.mp3")} />

      {/* Atmospheric ambient lighting */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full blur-[200px] pointer-events-none"
        style={{ backgroundColor: `rgba(0, 240, 255, ${glow})` }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-[700px] h-[700px] rounded-full blur-[180px] pointer-events-none"
        style={{ backgroundColor: `rgba(37, 99, 235, ${glow * 0.8})` }}
      />

      {/* Top Header: Massive & Prominent */}
      <div className="absolute top-20 left-14 right-14 flex items-center justify-between z-50">
        <div className="flex items-center gap-4 px-8 py-4 rounded-3xl bg-slate-900/90 border-2 border-slate-700/80 shadow-2xl backdrop-blur-md">
          <span className="w-4 h-4 rounded-full bg-cyan-400" />
          <span className="text-3xl font-black tracking-tight text-white">
            southdv.studio
          </span>
        </div>
        <span className="px-6 py-3 rounded-2xl bg-cyan-500/10 border-2 border-cyan-500/30 text-cyan-300 text-2xl font-bold">
          ⚡ TEST VELOCITÀ
        </span>
      </div>

      {/* SCENE 1: 0s - 7.5s (Frames 0 - 225) -> Relatable Mobile Struggle */}
      <Sequence from={0} durationInFrames={225}>
        <SceneBoldOne />
      </Sequence>

      {/* SCENE 2: 7.5s - 13.5s (Frames 225 - 405) -> The 3 Seconds Consequence */}
      <Sequence from={225} durationInFrames={180}>
        <SceneBoldTwo />
      </Sequence>

      {/* SCENE 3: 13.5s - 20.5s (Frames 405 - 615) -> Modern Instant Sites */}
      <Sequence from={405} durationInFrames={210}>
        <SceneBoldThree />
      </Sequence>

      {/* SCENE 4: 20.5s - 29.6s (Frames 615 - 888) -> Direct Free WhatsApp & Web CTA */}
      <Sequence from={615} durationInFrames={273}>
        <SceneBoldFour />
      </Sequence>

      {/* Massive Bottom Subtitle Bar */}
      <BoldCaptions frame={frame} />

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-slate-900 z-50">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400"
          style={{ width: `${(frame / totalFrames) * 100}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 1: Relatable Question (Huge Components)
// ==========================================
const SceneBoldOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });
  const phoneIn = spring({ frame: frame - 12, fps, config: { damping: 14, mass: 0.8 } });

  const secondsCount = Math.min(4.8, (frame / 30) * 1.4).toFixed(1);

  return (
    <div className="absolute inset-0 pt-44 px-12 flex flex-col items-center">
      <div
        className="w-full text-center"
        style={{ transform: `scale(${titleIn})` }}
      >
        <span className="inline-block px-7 py-2.5 rounded-full bg-amber-500/10 border-2 border-amber-500/30 text-amber-400 text-2xl font-bold mb-4">
          Ti è mai successo? 📱
        </span>
        <h1 className="text-7xl font-black text-white leading-[1.15]">
          Apri un sito dal cellulare...
        </h1>
        <p className="text-5xl font-extrabold text-cyan-400 mt-3">
          e non si carica mai?
        </p>
      </div>

      {/* Giant Smartphone Mockup */}
      <div
        className="w-[780px] h-[780px] mt-10 rounded-[60px] bg-slate-900/95 border-4 border-slate-700 shadow-2xl p-10 flex flex-col justify-between backdrop-blur-2xl"
        style={{ transform: `translateY(${(1 - Math.max(0, phoneIn)) * 120}px)` }}
      >
        {/* URL Bar */}
        <div className="h-16 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center px-6 gap-4 text-2xl text-gray-400">
          <span className="w-4 h-4 rounded-full bg-amber-400" />
          <span className="font-mono text-xl">www.iltuonegozio.it</span>
        </div>

        {/* Huge Loading Spinner */}
        <div className="flex flex-col items-center justify-center gap-6 my-auto">
          <div className="w-32 h-32 border-8 border-slate-800 border-t-amber-400 rounded-full animate-spin" />
          <div className="text-center">
            <span className="text-7xl font-mono font-black text-amber-300">
              {secondsCount}s
            </span>
            <p className="text-2xl font-semibold text-gray-300 mt-2">
              Attesa infinita del cliente...
            </p>
          </div>
        </div>

        {/* Bottom Alert */}
        <div className="p-6 rounded-2xl bg-amber-500/15 border-2 border-amber-500/40 text-center">
          <p className="text-2xl font-black text-amber-300">
            ⏳ Il cliente abbandona la pagina
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 2: The Consequence (Huge Numbers)
// ==========================================
const SceneBoldTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <div className="absolute inset-0 pt-48 px-12 flex flex-col items-center justify-center text-center">
      <span className="px-8 py-3 rounded-full bg-red-500/15 border-2 border-red-500/40 text-red-400 text-2xl font-bold uppercase tracking-wider mb-6">
        La Dura Realtà
      </span>

      <h2 className="text-7xl font-black text-white leading-tight">
        Se ci mette più di 3 secondi,
      </h2>
      <p className="text-6xl font-black text-red-400 mt-4">
        LE PERSONE SI STUFANO.
      </p>

      {/* Massive Stat Card */}
      <div
        className="w-[820px] mt-12 p-12 rounded-[50px] bg-slate-900/95 border-4 border-red-500/40 shadow-2xl backdrop-blur-2xl"
        style={{ transform: `scale(${pop})` }}
      >
        <div className="text-[130px] font-black text-red-500 font-mono leading-none">
          &gt; 3s
        </div>
        <p className="text-4xl font-extrabold text-white mt-4">
          Cliente perso per sempre
        </p>
        <p className="text-3xl text-gray-300 mt-4 leading-snug">
          Torna su Google o su Instagram e sceglie subito un tuo concorrente.
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 3: The Solution (Instant Websites)
// ==========================================
const SceneBoldThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <div className="absolute inset-0 pt-44 px-12 flex flex-col items-center text-center">
      <span className="px-8 py-3 rounded-full bg-cyan-500/15 border-2 border-cyan-500/40 text-cyan-300 text-2xl font-bold mb-4">
        C'È UN'ALTRA STRADA ⚡
      </span>

      <h2 className="text-7xl font-black text-white leading-tight">
        Creiamo siti web che si aprono
      </h2>
      <h3 className="text-7xl font-black text-cyan-400 mt-3 drop-shadow-[0_0_40px_rgba(0,240,255,0.4)]">
        ALL'ISTANTE!
      </h3>

      {/* Giant Comparison Box */}
      <div
        className="w-[820px] mt-10 p-10 rounded-[50px] bg-slate-900/95 border-4 border-cyan-400 shadow-[0_0_60px_rgba(0,240,255,0.25)] backdrop-blur-2xl"
        style={{ transform: `scale(${slide})` }}
      >
        <div className="text-[120px] font-mono font-black text-cyan-300 leading-none">
          &lt; 1s
        </div>
        <p className="text-3xl font-extrabold text-white mt-2">
          Meno di un secondo per caricarsi
        </p>

        <div className="mt-8 flex flex-col gap-5 text-left">
          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-5">
            <span className="text-4xl">🚀</span>
            <span className="text-2xl text-white font-bold">Niente rotelle di caricamento</span>
          </div>
          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-5">
            <span className="text-4xl">🍕</span>
            <span className="text-2xl text-white font-bold">Menu, foto e prodotti visibili subito</span>
          </div>
          <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-5">
            <span className="text-4xl">💬</span>
            <span className="text-2xl text-white font-bold">Tasto WhatsApp per prenotare in 1 click</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 4: Direct WhatsApp & Web CTA (NO BIO MENTION)
// ==========================================
const SceneBoldFour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });
  const pulse = Math.sin((frame / fps) * 4) * 0.04 + 1;

  return (
    <div className="absolute inset-0 pt-44 px-12 flex flex-col items-center text-center">
      <span className="px-8 py-3 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 text-emerald-400 text-2xl font-bold mb-4">
        TEST GRATUITO 0€
      </span>

      <h2 className="text-7xl font-black text-white leading-tight">
        Il tuo sito attuale è lento?
      </h2>
      <h3 className="text-5xl font-extrabold text-cyan-400 mt-3">
        Te lo controlliamo noi gratis!
      </h3>

      {/* Giant CTA Card */}
      <div
        className="w-[840px] mt-10 p-10 rounded-[50px] bg-slate-900/95 border-4 border-cyan-400 shadow-[0_0_80px_rgba(0,240,255,0.3)] backdrop-blur-2xl flex flex-col items-center"
        style={{ transform: `scale(${pop})` }}
      >
        <span className="text-2xl text-gray-300 font-semibold mb-3">
          Opzione 1 · Visita il nostro sito:
        </span>
        
        {/* Massive Website Button */}
        <div
          className="w-full py-6 px-8 rounded-3xl bg-cyan-400 text-slate-950 font-black text-4xl tracking-tight shadow-2xl flex items-center justify-center gap-3"
          style={{ transform: `scale(${pulse})` }}
        >
          <span>southdvstudio.eu</span>
        </div>

        <span className="text-2xl text-gray-300 font-semibold mt-8 mb-3">
          Opzione 2 · Scrivici direttamente:
        </span>

        {/* Massive WhatsApp Card */}
        <div className="w-full p-6 rounded-3xl bg-emerald-950/60 border-2 border-emerald-500/50 flex items-center gap-6 text-left">
          <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center text-5xl font-bold text-slate-950 flex-shrink-0">
            💬
          </div>
          <div>
            <p className="text-3xl font-black text-emerald-300">
              Scrivici su WhatsApp
            </p>
            <p className="text-2xl text-gray-300 mt-1">
              Inviaci il tuo link, responso gratuito in 60s
            </p>
          </div>
        </div>

        <p className="text-xl text-gray-400 mt-8 font-medium">
          Salerno e tutta Italia · Nessun costo o impegno
        </p>
      </div>
    </div>
  );
};

// ==========================================
// MASSIVE SUBTITLES BAR
// ==========================================
const BoldCaptions: React.FC<{ frame: number }> = ({ frame }) => {
  let line1 = "";
  let line2 = "";

  if (frame < 225) {
    line1 = "Ti è mai capitato di aprire un sito dal cellulare";
    line2 = "e aspettare all'infinito prima che si apra?";
  } else if (frame < 405) {
    line1 = "Se ci mette più di 3 secondi,";
    line2 = "le persone si stufano e cercano un concorrente.";
  } else if (frame < 615) {
    line1 = "Noi creiamo siti web moderni";
    line2 = "che si aprono all'istante, in meno di un secondo!";
  } else {
    line1 = "Vai su southdvstudio.eu";
    line2 = "oppure scrivici direttamente su WhatsApp!";
  }

  return (
    <div className="absolute bottom-12 left-10 right-10 z-50">
      <div className="py-7 px-8 rounded-3xl bg-slate-950/95 border-2 border-slate-700 shadow-2xl backdrop-blur-2xl text-center">
        <p className="text-3xl font-black text-white tracking-wide">
          {line1}
        </p>
        <p className="text-3xl font-black text-cyan-300 tracking-wide mt-2">
          {line2}
        </p>
      </div>
    </div>
  );
};
