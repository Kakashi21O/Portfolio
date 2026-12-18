"use client";

import { motion } from "framer-motion";
import { Avatar } from "./Avatar";
import { CodeWindow } from "./CodeWindow";
import { InterestingFacts } from "./InterestingFacts";
import { BeyondTechSection } from "./BeyondTechSection";
import { publicPath } from "@/lib/utils";
import type { ValoPlayerData, ChessPlayerData } from "@/lib/beyondtechsection";

export function AboutSection({ data, chessData }: { data: ValoPlayerData; chessData: ChessPlayerData }) {
  return (
    <section 
      id="about" 
      className="relative w-full pt-16 sm:pt-20 pb-8 px-8 sm:px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto flex flex-col justify-center items-center overflow-visible"
    >
      {/* Ambient Background Glows */}
      <div 
        className="absolute top-40 -left-20 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" 
      />
      <div 
        className="absolute bottom-40 -right-20 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" 
      />

      {/* Section Introduction */}
      <div className="w-full text-center md:text-left mb-10 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-5 justify-center md:justify-start"
        >
          <h2 className="text-xs font-mono text-primary/70 uppercase tracking-[0.25em]">
            About Me
          </h2>
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-px bg-gradient-to-r from-primary/40 via-primary/20 to-transparent origin-left max-w-xs mx-auto md:mx-0"
        />
      </div>

      {/* Main Layout Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
        
        {/* Left Side: Facts */}
        <div className="lg:col-span-7 flex flex-col space-y-8">
          <InterestingFacts />
        </div>

        {/* Right Side: Avatar & Code Window */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-8">
          <Avatar imagePath={publicPath("/images/avatar.webp")} />
          <div className="w-full z-20">
            <CodeWindow />
          </div>
        </div>

      </div>

      {/* Beyond Tech Cards */}
      <div className="w-full mt-12 relative z-10">
        <BeyondTechSection data={data} chessData={chessData} />
      </div>

    </section>
  );
}
