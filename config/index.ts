import type { Metadata } from "next";

import { PERSONAL_INFO } from "@/constants";

export const siteConfig: Metadata = {
  title: `${PERSONAL_INFO.name} | Software Developer Portfolio`,
  description:
    "Portfolio of Gowri Sankar Nelam – a Computer Science professional specializing in full-stack development, cloud technologies, AI applications, and data engineering.",
  keywords: [
    "gowri sankar nelam",
    "full stack developer",
    "software developer",
    "ai & data science",
    "reactjs",
    "nextjs",
    "nodejs",
    "mern",
    "microsoft azure",
    "microsoft fabric",
    "generative ai",
    "portfolio",
    "framer-motion",
    "tailwindcss",
    "typescript",
    "javascript",
    "html",
    "css",
  ] as Array<string>,
  authors: {
    name: PERSONAL_INFO.name,
    url: PERSONAL_INFO.github,
  },
} as const;
