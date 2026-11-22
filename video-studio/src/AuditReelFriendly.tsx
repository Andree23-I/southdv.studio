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

export const AuditReelFriendly: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 32.2s at 30 fps = ~966 frames
  const totalFrames = 966;

  // Background subtle glow
  const glow = interpolate(Math.sin((frame / fps) * 2), [-1, 1], [0.2, 0.4]);

  return (
    <AbsoluteFill className="bg-[#0b0f19] text-white font-sans overflow-hidden select-none">
      {/* Audio Track: Warm, Friendly Voice */}
      <Audio src={staticFile("voce-elsa.mp3")} />

      {/* Elegant Ambient Background */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[180px] pointer-events-none"
        style={{ backgroundColor: `rgba(14, 165, 233, ${glow})` }}
      />
      <div
        className="absolute bottom-10 right-0 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: `rgba(99, 102, 241, ${glow * 0.7})` }}
      />

      {/* Clean Brand Header */}
      <div className="absolute top-16 left-10 right-10 flex items-center justify-between z-50">
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-900/90 border border-slate-800 shadow-lg backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span className="text-xl font-bold tracking-tight text-white">
            southdv.studio
          </span>
        </div>
        <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-semibold">
          Salerno & Italia
        </span>
      </div>

      {/* SCENE 1: 0s - 7.5s (Frames 0 - 225) -> Relatable Question */}
      <Sequence from={0} durationInFrames={225}>
        <SceneFriendlyOne />
      </Sequence>

      {/* SCENE 2: 7.5s - 14.5s (Frames 225 - 435) -> The Real Problem */}
      <Sequence from={225} durationInFrames={210}>
        <SceneFriendlyTwo />
      </Sequence>

      {/* SCENE 3: 14.5s - 22.5s (Frames 435 - 675) -> The Fast Solution */}
      <Sequence from={435} durationInFrames={240}>
        <SceneFriendlyThree />
      </Sequence>

      {/* SCENE 4: 22.5s - 32.2s (Frames 675 - 966) -> Friendly Free CTA */}
      <Sequence from={675} durationInFrames={291}>
        <SceneFriendlyFour />
      </Sequence>

      {/* Friendly Bottom Subtitle Bar */}
      <FriendlyCaptions frame={frame} />

      {/* Clean Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-900/60 z-50">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400"
          style={{ width: `${(frame / totalFrames) * 100}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 1: Relatable Question
// ==========================================
const SceneFriendlyOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });
  const phoneIn = spring({ frame: frame - 15, fps, config: { damping: 14, mass: 0.8 } });

  // Loading seconds timer (1s... 2s... 3s...)
  const secondsCount = Math.min(4.8, (frame / 30) * 1.5).toFixed(1);

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center">
      <div
        className="text-center"
        style={{ transform: `scale(${titleIn})` }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-slate-800 text-gray-300 text-base font-medium mb-3">
          Ti è mai capitato? 🤔
        </span>
        <h1 className="text-5xl font-black text-white leading-tight">
          Cerchi un ristorante o un negozio dal cellulare...
        </h1>
        <p className="text-3xl font-extrabold text-cyan-400 mt-2">
          e la pagina non si apre mai?
        </p>
      </div>

      {/* Phone Mockup with spinning wheel */}
      <div
        className="w-[84%] max-w-[420px] aspect-[9/13] mt-8 rounded-[44px] bg-slate-900 border-4 border-slate-700/80 shadow-2xl p-6 flex flex-col justify-between backdrop-blur-2xl"
        style={{ transform: `translateY(${(1 - Math.max(0, phoneIn)) * 100}px)` }}
      >
        <div className="h-10 rounded-full bg-slate-800 flex items-center px-4 gap-3 text-sm text-gray-400">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="font-mono text-xs">www.iltuoristorante.it</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 my-auto">
          <div className="w-20 h-20 border-4 border-slate-700 border-t-amber-400 rounded-full animate-spin" />
          <div className="text-center">
            <span className="text-4xl font-mono font-black text-amber-300">
              {secondsCount}s
            </span>
            <p className="text-gray-400 text-base mt-1">Caricamento in corso...</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
          <p className="text-amber-300 text-base font-semibold">
            ⏳ Il cliente sta ancora aspettando
          </p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 2: The Empathy Problem
// ==========================================
const SceneFriendlyTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center justify-center text-center">
      <span className="px-4 py-1.5 rounded-full bg-red-500/10 text-red-400 text-base font-semibold mb-4">
        Cosa succede davvero
      </span>

      <h2 className="text-5xl font-black text-white leading-tight">
        Se ci mette più di 3 secondi,
      </h2>
      <p className="text-4xl font-extrabold text-red-400 mt-2">
        la gente si stufa e va via.
      </p>

      <div
        className="w-full max-w-[480px] mt-10 p-8 rounded-3xl bg-slate-900/90 border border-red-500/30 shadow-2xl backdrop-blur-xl"
        style={{ transform: `scale(${pop})` }}
      >
        <div className="w-24 h-24 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-5xl mb-4">
          🚪
        </div>
        <p className="text-3xl font-extrabold text-white">
          Cliente perso
        </p>
        <p className="text-lg text-gray-400 mt-3 leading-relaxed">
          Torna su Google o su Instagram e sceglie il locale o il negozio di un concorrente.
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 3: The Friendly Solution (Istantaneo)
// ==========================================
const SceneFriendlyThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center text-center">
      <span className="px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-base font-semibold mb-4">
        La Nostra Filosofia
      </span>

      <h2 className="text-5xl font-black text-white leading-tight">
        Creiamo siti web moderni che si aprono
      </h2>
      <h3 className="text-6xl font-black text-cyan-400 mt-2">
        ALL'ISTANTE. ⚡
      </h3>

      <div
        className="w-full max-w-[480px] mt-8 p-8 rounded-3xl bg-slate-900/90 border-2 border-cyan-400 shadow-[0_0_50px_rgba(14,165,233,0.2)] backdrop-blur-xl"
        style={{ transform: `scale(${slide})` }}
      >
        <div className="text-7xl font-mono font-black text-cyan-300 mb-2">
          &lt; 1s
        </div>
        <p className="text-2xl font-bold text-white">
          Zero attese, zero rotelle
        </p>

        <div className="mt-6 flex flex-col gap-3 text-left">
          <div className="p-3.5 rounded-xl bg-slate-800/80 flex items-center gap-3">
            <span className="text-xl">📱</span>
            <span className="text-base text-gray-200 font-medium">Navigazione fulminea da smartphone</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-800/80 flex items-center gap-3">
            <span className="text-xl">🍕</span>
            <span className="text-base text-gray-200 font-medium">Menu e prodotti visibili in un attimo</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-800/80 flex items-center gap-3">
            <span className="text-xl">💬</span>
            <span className="text-base text-gray-200 font-medium">Pulsante WhatsApp per prenotare subito</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 4: Warm & Friendly Call to Action
// ==========================================
const SceneFriendlyFour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });
  const pulse = Math.sin((frame / fps) * 4) * 0.04 + 1;

  return (
    <div className="absolute inset-0 pt-36 px-10 flex flex-col items-center text-center">
      <span className="px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-base font-semibold mb-3">
        SERVIZIO GRATUITO
      </span>

      <h2 className="text-5xl font-black text-white leading-tight">
        Vuoi sapere come va il tuo sito?
      </h2>
      <h3 className="text-4xl font-extrabold text-cyan-400 mt-2">
        Te lo controlliamo noi, gratis.
      </h3>

      <div
        className="w-full max-w-[500px] mt-8 p-8 rounded-3xl bg-slate-900/90 border-2 border-cyan-400 shadow-2xl backdrop-blur-xl"
        style={{ transform: `scale(${pop})` }}
      >
        <span className="text-gray-400 text-base">Clicca sul link in bio:</span>
        <div
          className="w-full py-4 px-6 rounded-2xl bg-cyan-400 text-slate-950 font-black text-2xl tracking-tight shadow-lg mt-2"
          style={{ transform: `scale(${pulse})` }}
        >
          southdvstudio.eu/audit-gratuito
        </div>

        {/* Friendly WhatsApp Badge */}
        <div className="w-full mt-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-3xl font-bold text-slate-950 flex-shrink-0">
            💬
          </div>
          <div>
            <p className="text-lg font-bold text-emerald-300">
              Responso su WhatsApp
            </p>
            <p className="text-sm text-gray-400">
              Ti inviamo un breve messaggio con i consigli pratici, senza impegno.
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-6">
          Salerno & tutta Italia · southdv.studio
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SUBTITLES TICKER
// ==========================================
const FriendlyCaptions: React.FC<{ frame: number }> = ({ frame }) => {
  let line1 = "";
  let line2 = "";

  if (frame < 225) {
    line1 = "Ti è mai capitato di aprire un sito dal cellulare";
    line2 = "e aspettare all'infinito prima che si apra?";
  } else if (frame < 435) {
    line1 = "Se ci mette più di tre secondi,";
    line2 = "le persone si stufano e vanno da un'altra parte.";
  } else if (frame < 675) {
    line1 = "A southdv.studio creiamo siti web moderni";
    line2 = "che si aprono all'istante, in meno di un secondo!";
  } else {
    line1 = "Vai su southdvstudio.eu/audit-gratuito o link in bio";
    line2 = "per ricevere il controllo gratis su WhatsApp!";
  }

  return (
    <div className="absolute bottom-10 left-8 right-8 z-50">
      <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-xl backdrop-blur-xl text-center">
        <p className="text-2xl font-bold text-white tracking-wide">
          {line1}
        </p>
        <p className="text-2xl font-bold text-cyan-300 tracking-wide mt-1">
          {line2}
        </p>
      </div>
    </div>
  );
};
