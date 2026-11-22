import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const AuditReelWithAvatar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = 888; // 29.62s

  // Background ambient glow
  const glow = interpolate(Math.sin((frame / fps) * 2), [-1, 1], [0.25, 0.45]);

  return (
    <AbsoluteFill className="bg-[#070a12] text-white font-sans overflow-hidden select-none">
      {/* Audio Track with natural Italian voice */}
      <Audio src={staticFile("voce-perfetta-diego.mp3")} />

      {/* Ambient Lighting */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full blur-[200px] pointer-events-none"
        style={{ backgroundColor: `rgba(0, 240, 255, ${glow})` }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-[700px] h-[700px] rounded-full blur-[180px] pointer-events-none"
        style={{ backgroundColor: `rgba(37, 99, 235, ${glow * 0.8})` }}
      />

      {/* Top Header */}
      <div className="absolute top-20 left-14 right-14 flex items-center justify-between z-50">
        <div className="flex items-center gap-4 px-8 py-4 rounded-3xl bg-slate-900/90 border-2 border-slate-700/80 shadow-2xl backdrop-blur-md">
          <span className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-3xl font-black tracking-tight text-white">
            southdv.studio
          </span>
        </div>
        <span className="px-6 py-3 rounded-2xl bg-cyan-500/10 border-2 border-cyan-500/30 text-cyan-300 text-2xl font-bold">
          ⚡ WEB SPEED LAB
        </span>
      </div>

      {/* SCENE 1: 0s - 7.5s (Frames 0 - 225) */}
      <Sequence from={0} durationInFrames={225}>
        <SceneAvatarOne />
      </Sequence>

      {/* SCENE 2: 7.5s - 13.5s (Frames 225 - 405) */}
      <Sequence from={225} durationInFrames={180}>
        <SceneAvatarTwo />
      </Sequence>

      {/* SCENE 3: 13.5s - 20.5s (Frames 405 - 615) */}
      <Sequence from={405} durationInFrames={210}>
        <SceneAvatarThree />
      </Sequence>

      {/* SCENE 4: 20.5s - 29.6s (Frames 615 - 888) */}
      <Sequence from={615} durationInFrames={273}>
        <SceneAvatarFour />
      </Sequence>

      {/* Dynamic Animated Avatar Presenter (Speaking & Reacting) */}
      <AvatarPresenter frame={frame} fps={fps} />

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
// AVATAR PRESENTER COMPONENT
// ==========================================
const AvatarPresenter: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Voice amplitude simulation (speaking effect)
  const isSpeaking = frame > 10 && frame < 860;
  const mouthOpen = isSpeaking ? (Math.sin((frame / fps) * 18) + 1) * 0.5 : 0;
  const headBob = Math.sin((frame / fps) * 4) * 6;
  const soundWaveScale = 1 + mouthOpen * 0.15;

  // Position transition:
  // Frames 0-140: Large hero avatar in the center explaining the hook!
  // Frames 140-180: Transitions smoothly to the floating corner presenter bubble
  // Frames 620-888: Expands slightly for the final direct call to action
  let avatarX = 0;
  let avatarY = 0;
  let avatarScale = 1;
  let isFloatingBubble = false;

  if (frame < 140) {
    // Center Hero Presenter
    avatarScale = 1.35;
    avatarX = 0;
    avatarY = 560;
  } else if (frame < 180) {
    // Smooth transition
    const progress = interpolate(frame, [140, 180], [0, 1], {
      extrapolateRight: "clamp",
    });
    avatarScale = interpolate(progress, [0, 1], [1.35, 0.85]);
    avatarX = interpolate(progress, [0, 1], [0, 260]);
    avatarY = interpolate(progress, [0, 1], [560, 1360]);
    isFloatingBubble = progress > 0.5;
  } else {
    // Floating Corner Presenter Bubble
    avatarScale = 0.85;
    avatarX = 260;
    avatarY = 1360;
    isFloatingBubble = true;
  }

  // Current reaction emoji
  let reactionEmoji = "👋";
  if (frame < 225) reactionEmoji = "🤔";
  else if (frame < 405) reactionEmoji = "🤦‍♂️";
  else if (frame < 615) reactionEmoji = "⚡";
  else reactionEmoji = "💬";

  return (
    <div
      className="absolute left-1/2 top-0 -translate-x-1/2 z-40 pointer-events-none flex flex-col items-center"
      style={{
        transform: `translate(${avatarX}px, ${avatarY + headBob}px) scale(${avatarScale})`,
      }}
    >
      {/* Soundwave Glowing Rings around the Avatar */}
      <div
        className="absolute inset-0 -m-6 rounded-full border-4 border-cyan-400/40 blur-md pointer-events-none"
        style={{ transform: `scale(${soundWaveScale * 1.15})` }}
      />
      <div
        className="absolute inset-0 -m-3 rounded-full border-2 border-cyan-400/80 pointer-events-none"
        style={{ transform: `scale(${soundWaveScale})` }}
      />

      {/* Avatar Circle Frame */}
      <div className="relative w-56 h-56 rounded-full border-4 border-cyan-400 shadow-[0_0_50px_rgba(0,240,255,0.4)] overflow-hidden bg-slate-900 flex items-center justify-center">
        <Img
          src={staticFile("avatar.jpg")}
          className="w-full h-full object-cover"
          alt="Avatar Presentatore"
        />

        {/* Talking Mouth Indicator Overlay */}
        {isSpeaking && (
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 bg-slate-950/70 rounded-full border border-cyan-400/60 transition-all"
            style={{ height: `${8 + mouthOpen * 14}px` }}
          />
        )}
      </div>

      {/* Reaction Bubble */}
      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-xl flex items-center justify-center text-3xl">
        {reactionEmoji}
      </div>

      {/* Presenter Name Badge */}
      <div className="mt-3 px-5 py-1.5 rounded-full bg-slate-900/95 border-2 border-slate-700 shadow-xl flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-xl font-bold text-white whitespace-nowrap">
          Andrea · southdv
        </span>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 1: Mobile Struggle
// ==========================================
const SceneAvatarOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <div className="absolute inset-0 pt-48 px-12 flex flex-col items-center">
      <div
        className="w-full text-center"
        style={{ transform: `scale(${titleIn})` }}
      >
        <span className="inline-block px-8 py-3 rounded-full bg-amber-500/15 border-2 border-amber-500/40 text-amber-300 text-2xl font-bold mb-4">
          Ti è mai successo? 📱
        </span>
        <h1 className="text-7xl font-black text-white leading-[1.15]">
          Apri un sito dal cellulare...
        </h1>
        <p className="text-5xl font-extrabold text-cyan-400 mt-3">
          e non si carica mai?
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 2: The Consequence
// ==========================================
const SceneAvatarTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, mass: 0.5 } });

  return (
    <div className="absolute inset-0 pt-44 px-12 flex flex-col items-center text-center">
      <span className="px-8 py-3 rounded-full bg-red-500/15 border-2 border-red-500/40 text-red-400 text-2xl font-bold uppercase tracking-wider mb-6">
        Cosa succede davvero
      </span>

      <h2 className="text-7xl font-black text-white leading-tight">
        Se ci mette più di 3 secondi,
      </h2>
      <p className="text-6xl font-black text-red-400 mt-4">
        LE PERSONE VANNO VIA.
      </p>

      {/* Massive Stat Card */}
      <div
        className="w-[840px] mt-10 p-10 rounded-[50px] bg-slate-900/95 border-4 border-red-500/40 shadow-2xl backdrop-blur-2xl"
        style={{ transform: `scale(${pop})` }}
      >
        <div className="text-[120px] font-black text-red-500 font-mono leading-none">
          &gt; 3s
        </div>
        <p className="text-4xl font-extrabold text-white mt-4">
          Cliente perso per sempre
        </p>
        <p className="text-3xl text-gray-300 mt-4 leading-snug">
          Torna indietro e cerca subito un tuo concorrente su Google.
        </p>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 3: Instant Websites
// ==========================================
const SceneAvatarThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });

  return (
    <div className="absolute inset-0 pt-44 px-12 flex flex-col items-center text-center">
      <span className="px-8 py-3 rounded-full bg-cyan-500/15 border-2 border-cyan-500/40 text-cyan-300 text-2xl font-bold mb-4">
        LA NOSTRA SOLUZIONE ⚡
      </span>

      <h2 className="text-7xl font-black text-white leading-tight">
        Creiamo siti web che aprono
      </h2>
      <h3 className="text-7xl font-black text-cyan-400 mt-3 drop-shadow-[0_0_40px_rgba(0,240,255,0.4)]">
        ALL'ISTANTE!
      </h3>

      {/* Giant Box */}
      <div
        className="w-[840px] mt-8 p-8 rounded-[50px] bg-slate-900/95 border-4 border-cyan-400 shadow-[0_0_60px_rgba(0,240,255,0.25)] backdrop-blur-2xl"
        style={{ transform: `scale(${slide})` }}
      >
        <div className="text-[110px] font-mono font-black text-cyan-300 leading-none">
          &lt; 1s
        </div>
        <p className="text-3xl font-extrabold text-white mt-2">
          Meno di un secondo per caricarsi
        </p>

        <div className="mt-6 flex flex-col gap-4 text-left">
          <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-4">
            <span className="text-4xl">🚀</span>
            <span className="text-2xl text-white font-bold">Zero rotelle di attesa</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-4">
            <span className="text-4xl">🍕</span>
            <span className="text-2xl text-white font-bold">Menu e foto visibili all'istante</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-4">
            <span className="text-4xl">💬</span>
            <span className="text-2xl text-white font-bold">Tasto WhatsApp per chiamare o prenotare</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SCENE 4: Direct WhatsApp & Web CTA
// ==========================================
const SceneAvatarFour: React.FC = () => {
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
        className="w-[840px] mt-8 p-8 rounded-[50px] bg-slate-900/95 border-4 border-cyan-400 shadow-[0_0_80px_rgba(0,240,255,0.3)] backdrop-blur-2xl flex flex-col items-center"
        style={{ transform: `scale(${pop})` }}
      >
        <span className="text-2xl text-gray-300 font-semibold mb-2">
          Visita il nostro sito:
        </span>
        
        <div
          className="w-full py-5 px-8 rounded-3xl bg-cyan-400 text-slate-950 font-black text-4xl tracking-tight shadow-2xl flex items-center justify-center gap-3"
          style={{ transform: `scale(${pulse})` }}
        >
          <span>southdvstudio.eu</span>
        </div>

        <span className="text-2xl text-gray-300 font-semibold mt-6 mb-2">
          Oppure scrivici direttamente:
        </span>

        {/* Massive WhatsApp Card */}
        <div className="w-full p-5 rounded-3xl bg-emerald-950/60 border-2 border-emerald-500/50 flex items-center gap-5 text-left">
          <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-4xl font-bold text-slate-950 flex-shrink-0">
            💬
          </div>
          <div>
            <p className="text-3xl font-black text-emerald-300">
              Scrivici su WhatsApp
            </p>
            <p className="text-2xl text-gray-300 mt-1">
              Inviaci il link, responso gratuito in 60s
            </p>
          </div>
        </div>

        <p className="text-xl text-gray-400 mt-6 font-medium">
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
