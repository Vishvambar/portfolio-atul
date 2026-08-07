import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaReact,
  FaWordpress,
} from "react-icons/fa";
import {
  SiAdobephotoshop,
  SiAdobexd,
  SiFramer,
  SiNextdotjs,
} from "react-icons/si";

import Image from "next/image";
import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";
import clientPromise from "../../lib/mongodb";

export async function getServerSideProps() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'main' });

    return {
      props: {
        aboutDataRaw: JSON.parse(JSON.stringify(data?.about?.data || null))
      }
    };
  } catch (e) {
    console.error(e);
    return {
      props: { aboutDataRaw: null }
    };
  }
}

// Default fallback data
const defaultAboutData = [
  {
    title: "skills",
    info: [
      { title: "Software: AutoCAD, STAAD Pro, SketchUp" },
      { title: "Domains: Traffic Engineering, Concrete Technology, Plant Design" },
    ],
  },
  {
    title: "experience",
    info: [
      { title: "Management Trainee - E Construct Design & Build Pvt. Ltd.", stage: "Client Coordination, Site Management" },
      { title: "Internship - Valin Agro Industries", stage: "Business Strategy, Operations Management" },
    ],
  },
  {
    title: "education",
    info: [
      { title: "B.Tech in Civil Engineering", stage: "" },
    ],
  },
  {
    title: "projects",
    info: [
      { title: "Diverging Diamond Interchange (DDI)", stage: "Traffic Engineering" },
      { title: "Recycled Aggregate Concrete", stage: "Sustainable Engineering" },
      { title: "Zero Energy Stone Crusher Plant", stage: "Plant Design" },
    ],
  },
];

const About = ({ aboutDataRaw }) => {
  const [index, setIndex] = useState(0);
  const displayData = aboutDataRaw && aboutDataRaw.length > 0 ? aboutDataRaw : defaultAboutData;

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left overflow-y-auto scrollbar-none">
      <Circles />

      <div className="container mx-auto min-h-full flex flex-col items-center xl:flex-row gap-x-12">
        {/* text & info (Left Column) */}
        <div className="flex-1 flex flex-col justify-center py-10 xl:py-0">

          {/* info (Tabs & Timeline) */}
          <motion.div
            variants={fadeIn("right", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-col w-full relative mb-12"
          >
            <div className="flex flex-wrap gap-4 mx-auto xl:mx-0 mb-8 justify-center xl:justify-start relative z-10">
              {displayData.map((item, itemI) => (
                <div
                  key={itemI}
                  className={`${index === itemI
                    ? "text-accent after:w-full after:bg-accent"
                    : "text-white/60 hover:text-white"
                    } cursor-pointer capitalize xl:text-lg relative after:w-0 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0 transition-all duration-300 font-semibold tracking-wider`}
                  onClick={() => setIndex(itemI)}
                >
                  {item.title}
                </div>
              ))}
            </div>

            <div className="py-2 xl:py-6 flex flex-col gap-y-6 items-center xl:items-start border-l border-white/10 pl-6 xl:pl-8 ml-2 relative z-10">
              {displayData[index].info.map((item, itemI) => (
                <div
                  key={itemI}
                  className="group flex flex-col max-w-max gap-y-1 items-start text-left relative transition-all duration-300 hover:translate-x-2 cursor-default"
                >
                  {/* timeline dot */}
                  <div className="absolute -left-[30px] xl:-left-[38px] top-[6px] w-[10px] h-[10px] rounded-full bg-accent shadow-[0_0_10px_rgba(241,48,36,0.8)] group-hover:bg-amber group-hover:shadow-[0_0_15px_rgba(244,163,0,0.9)] transition-all duration-300" />

                  {/* title */}
                  <div className="font-semibold text-white/90 group-hover:text-white text-lg leading-tight max-w-[400px] transition-colors duration-300">{item.title}</div>
                  <div className="text-white/50 group-hover:text-white/80 font-light text-sm max-w-[400px] mt-1 transition-colors duration-300">{item.stage}</div>

                  <div className="flex gap-x-4 mt-2">
                    {/* icons */}
                    {item.icons?.map((Icon, iconI) => (
                      <div key={iconI} className="text-2xl text-white/50 group-hover:text-amber transition-colors duration-300">
                        <Icon />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-10"
          >
            <div className="flex flex-1 xl:gap-x-6">
              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  0<CountUp start={0} end={2} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Internships Completed.
                </div>
              </div>

              {/* clients */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  0<CountUp start={0} end={4} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Major Projects.
                </div>
              </div>

              {/* projects */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  0<CountUp start={0} end={3} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Certifications.
                </div>
              </div>

              {/* awards */}
              <div className="relative flex-1">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  0<CountUp start={0} end={6} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Core Skills.
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeIn("right", 0.7)}
            initial="hidden"
            animate="show"
            className="flex flex-col sm:flex-row gap-4 pb-24 mx-auto xl:mx-0"
          >
            <button className="btn rounded-full border border-white/30 px-8 py-3 transition-all duration-300 hover:border-accent hover:bg-accent/10">Download Resume</button>
            <button className="btn rounded-full border border-white/30 px-8 py-3 transition-all duration-300 hover:border-amber hover:bg-amber/10 text-white/80">View Projects →</button>
          </motion.div>
        </div>

        {/* headshot img (Right Column) */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="hidden xl:flex w-full xl:max-w-[48%] justify-center items-center relative  sticky top-0"
        >
          <div className="w-[500px] h-[500px] relative border-[4px] border-white/10 rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.05)] bg-white/5 backdrop-blur-md">
            <Image src="/avatar.png" fill className="object-cover" alt="Atul Kshirsagar" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
