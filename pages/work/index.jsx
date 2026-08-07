import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkSlider from "../../components/WorkSlider";
import { fadeIn } from "../../variants";
import clientPromise from "../../lib/mongodb";

export async function getServerSideProps() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'main' });

    return {
      props: {
        projects: JSON.parse(JSON.stringify(data?.work?.projects || null))
      }
    };
  } catch (e) {
    console.error(e);
    return {
      props: { projects: null }
    };
  }
}

const Work = ({ projects }) => {
  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left overflow-y-auto scrollbar-none">
      <Circles />
      <div className="container mx-auto min-h-full flex flex-col justify-center pt-12 xl:pt-0">
        <div className="flex flex-col xl:flex-row gap-x-8 items-center xl:items-start">
          {/* text */}
          <div className="text-center flex xl:w-[25%] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 xl:mt-12"
            >
              Projects <br />& <span className="text-accent">Research.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 max-w-[500px] mx-auto lg:mx-0 text-white/80 font-light leading-relaxed"
            >
              Engineering and research work focused on sustainability and smart infrastructure.
            </motion.p>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:w-[75%] max-w-[800px] mx-auto xl:mx-0"
          >
            <WorkSlider projects={projects} />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
