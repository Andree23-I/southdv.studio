import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const AuditReelHeyGen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Total duration: 29.7s = 743 frames at 25fps (or 891 at 30fps)
  // Cut point for HeyGen video: 21.8s = frame 545 at 25fps (or frame 654 at 30fps)
  const cutFrame = Math.floor(21.8 * fps);
  const totalFrames = Math.floor(29.7 * fps);

  // Background glow animation for outro
  const pulse = interpolate(Math.sin((frame / fps) * 3), [-1, 1], [0.3, 0.6]);

  return (
    <AbsoluteFill className="bg-[#050811] text-white font-sans overflow-hidden select-none">
      {/* Master Audio Track (HeyGen Voice + New Ending without WhatsApp) */}
      <Audio src={staticFile("audio-master-final.mp3")} />

      {/* ========================================================= */}
      {/* PART 1: HEYGEN REAL PERSON ACTOR (0s - 21.8s)            */}
      {/* ========================================================= */}
      <Sequence from={0} durationInFrames={cutFrame}>
        <div className="relative w-full h-full">
          {/* Real Human Presenter Video (HeyGen) */}
          <OffthreadVideo
            src={staticFile("heygen-video.mp4")}
            className="w-full h-full object-cover"
          />

          {/* Top Studio Header */}
          <div className="absolute top-16 left-8 right-8 flex items-center justify-between z-30">
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-slate-950/80 border border-cyan-500/40 backdrop-blur-md shadow-2xl">
              <span className="w-3.5 h-3.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-2xl font-black tracking-tight text-white">
                southdv.studio
              </span>
            </div>
            <div className="px-5 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-lg font-bold backdrop-blur-md">
              ⚡ AUDIT SITI WEB
            </div>
          </div>

          {/* Dynamic Bold Subtitles Overlay (Large & Mobile Friendly) */}
          <DynamicSubtitles frame={frame} fps={fps} />

          {/* Sleek Branded Footer Bar: 100% Covers & Eliminates HeyGen Watermark */}
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/0 backdrop-blur-md z-40 flex items-end justify-between px-8 pb-5 border-t border-cyan-500/20">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 text-xl font-bold">🌐</span>
              <span className="text-white text-lg font-semibold tracking-wide">
                southdvstudio.eu
              </span>
            </div>
            {/* Exactly over the bottom-right corner where watermark sits */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-cyan-500/50 shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-cyan-300 text-sm font-black uppercase tracking-wider">
                southdv.studio
              </span>
            </div>
          </div>
        </div>
      </Sequence>

      {/* ========================================================= */}
      {/* PART 2: HIGH-IMPACT OUTRO FINALE (21.8s - 29.7s)          */}
      {/* ========================================================= */}
      <Sequence from={cutFrame} durationInFrames={totalFrames - cutFrame}>
        <OutroFinale
          relativeFrame={frame - cutFrame}
          fps={fps}
          pulse={pulse}
        />
      </Sequence>

      {/* Global Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-slate-900 z-50">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400"
          style={{ width: `${Math.min(100, (frame / totalFrames) * 100)}%` }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// DYNAMIC SUBTITLES COMPONENT (GIANT & CLEAR)
// ==========================================
const DynamicSubtitles: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const time = frame / fps;

  // Timings mapped directly to speech segments
  let currentCaption = {
    tag: "HOOK",
    line1: "IL TUO SITO",
    line2: "È LENTO DA CELLULARE?",
    highlight: "text-amber-400",
  };

  if (time >= 6.5 && time < 11.5) {
    currentCaption = {
      tag: "PERDITA CLIENTI",
      line1: "OLTRE 3 SECONDI?",
      line2: "I CLIENTI SE NE VANNO!",
      highlight: "text-red-400",
    };
  } else if (time >= 11.5 && time < 16.5) {
    currentCaption = {
      tag: "SOLUZIONE ULTRA VELOCE",
      line1: "SITI WEB MODERNI",
      line2: "IN MENO DI 1 SECONDO ⚡",
      highlight: "text-cyan-400",
    };
  } else if (time >= 16.5 && time < 21.8) {
    currentCaption = {
      tag: "DIAGNOSI GRATUITA",
      line1: "VUOI CONTROLLARLO?",
      line2: "TEST GRATUITO IN 1 MINUTO",
      highlight: "text-emerald-400",
    };
  }

  return (
    <div className="absolute bottom-32 left-6 right-6 z-30 flex flex-col items-center text-center">
      <div className="px-5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-black tracking-widest uppercase text-slate-300 mb-3 shadow-lg">
        {currentCaption.tag}
      </div>
      <div className="bg-slate-950/85 backdrop-blur-md px-8 py-5 rounded-3xl border-2 border-slate-700/80 shadow-2xl w-full max-w-xl">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
          {currentCaption.line1}
        </h2>
        <h3
          className={`text-4xl sm:text-5xl font-black tracking-tight mt-1 ${currentCaption.highlight}`}
        >
          {currentCaption.line2}
        </h3>
      </div>
    </div>
  );
};

// ==========================================
// OUTRO FINALE COMPONENT (NO WHATSAPP, EMAIL + SITO)
// ==========================================
const OutroFinale: React.FC<{
  relativeFrame: number;
  fps: number;
  pulse: number;
}> = ({ relativeFrame, fps, pulse }) => {
  const scale = spring({
    frame: relativeFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill className="bg-gradient-to-b from-[#060913] via-[#091122] to-[#04060d] flex flex-col items-center justify-center px-8 text-center">
      {/* Background Neon Glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none"
        style={{ backgroundColor: `rgba(0, 240, 255, ${pulse})` }}
      />

      <div
        className="relative z-10 w-full max-w-lg flex flex-col items-center"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Brand Pill */}
        <div className="px-6 py-2.5 rounded-2xl bg-cyan-500/10 border-2 border-cyan-400/50 text-cyan-300 text-xl font-black mb-8 shadow-lg">
          ⚡ SOUTHDV.STUDIO
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-tight">
          TESTA IL TUO SITO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">
            GRATIS ADESSO
          </span>
        </h1>

        <p className="text-slate-300 text-2xl mt-4 max-w-md font-medium leading-relaxed">
          Nessun costo e nessun vincolo. Ricevi la diagnosi completa di velocità.
        </p>

        {/* Action Card 1: Website with "Richiedi Bozza" */}
        <div className="w-full mt-10 p-6 rounded-3xl bg-slate-900/90 border-2 border-cyan-400 shadow-2xl flex flex-col items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌐</span>
            <span className="text-3xl font-black text-white tracking-tight">
              southdvstudio.eu
            </span>
          </div>
          <div className="mt-3 px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold text-xl shadow-lg">
            👉 Clicca su &ldquo;Richiedi Bozza&rdquo;
          </div>
        </div>

        {/* Action Card 2: Official Email */}
        <div className="w-full mt-5 p-5 rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-xl flex items-center justify-center gap-4">
          <span className="text-3xl">✉️</span>
          <div className="text-left">
            <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">
              Oppure scrivici via email:
            </div>
            <div className="text-2xl font-black text-cyan-300 tracking-tight">
              management@southdvstudio.eu
            </div>
          </div>
        </div>

        {/* Footer guarantee */}
        <div className="mt-8 flex items-center gap-3 text-slate-400 text-lg font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Risposta rapida garantita</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
