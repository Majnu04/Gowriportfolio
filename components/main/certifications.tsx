"use client";

import { CheckBadgeIcon, ClockIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { CERTIFICATIONS } from "@/constants";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

export const Certifications = () => {
  return (
    <section
      id="certifications"
      className="flex flex-col items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <CheckBadgeIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">Verified learning</h1>
      </motion.div>

      <motion.h1
        variants={slideInFromTop}
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center px-5"
      >
        Certifications
      </motion.h1>

      <div className="w-full px-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-[1300px]">
        {CERTIFICATIONS.map((certification, i) => (
          <motion.div
            key={certification.title}
            variants={
              i % 2 === 0 ? slideInFromLeft(0.2) : slideInFromRight(0.2)
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`rounded-lg shadow-lg p-6 h-full flex flex-col ${
              certification.inProgress
                ? "border border-dashed border-[#7042f88b]"
                : "border border-[#2A0E61]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[16px] font-semibold text-white leading-snug">
                {certification.title}
              </h2>
              {certification.inProgress ? (
                <span className="flex items-center gap-2 shrink-0 py-[4px] px-[10px] rounded-full border border-dashed border-[#7042f88b] text-[12px] text-[#e9d5ff] whitespace-nowrap">
                  <ClockIcon className="h-3.5 w-3.5 text-[#b49bff]" />
                  In Progress
                </span>
              ) : (
                <span className="shrink-0 py-[4px] px-[10px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[12px] Welcome-text font-medium whitespace-nowrap">
                  {certification.year}
                </span>
              )}
            </div>

            <div className="mt-auto pt-4 flex items-center gap-2 text-sm text-gray-400">
              {certification.inProgress && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
                </span>
              )}
              {certification.issuer}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
