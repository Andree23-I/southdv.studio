import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Anteprima Video Reel | southdv.studio',
  description: 'Anteprima e download del Reel promozionale per l’audit gratuito.',
  robots: { index: false, follow: false },
};

export default function AnteprimaVideoPage() {
  return (
    <main className="min-h-screen bg-[#07090e] text-white flex flex-col items-center justify-center p-4 py-12">
      <div className="max-w-md w-full flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase rounded-full mb-2">
            ⚡ Reel Inbound Creato (1080x1920)
          </span>
          <h1 className="text-2xl font-bold font-sans">Anteprima Video Social</h1>
          <p className="text-xs text-gray-400 mt-1">Pronto per essere pubblicato su Instagram Reels, TikTok e YouTube Shorts</p>
        </div>

        {/* Video Player Card */}
        <div className="w-full aspect-[9/16] max-w-[340px] rounded-2xl overflow-hidden border-2 border-cyan-500/40 shadow-[0_0_40px_rgba(0,240,255,0.15)] bg-black relative">
          <video
            src="/videos/reel-audit-gratuito.mp4"
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-[340px] flex flex-col gap-3 mt-6">
          <a
            href="/videos/reel-audit-gratuito.mp4"
            download="reel-audit-gratuito-southdv.mp4"
            className="w-full py-3.5 px-4 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-center rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Scarica File MP4 (1.1 MB)
          </a>

          <a
            href="/audit-gratuito"
            className="w-full py-2.5 text-center text-xs text-gray-400 hover:text-white transition-colors"
          >
            ← Torna alla Landing Page Audit
          </a>
        </div>
      </div>
    </main>
  );
}
