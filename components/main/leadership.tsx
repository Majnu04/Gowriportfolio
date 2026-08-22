"use client";

import { UserGroupIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { LEADERSHIP } from "@/constants";
import { slideInFromLeft, slideInFromTop } from "@/lib/motion";

export const Leadership = () => {
  return (
    <section
      id="leadership"
      className="flex flex-col items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <UserGroupIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">Beyond code</h1>
      </motion.div>

      <motion.h1
        variants={slideInFromTop}
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center px-5"
      >
        Leadership
      </motion.h1>

      <div className="w-full px-10 max-w-[1000px]">
        <motion.div
          variants={slideInFromLeft(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-lg shadow-lg border border-[#2A0E61] p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                {LEADERSHIP.role}
              </h2>
              <p className="mt-1 text-[15px] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-medium">
                {LEADERSHIP.organization}
              </p>
            </div>
            <span className="py-[4px] px-[12px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[13px] Welcome-text font-medium whitespace-nowrap w-fit">
              {LEADERSHIP.period}
            </span>
          </div>

          <ul className="mt-6 flex flex-col gap-3">
            {LEADERSHIP.points.map((point) => (
              <li
                key={point}
                className="flex flex-row gap-3 text-[15px] text-gray-300 leading-relaxed"
              >
                <span className="mt-[9px] h-[6px] min-h-[6px] w-[6px] min-w-[6px] rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
