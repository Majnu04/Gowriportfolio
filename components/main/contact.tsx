"use client";

import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { PERSONAL_INFO } from "@/constants";
import {
  RxEnvelopeClosed,
  RxGlobe,
  RxLinkedinLogo,
  RxGithubLogo,
  RxMobile,
} from "react-icons/rx";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

const CONTACT_ITEMS = [
  {
    icon: RxEnvelopeClosed,
    label: "Email",
    value: PERSONAL_INFO.email,
    link: `mailto:${PERSONAL_INFO.email}`,
  },
  {
    icon: RxMobile,
    label: "Phone",
    value: PERSONAL_INFO.phone,
    link: `tel:${PERSONAL_INFO.phone}`,
  },
  {
    icon: RxLinkedinLogo,
    label: "LinkedIn",
    value: "linkedin.com/in/gowri-sankar-nelam",
    link: PERSONAL_INFO.linkedin,
  },
  {
    icon: RxGithubLogo,
    label: "GitHub",
    value: "github.com/Majnu04",
    link: PERSONAL_INFO.github,
  },
  {
    icon: RxGlobe,
    label: "Portfolio",
    value: "gowrisankar.me",
    link: PERSONAL_INFO.portfolio,
  },
] as const;

export const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <EnvelopeIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">Get in touch</h1>
      </motion.div>

      <motion.h1
        variants={slideInFromTop}
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center px-5"
      >
        Contact Me
      </motion.h1>

      <div className="w-full flex flex-col lg:flex-row gap-10 px-10 max-w-[1100px]">
        <motion.div
          variants={slideInFromLeft(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex-1 rounded-lg shadow-lg border border-[#2A0E61] p-8 flex flex-col justify-between gap-6"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 text-gray-300 leading-relaxed">
              I&apos;m open to software development opportunities and
              collaborations in full-stack development, cloud, AI, and data
              engineering.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-lg font-medium Welcome-text">
              {PERSONAL_INFO.name}
            </p>
            <p className="flex items-center gap-2 text-sm text-gray-400">
              <PhoneIcon className="h-4 w-4 text-[#b49bff]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="py-2 px-4 button-primary text-center text-white cursor-pointer rounded-lg max-w-[220px]"
          >
            Say Hello
          </a>
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {CONTACT_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.link}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={
                item.link.startsWith("http")
                  ? "noreferrer noopener"
                  : undefined
              }
              className={`rounded-lg shadow-lg border border-[#2A0E61] p-5 flex flex-col gap-2 transition hover:border-[#7042f88b] ${
                item.label === "Portfolio" ? "sm:col-span-2" : ""
              }`}
            >
              <item.icon className="h-6 w-6 text-[#b49bff]" />
              <span className="text-[13px] uppercase tracking-widest text-gray-500">
                {item.label}
              </span>
              <span className="text-[14px] text-gray-200 break-words">
                {item.value}
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
