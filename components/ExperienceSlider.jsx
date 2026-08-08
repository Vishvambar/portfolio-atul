import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaQuoteLeft, FaBriefcase } from "react-icons/fa";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ExperienceSlider = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <Swiper
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      modules={[Navigation, Pagination, Autoplay]}
      className="h-[400px]"
    >
      {data.map((item, i) => {
        // Try to intelligently split title into role and company
        const parts = item.title.split(' - ');
        const role = parts.length > 1 ? parts[0] : 'Civil Engineer';
        const company = parts.length > 1 ? parts[1] : item.title;
        
        let logoSrc = null;
        if (company.includes("E Construct")) logoSrc = "/E_construct_design.png";
        else if (company.includes("Valin Agro")) logoSrc = "/valin_agro.png";
        else if (item.image) logoSrc = item.image; // Fallback for future DB support
        
        return (
          <SwiperSlide key={i}>
            <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
              {/* left side: icon, company, role */}
              <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
                <div className="flex flex-col justify-center text-center">
                  <div className="mb-6 mx-auto w-[100px] h-[100px] bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] overflow-hidden">
                    {logoSrc ? (
                      <div className="relative w-full h-full bg-white/90 p-2">
                        <Image src={logoSrc} alt={company} layout="fill" objectFit="contain" className="p-3 drop-shadow-md" />
                      </div>
                    ) : (
                      <FaBriefcase className="text-4xl text-accent" />
                    )}
                  </div>
                  <div className="text-lg font-bold px-2 leading-tight">{company}</div>
                  <div className="text-[12px] uppercase font-extralight tracking-widest mt-2 text-accent">
                    {role}
                  </div>
                </div>
              </div>

              {/* right side: quote & message */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 flex flex-col justify-center px-14 xl:px-0 h-[200px] xl:h-[260px] rounded-[20px] transition-all duration-300 hover:border-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.3)] relative xl:pl-20 flex-1 w-full max-w-[700px]">
                <div className="mb-4">
                  <FaQuoteLeft
                    className="text-4xl xl:text-6xl text-white/20 mx-auto md:mx-0"
                  />
                </div>
                <div className="xl:text-lg text-center md:text-left text-white/90 font-light leading-relaxed">
                  {item.stage}
                </div>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default ExperienceSlider;
