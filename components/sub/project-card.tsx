import Image from "next/image";

type ProjectCardProps = {
  src: string;
  title: string;
  date?: string;
  description: string;
  technologies?: readonly string[];
  achievements?: readonly string[];
  featured?: boolean;
};

export const ProjectCard = ({
  src,
  title,
  date,
  description,
  technologies,
  achievements,
  featured,
}: ProjectCardProps) => {
  return (
    <article
      className={`relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] h-full ${
        featured ? "flex flex-col md:flex-row" : ""
      }`}
    >
      {featured && (
        <span className="absolute top-4 right-4 z-10 py-[4px] px-[12px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.7)] text-[12px] Welcome-text font-medium">
          Featured
        </span>
      )}

      <Image
        src={src}
        alt={title}
        width={featured ? 800 : 1000}
        height={featured ? 500 : 640}
        className={`object-cover w-full ${
          featured ? "md:w-[45%] md:self-stretch" : ""
        }`}
      />

      <div className="relative p-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <h1
            className={`${featured ? "text-2xl" : "text-xl"} font-semibold text-white`}
          >
            {title}
          </h1>
          {date && (
            <span className="py-[3px] px-[10px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[12px] text-gray-300 whitespace-nowrap w-fit">
              {date}
            </span>
          )}
        </div>

        <p className="text-gray-300">{description}</p>

        {achievements && achievements.length > 0 && (
          <ul className="flex flex-col gap-2 mt-1">
            {achievements.map((achievement) => (
              <li
                key={achievement}
                className="flex flex-row gap-2 text-sm text-gray-400 leading-relaxed"
              >
                <span className="mt-[8px] h-[5px] min-h-[5px] w-[5px] min-w-[5px] rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />
                {achievement}
              </li>
            ))}
          </ul>
        )}

        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto pt-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="py-[4px] px-[10px] rounded-full border border-[#7042f88b] bg-[rgba(3,0,20,0.37)] text-[12px] text-[#b49bff]"
              >
                {technology}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
