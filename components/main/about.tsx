"use client";

import { AcademicCapIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { EDUCATION } from "@/constants";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

const HIGHLIGHTS = [
  "Full-Stack Development",
  "Cloud Technologies",
  "AI / Generative AI",
  "Data Engineering",
] as const;

export const About = () => {
  return (
    <section
      id="about-me"
      className="flex flex-col items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <AcademicCapIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">About me</h1>
      </motion.div>

      <motion.h1
        variants={slideInFromTop}
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center px-5"
      >
        Building scalable, real-world applications.
      </motion.h1>

      <div className="h-full w-full flex flex-col lg:flex-row gap-10 px-10">
        <motion.div
          variants={slideInFromLeft(0.3)}
          className="flex-1 flex flex-col gap-5 rounded-lg shadow-lg border border-[#2A0E61] p-8"
        >
          <p className="text-gray-300 text-[15px] leading-relaxed">
            I&apos;m a Computer Science professional pursuing a B.Tech in
            Artificial Intelligence and Data Science at Vignan Institute of
            Information Technology (Autonomous), Visakhapatnam. I specialize in
            full-stack development with the MERN stack and Next.js, building
            scalable real-world applications end to end.
          </p>
          <p className="text-gray-300 text-[15px] leading-relaxed">
            Beyond the web, I work with cloud technologies on Microsoft Azure
            and data engineering with Microsoft Fabric, Lakehouse, and PySpark,
            and I build AI-powered products using Generative AI, RAG pipelines,
            AI agents, and LLM applications. As the Founder &amp; Technical
            Lead of Matrix Club, I lead a growing technology community and
            mentor juniors in MERN stack development, DSA, and problem-solving.
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            {HIGHLIGHTS.map((highlight) => (
              <span
                key={highlight}
                className="py-[6px] px-[12px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[13px] text-[#b49bff]"
              >
                {highlight}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="flex-1 flex flex-col gap-5">
          {EDUCATION.map((education, i) => (
            <motion.div
              key={education.institution}
              variants={
                i % 2 === 0 ? slideInFromRight(0.4) : slideInFromRight(0.6)
              }
              className="rounded-lg shadow-lg border border-[#2A0E61] p-6"
            >
              <h2 className="text-xl font-semibold text-white">
                {education.institution}
              </h2>
              <p className="mt-1 text-sm text-gray-400">{education.location}</p>
              <p className="mt-3 text-[15px] text-gray-200">
                {education.degree}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="py-[4px] px-[12px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[13px] Welcome-text font-medium">
                  {education.score}
                </span>
                <span className="text-[13px] text-gray-400">
                  {education.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
