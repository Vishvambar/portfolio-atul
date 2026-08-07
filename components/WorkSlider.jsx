import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { Pagination, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { RiGithubLine, RiExternalLinkLine } from "react-icons/ri";

const workProjects = [
  {
    title: "Diverging Diamond Interchange (DDI)",
    image: "/thumb1.jpg",
    tags: ["AutoCAD", "Traffic Engineering"],
    description: "Designed and analyzed a traffic management model using AutoCAD to improve traffic flow and reduce congestion.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Recycled Aggregate Concrete",
    image: "/thumb2.jpg",
    tags: ["Concrete Technology", "Sustainable Engineering"],
    description: "Research project focused on sustainable construction using recycled aggregates.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Fly Ash Concrete",
    image: "/thumb3.jpg",
    tags: ["Civil Engineering", "Material Research"],
    description: "Study on eco-friendly concrete materials to improve sustainability.",
    links: { github: "https://github.com", live: "#", more: "#" }
  },
  {
    title: "Zero Energy Stone Crusher Plant",
    image: "/thumb4.jpg",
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
      pagination={{
        clickable: true,
      }}
      modules={[Pagination, Mousewheel]}
      className="h-[520px] sm:h-[600px] w-full pb-12"
    >
      {displayProjects.map((project, i) => (
        <SwiperSlide key={i}>
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 xl:p-8 h-[calc(100%-4rem)] flex flex-col gap-y-6">

            {/* Image */}
            <div className="relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden group">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1">
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4 text-white">{project.title}</h3>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagI) => (
                  <span key={tagI} className="px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-white/70 font-light leading-relaxed mb-6 flex-1 text-sm sm:text-base">
                {project.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-auto">
                <Link
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn rounded-full border border-white/20 px-4 sm:px-6 py-2 text-sm transition-all duration-300 hover:bg-white/10 flex items-center gap-x-2"
                >
                  <RiGithubLine className="text-lg" /> GitHub
                </Link>

                <Link
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn rounded-full border border-white/20 px-4 sm:px-6 py-2 text-sm transition-all duration-300 hover:bg-accent/20 hover:border-accent flex items-center gap-x-2"
                >
                  <RiExternalLinkLine className="text-lg" /> Live Demo
                </Link>

                <Link
                  href={project.links.more}
                  className="btn rounded-full border border-white/20 px-4 sm:px-6 py-2 text-sm transition-all duration-300 hover:bg-amber/20 hover:border-amber text-white/80 flex items-center gap-x-2 ml-auto"
                >
                  Learn More <BsArrowRight className="text-lg" />
                </Link>
              </div>

            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
