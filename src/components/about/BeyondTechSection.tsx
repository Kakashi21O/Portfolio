"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { publicPath } from "@/lib/utils";
import type { ValoPlayerData, ChessPlayerData } from "@/lib/beyondtechsection";

function ValorantLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M23.792 2.152a.252.252 0 0 0-.098.083c-3.384 4.23-6.769 8.46-10.15 12.69-.107.093-.025.288.119.265 2.439.003 4.877 0 7.316.001a.66.66 0 0 0 .552-.25c.774-.967 1.55-1.934 2.324-2.903a.72.72 0 0 0 .144-.49c-.002-3.077 0-6.153-.003-9.23.016-.11-.1-.206-.204-.167zM.077 2.166c-.077.038-.074.132-.076.205.002 3.074.001 6.15.001 9.225a.679.679 0 0 0 .158.463l7.64 9.55c.12.152.308.25.505.247 2.455 0 4.91.003 7.365 0 .142.02.222-.174.116-.265C10.661 15.176 5.526 8.766.4 2.35c-.08-.094-.174-.272-.322-.184z" />
    </svg>
  );
}

function ChessDotComLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0a3.85 3.85 0 0 0-3.875 3.846A3.84 3.84 0 0 0 9.73 6.969l-2.79 1.85c0 .622.144 1.114.434 1.649H9.83c-.014.245-.014.549-.014.925 0 .025.003.048.006.071-.064 1.353-.507 3.472-3.62 5.842-.816.625-1.423 1.495-1.806 2.533a.33.33 0 0 0-.045.084 8.124 8.124 0 0 0-.39 2.516c0 .1.216 1.561 8.038 1.561s8.038-1.46 8.038-1.561c0-2.227-.824-4.048-2.24-5.133-4.034-3.08-3.586-5.74-3.644-6.838h2.458c.29-.535.434-1.027.434-1.649l-2.79-1.836a3.86 3.86 0 0 0 1.604-3.123A3.873 3.873 0 0 0 13.445.275c-.004-.002-.01.004-.015.004A3.76 3.76 0 0 0 12 0Z"/>
    </svg>
  );
}

