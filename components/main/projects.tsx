"use client";

import { CodeBracketIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";
import { slideInFromTop } from "@/lib/motion";

export const Projects = () => {
  const [featured, ...rest] = PROJECTS;

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
      >
        <CodeBracketIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h1 className="Welcome-text text-[13px]">What I&apos;ve built</h1>
      </motion.div>

      <motion.h1
        variants={slideInFromTop}
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20 text-center px-5"
      >
        My Projects
      </motion.h1>

      <div className="h-full w-full flex flex-col gap-10 px-5 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ProjectCard
            key={featured.title}
            src={featured.image}
            title={featured.title}
            date={featured.date}
            description={featured.description}
            technologies={featured.technologies}
            achievements={featured.achievements}
            featured={featured.featured}
          />
        </motion.div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10">
          {rest.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="h-full"
            >
              <ProjectCard
                src={project.image}
                title={project.title}
                date={project.date}
                description={project.description}
                technologies={project.technologies}
                achievements={project.achievements}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
