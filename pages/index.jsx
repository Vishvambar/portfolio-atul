import { motion } from "framer-motion";
import clientPromise from "../lib/mongodb";

import ParticlesContainer from "../components/ParticlesContainer";
import Avatar from "../components/Avatar";

import { fadeIn } from "../variants";

export async function getServerSideProps() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'main' });

    return {
      props: {
        content: JSON.parse(JSON.stringify(data)) || null
      }
    };
  } catch (e) {
    console.error(e);
    return {
      props: { content: null }
    };
  }
}

const Home = ({ content }) => {
  // Use DB data or fallback to defaults
  const title = content?.home?.title || "ENGINEERING TOMORROW.";
  const subtitle = content?.home?.subtitle || "Building tomorrow's infrastructure through sustainable engineering, structural design, and practical innovation.";

  // Auto-format the title so the last word is always red, without needing HTML.
  const words = title.split(' ');
  const lastWord = words.pop();
  const rest = words.join(' ');

  return (
    <div className="bg-primary/60 h-full">
      {/* text */}
      <div className="w-full h-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
        <div className="text-center flex flex-col justify-center xl:pt-40 xl:text-left h-full container mx-auto">
          {/* Badge */}
          <motion.div
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-6 flex justify-center xl:justify-start"
          >
            <div className="inline-flex items-center border border-accent/40 bg-accent/10 px-5 py-2 rounded-full text-accent font-semibold tracking-[0.2em] text-[11px] uppercase shadow-[0_0_20px_rgba(241,48,36,0.15)]">
              <span className="w-2 h-2 bg-accent rounded-full mr-3 animate-pulse"></span>
              Hi, I'm Atul Kshirsagar
            </div>
          </motion.div>

          {/* title */}
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="text-[40px] md:text-[55px] lg:text-[70px] font-extrabold uppercase leading-[1.05] tracking-tight mb-12 mt-4"
          >
            {rest} {rest.length > 0 && <br />}
            <span className="text-accent">{lastWord}</span>
          </motion.h1>

          {/* subtitle */}
          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-[600px] mx-auto xl:mx-0 mb-12 xl:mb-16 text-white/90 text-base md:text-lg font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>

          {/* btn */}
          <div className="flex justify-center xl:hidden relative z-10 gap-x-4 items-center">
            <a href="/work" className="btn rounded-full border border-accent bg-accent/10 px-6 transition-all duration-300 flex items-center justify-center overflow-hidden hover:bg-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.5)] text-white h-[50px] uppercase text-xs tracking-wide font-semibold">
              See My Work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn rounded-full border border-white/20 px-6 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-white/50 hover:bg-white/5 group h-[50px] uppercase text-xs tracking-wide bg-white/5 backdrop-blur-sm font-medium text-white/70">
              View Resume
            </a>
          </div>
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:flex items-center gap-x-6 z-10"
          >
            <a href="/work" className="btn rounded-full border border-accent bg-accent/10 px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:bg-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.5)] text-white h-[54px] uppercase text-sm tracking-wide font-semibold">
              See My Work
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn rounded-full border border-white/20 px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-white/50 hover:bg-white/5 group h-[54px] uppercase text-sm tracking-wide bg-white/5 backdrop-blur-sm font-medium text-white/70">
              View Resume
            </a>
          </motion.div>
        </div>
      </div>
      {/* image */}
      <div className="w-[1280px] h-full absolute right-0 bottom-0">
        {/* particles */}
        <ParticlesContainer />

        {/* avatar */}
        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-full h-full max-w-[680px] max-h-[660px] absolute -bottom-32 lg:bottom-0 lg:-right-[2%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
