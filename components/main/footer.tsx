import Link from "next/link";

import { FOOTER_DATA, PERSONAL_INFO } from "@/constants";

export const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        {/* Identity */}
        <div className="flex flex-col items-center mb-[25px] text-center">
          <h2 className="text-xl font-bold text-white">{PERSONAL_INFO.name}</h2>
          <p className="mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-[14px] font-medium">
            {PERSONAL_INFO.tagline}
          </p>
          <p className="mt-1 text-[13px] text-gray-400">
            {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[16px]">{column.title}</h3>
              {column.data.map(({ icon: Icon, name, link }) => (
                <Link
                  key={`${column.title}-${name}`}
                  href={link}
                  target={link.startsWith("http") ? "_blank" : undefined}
                  rel={link.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="flex flex-row items-center my-[15px]"
                >
                  {Icon && <Icon />}
                  <span className="text-[15px] ml-[6px]">{name}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mb-[20px] text-[15px] text-center">
          &copy; {PERSONAL_INFO.name} {new Date().getFullYear()}. All rights
          reserved.
        </div>
      </div>
    </div>
  );
};
