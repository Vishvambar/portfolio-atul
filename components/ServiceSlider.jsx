import {
  RxCrop,
  RxPencil2,
  RxDesktop,
  RxReader,
  RxRocket,
  RxArrowTopRight,
} from "react-icons/rx";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxCrop,
    title: "Site Planning",
    description: "Designing layout plans and assessing site suitability.",
  },
  {
    Icon: RxPencil2,
    title: "Structural Design",
    description: "Drafting blueprints and analyzing structural integrity.",
  },
  {
    Icon: RxRocket,
    title: "Traffic Engineering",
    description: "Optimizing flow with designs like the Diverging Diamond Interchange.",
  },
  {
    Icon: RxReader,
    title: "Project Management",
    description: "Coordinating operations and managing site resources.",
  },
  {
    Icon: RxDesktop,
    title: "Research & Development",
    description: "Developing eco-friendly materials like Recycled Aggregate Concrete.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-white/10 hover:border-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.3)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
