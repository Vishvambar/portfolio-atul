import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { Pagination, Mousewheel, Autoplay, Parallax } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Tilt from "react-parallax-tilt";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { RiGithubLine, RiExternalLinkLine } from "react-icons/ri";

const workProjects = [
  {
    title: "Diverging Diamond Interchange (DDI)",
    image: "/ddi_traffic.png",
    tags: ["AutoCAD", "Traffic Engineering"],
    description: "Designed and analyzed a traffic management model using AutoCAD to improve traffic flow and reduce congestion.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Recycled Aggregate Concrete",
    image: "/recycled_concrete.png",
    tags: ["Concrete Technology", "Sustainable Engineering"],
    description: "Research project focused on sustainable construction using recycled aggregates.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Fly Ash Concrete",
    image: "/fly_ash.png",
    tags: ["Civil Engineering", "Material Research"],
    description: "Study on eco-friendly concrete materials to improve sustainability.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Zero Energy Stone Crusher Plant",
    image: "/stone_crusher.png",
    tags: ["Plant Design", "Sustainable Construction"],
    description: "Designed an energy-efficient stone crusher plant with sustainable operational methods.",
    links: { github: "https://github.com", live: "#", more: "#" }
  }
];

const WorkSlider = ({ projects }) => {
  const displayProjects = projects && projects.length > 0 ? projects : workProjects;

  return (
    <Swiper
      spaceBetween={30}
      mousewheel={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      parallax={true}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination, Mousewheel, Autoplay, Parallax]}
      className="h-[480px] sm:h-[540px] xl:h-[560px] w-full pb-10"
    >
      {displayProjects.map((project, i) => (
        <SwiperSlide key={i}>
          <Tilt 
            tiltMaxAngleX={4} 
            tiltMaxAngleY={4} 
            scale={1.01} 
            transitionSpeed={2000} 
            className="w-full h-full"
          >
            <div className="bg-gradient-to-b from-[#32294f]/80 to-[#2b2445]/80 backdrop-blur-md border border-white/10 rounded-[14px] p-5 sm:p-7 flex flex-col h-full hover:border-white/20 transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
              {/* Image */}
              <div className="relative w-full h-[180px] sm:h-[240px] xl:h-[260px] rounded-[10px] overflow-hidden group">
                <Image
                  src={project.image}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-700 group-hover:scale-110"
                  data-swiper-parallax="-20%"
                />
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 mt-5">
                {/* Title & Tags Row */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-3">
                  <h3 className="text-2xl sm:text-3xl xl:text-[40px] leading-tight font-semibold text-white max-w-full md:max-w-[65%]">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {project.tags.map((tag, tagI) => (
                      <span key={tagI} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-[8px] text-sm text-white/90 shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-white/80 font-medium leading-relaxed mb-6 flex-1 text-base sm:text-[17px]">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-auto pb-2">
                  <Link
                    href={project.links.more}
                    className="btn rounded-[10px] border border-accent bg-accent/20 px-6 sm:px-8 py-3 text-sm transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.5)] text-white font-semibold flex items-center gap-x-2 group"
                  >
                    View Case Study <BsArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn rounded-[10px] border border-white/20 px-4 sm:px-5 py-3 text-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white text-white/70 flex items-center gap-x-2"
                  >
                    <RiGithubLine className="text-lg" /> <span className="hidden sm:inline">GitHub</span>
                  </Link>

                  <Link
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn rounded-[10px] border border-white/20 px-4 sm:px-5 py-3 text-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white text-white/70 flex items-center gap-x-2"
                  >
                    <RiExternalLinkLine className="text-lg" /> <span className="hidden sm:inline">Demo</span>
                  </Link>
                </div>
              </div>
            </div>
          </Tilt>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
