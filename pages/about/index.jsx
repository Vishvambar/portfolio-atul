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
      { title: "AutoCAD", stage: "95" },
      { title: "STAAD Pro", stage: "85" },
      { title: "SketchUp", stage: "80" },
      { title: "Traffic Engineering", stage: "90" },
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

            <div className="py-2 xl:py-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full relative z-10 xl:pl-2">
              {displayData[index].info.map((item, itemI) => {
                if (displayData[index].title === 'skills') {
                  const percent = parseInt(item.stage) || 80;
                  const label = percent >= 90 ? 'Expert' : percent >= 75 ? 'Advanced' : 'Intermediate';
                  return (
                    <div key={itemI} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                      <div className="text-white/90 font-medium text-sm">{item.title}</div>
                      <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-accent h-full" style={{ width: `${percent}%` }}></div>
                      </div>
                      <div className="text-white/50 text-[10px] uppercase tracking-wider text-right">{label}</div>
                    </div>
                  );
                }

                return (
                  <div key={itemI} className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-3 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 shadow-[0_4px_30px_rgba(0,0,0,0.1)] group">
                    {item.stage && (
                      <div className="text-accent text-[10px] uppercase tracking-wider font-semibold">{item.stage}</div>
                    )}
                    <div className="text-white/90 font-medium text-sm leading-relaxed group-hover:text-white transition-colors">{item.title}</div>
                  </div>
                );
              })}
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
              {/* projects */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  <CountUp start={0} end={4} duration={5} />+
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Major Projects
                </div>
              </div>

              {/* research */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0 pl-4 xl:pl-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  <CountUp start={0} end={3} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Research Papers
                </div>
              </div>

              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0 pl-4 xl:pl-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  <CountUp start={0} end={2} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Internships
                </div>
              </div>

              {/* skills */}
              <div className="relative flex-1 pl-4 xl:pl-0">
                <div className="text-4xl xl:text-5xl font-extralight text-accent mb-2">
                  <CountUp start={0} end={6} duration={5} />
                </div>
                <div className="text-[10px] uppercase tracking-[2px] leading-[1.4] max-w-[100px] text-white/60">
                  Core Skills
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
            <a href="/work" className="btn rounded-full border border-accent bg-accent/10 px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:bg-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.5)] text-white h-[54px] uppercase text-sm tracking-wide font-semibold">
              See My Work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn rounded-full border border-white/20 px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-white/50 hover:bg-white/5 group h-[54px] uppercase text-sm tracking-wide bg-white/5 backdrop-blur-sm font-medium text-white/70">
              View Resume
            </a>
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
          <div className="w-[450px] h-[450px] relative border-[4px] border-white/10 rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.05)] bg-white/5 backdrop-blur-md">
            <Image src="/atul.jpeg" fill className="object-cover" alt="Atul Kshirsagar" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