export function BeyondTechSection({ data, chessData }: { data: ValoPlayerData; chessData: ChessPlayerData }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const totalCards = 2;
  const cardRef = useRef<HTMLDivElement>(null);
  const chessCardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const chessMouseX = useMotionValue(0);
  const chessMouseY = useMotionValue(0);

  const spring = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, spring);
  const smoothY = useSpring(mouseY, spring);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const neonX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const neonY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);

  const chessSmoothX = useSpring(chessMouseX, spring);
  const chessSmoothY = useSpring(chessMouseY, spring);
  const chessRotateY = useTransform(chessSmoothX, [-0.5, 0.5], [-8, 8]);
  const chessRotateX = useTransform(chessSmoothY, [-0.5, 0.5], [8, -8]);
  const kakashiX = useTransform(chessSmoothX, [-0.5, 0.5], [16, -16]);
  const kakashiY = useTransform(chessSmoothY, [-0.5, 0.5], [-12, 12]);

  return (
    <section
      id="beyond-tech"
      className="relative w-full py-32 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto flex flex-col justify-center items-center overflow-visible select-none"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-20 -right-20 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 -left-20 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-accent/5 rounded-full blur-[110px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="w-full text-center md:text-left mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-6 justify-center md:justify-start"
        >
          <div className="h-[1px] w-12 bg-primary/50" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-[0.2em]">
            Beyond Tech
          </h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground max-w-3xl leading-tight"
        >
          Life outside the terminal.
        </motion.p>
      </div>

      {/* Single-Card Carousel (Valorant -> Chess) */}
      <div className="relative w-full flex flex-col items-center">
        <div className="relative w-full flex items-center justify-center">
          {/* Left Empty Click Zone */}
          <div className="hidden sm:flex flex-1 h-[460px] md:h-[480px] items-center justify-end pr-8 md:pr-12">
            {activeIdx > 0 && (
              <button
                type="button"
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous card"
                className="w-full h-full flex items-center justify-end cursor-pointer group"
              >
                <span className="w-14 h-14 rounded-full border border-white/5 bg-slate-950/25 backdrop-blur-md flex items-center justify-center text-xl text-white/40 group-hover:text-white/90 group-hover:border-white/20 group-hover:bg-slate-950/45 group-hover:scale-105 transition-all">
                  ←
                </span>
              </button>
            )}
          </div>

          <div className="w-full max-w-2xl shrink-0">
            <AnimatePresence mode="wait">
            {activeIdx === 0 ? (
              <motion.div
                key="valorant"
                initial={{ opacity: 0, x: 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -60, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex justify-center"
              >
          <div
            ref={cardRef}
            onMouseMove={(e) => {
              if (!cardRef.current) return;
              const r = cardRef.current.getBoundingClientRect();
              mouseX.set((e.clientX - r.left) / r.width - 0.5);
              mouseY.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            className="relative w-full max-w-2xl min-h-[460px] md:min-h-[480px] flex items-center [perspective:1200px]"
          >
            {/* Glass Information Panel */}
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative w-full min-h-[340px] flex flex-col justify-center rounded-3xl border border-[#ff4655]/35 bg-[#0f1923]/95 backdrop-blur-xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_35px_rgba(255,70,85,0.15)] overflow-hidden"
            >
              <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#ff4655]/70 to-transparent pointer-events-none" />
              <div className="absolute -inset-px bg-[radial-gradient(ellipse_at_top_right,rgba(255,70,85,0.18),transparent_60%)] pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="w-full lg:col-span-8 flex flex-col space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[#ff4655]">
                        <ValorantLogo className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/90 font-bold">
                        VALORANT
                      </span>
                      <span className="text-[11px] font-mono text-white/40">• LVL {data.accountLevel}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white flex items-baseline gap-1">
                      {data.riotId.split("#")[0]}
                      <span className="text-xl sm:text-2xl font-light text-[#ff4655]/85">#{data.riotId.split("#")[1]}</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-2xl border border-[#ff4655]/30 bg-[#14222f]/70 backdrop-blur-sm relative group overflow-hidden">
                      <div className="absolute inset-0 bg-[#ff4655]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block mb-1.5">Current Rank</span>
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 flex-shrink-0 drop-shadow-[0_0_12px_rgba(234,179,8,0.35)]">
                          <Image src={data.currentRankIcon} alt={data.currentRank} fill unoptimized className="object-contain" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-white leading-tight">{data.currentRank}</div>
                          <div className="text-xs font-mono text-[#ff4655] font-medium">{data.rr} RR</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl border border-[#ff4655]/30 bg-[#14222f]/70 backdrop-blur-sm relative group overflow-hidden">
                      <div className="absolute inset-0 bg-[#ff4655]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block mb-1.5">Peak Rank</span>
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 flex-shrink-0 drop-shadow-[0_0_12px_rgba(234,179,8,0.35)]">
                          <Image src={data.peakRankIcon} alt={data.peakRank} fill unoptimized className="object-contain" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-white leading-tight">{data.peakRank}</div>
                          <div className="text-[10px] font-mono text-white/50 uppercase leading-none mt-1">{data.peakAct}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block lg:col-span-4 h-48" />
              </div>
            </motion.div>

            {/* Floating Neon Character (Desktop/Laptops only - hidden on phones & tablets) */}
            <motion.div
              style={{ x: neonX, y: neonY }}
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none hidden lg:flex absolute -right-6 md:-right-12 -bottom-8 md:-top-16 z-20 w-[320px] md:w-[400px] h-[440px] md:h-[520px] items-center justify-center filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
            >
              <Image
                src={publicPath("/images/neon.png")}
                alt="VALORANT Neon Agent"
                fill
                priority
                unoptimized
                className="object-contain drop-shadow-[0_0_28px_rgba(34,211,238,0.5)] transform -scale-x-100"
              />
            </motion.div>
          </div>
              </motion.div>
            ) : (
              <motion.div
                key="chess"
                initial={{ opacity: 0, x: 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -60, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex justify-center"
              >
          <div
            ref={chessCardRef}
            onMouseMove={(e) => {
              if (!chessCardRef.current) return;
              const r = chessCardRef.current.getBoundingClientRect();
              chessMouseX.set((e.clientX - r.left) / r.width - 0.5);
              chessMouseY.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => { chessMouseX.set(0); chessMouseY.set(0); }}
            className="relative w-full max-w-2xl min-h-[460px] md:min-h-[480px] flex items-center [perspective:1200px]"
          >
            {/* Glass Information Panel */}
            <motion.div
              style={{ rotateX: chessRotateX, rotateY: chessRotateY, transformStyle: "preserve-3d" }}
              className="relative w-full min-h-[340px] flex flex-col justify-center rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#121a14]/90 via-[#181512]/90 to-[#0e1410]/95 backdrop-blur-xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_35px_rgba(16,185,129,0.12)] overflow-hidden"
            >
              {/* Chessboard subtle edge line */}
              <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent pointer-events-none" />
              <div className="absolute -inset-px bg-[radial-gradient(ellipse_at_top_right,rgba(180,120,70,0.12),transparent_60%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between gap-8">
                {/* Header: Left = CHESS.COM brand | Right = Username + Avatar */}
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
                  {/* Left: Chess.com logo & label */}
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[#81b64c]">
                      <ChessDotComLogo className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/90 font-bold">
                      CHESS.COM
                    </span>
                  </div>

                  {/* Right: ID just before avatar */}
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                      {chessData.username}
                    </h3>
                    <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.25)] flex-shrink-0">
                      <Image
                        src={publicPath("/images/kakashi.png")}
                        alt="Kakashi Vector Portrait"
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Rapid & Puzzle Ratings Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Rapid Rating */}
                  <div className="p-4 sm:p-5 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 backdrop-blur-sm relative group overflow-hidden">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300/60 block mb-1.5">Rapid Rating</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-xl text-emerald-400 flex-shrink-0">
                        ⏱
                      </div>
                      <div>
                        <div className="text-lg sm:text-xl font-bold text-white leading-tight">{chessData.rapidRating}</div>
                        <div className="text-[10px] font-mono text-emerald-400 font-medium">10 MIN</div>
                      </div>
                    </div>
                  </div>

                  {/* Puzzle Rating */}
                  <div className="p-4 sm:p-5 rounded-2xl border border-amber-600/20 bg-amber-950/20 backdrop-blur-sm relative group overflow-hidden">
                    <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300/60 block mb-1.5">Puzzle Rating</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl text-amber-400 flex-shrink-0">
                        🧩
                      </div>
                      <div>
                        <div className="text-lg sm:text-xl font-bold text-white leading-tight">{chessData.puzzleRating}</div>
                        <div className="text-[10px] font-mono text-amber-300 font-medium">TACTICS</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Right Empty Click Zone */}
          <div className="hidden sm:flex flex-1 h-[460px] md:h-[480px] items-center justify-start pl-8 md:pl-12">
            {activeIdx < totalCards - 1 && (
              <button
                type="button"
                onClick={() => setActiveIdx((i) => Math.min(totalCards - 1, i + 1))}
                aria-label="Next card"
                className="w-full h-full flex items-center justify-start cursor-pointer group"
              >
                <span className="w-14 h-14 rounded-full border border-white/5 bg-slate-950/25 backdrop-blur-md flex items-center justify-center text-xl text-white/40 group-hover:text-white/90 group-hover:border-white/20 group-hover:bg-slate-950/45 group-hover:scale-105 transition-all">
                  →
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Button + Dots */}
        <div className="flex items-center gap-3 mt-8">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Show card ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIdx === idx ? "w-8 bg-primary" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
