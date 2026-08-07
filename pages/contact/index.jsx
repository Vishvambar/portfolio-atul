import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import { RiLinkedinLine } from "react-icons/ri";
import Link from "next/link";

import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";

const Contact = () => {
  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left overflow-y-auto scrollbar-none">
      <Circles />
      
      <div className="container mx-auto min-h-full flex flex-col justify-center">
        
        <div className="flex flex-col xl:flex-row gap-x-12 items-center xl:items-start w-full mt-10 xl:mt-0">
          
          {/* Left Column (Info) */}
          <motion.div 
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex-1 flex flex-col justify-center text-center xl:text-left mb-10 xl:mb-0"
          >
            <h2 className="h2 mb-6">
              Get in <span className="text-accent">touch.</span>
            </h2>
            <p className="max-w-[400px] mx-auto xl:mx-0 mb-10 text-white/80 font-light leading-relaxed">
              I am currently open to graduate engineering roles and exciting infrastructure projects. Let's discuss how we can build a sustainable future together.
            </p>
            
            <div className="flex flex-col gap-y-6 mx-auto xl:mx-0 items-center xl:items-start">
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-accent text-xl">
                  <HiOutlineEnvelope />
                </div>
                <div className="text-white/80 text-lg font-light">contact@example.com</div>
              </div>
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-amber text-xl">
                  <HiOutlineMapPin />
                </div>
                <div className="text-white/80 text-lg font-light">Pune, Maharashtra</div>
              </div>
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-accent text-xl">
                  <RiLinkedinLine />
                </div>
                <div className="text-white/80 text-lg font-light">linkedin.com/in/atulkshirsagar</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (CTA Card) */}
          <motion.div 
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex-1 w-full max-w-[700px] relative z-10"
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 sm:p-14 flex flex-col items-center justify-center text-center gap-6 w-full mx-auto shadow-2xl h-full min-h-[400px]">
              
              <div className="text-7xl mb-2 text-white/20">
                <HiOutlineEnvelope />
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-semibold text-white">Start a Conversation</h3>
              <p className="text-white/60 font-light mb-6">Skip the form. Click below to open your email client and message me directly.</p>
              
              <Link
                href="mailto:contact@example.com"
                className="h-[56px] rounded-full border border-white/30 px-10 transition-all duration-300 flex items-center justify-center hover:border-accent hover:bg-accent/10 group bg-white/5"
              >
                <span className="font-semibold tracking-wider group-hover:text-accent transition-colors duration-300">
                  Email Me Directly
                </span>
                <BsArrowRight className="ml-3 text-xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 group-hover:text-accent" />
              </Link>
              
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
