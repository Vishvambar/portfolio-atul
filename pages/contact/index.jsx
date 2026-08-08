import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import { RiLinkedinLine } from "react-icons/ri";
import Link from "next/link";

import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";
import clientPromise from "../../lib/mongodb";

export async function getServerSideProps() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'main' });

    return {
      props: {
        contactData: JSON.parse(JSON.stringify(data?.contact || null)),
        socialsData: JSON.parse(JSON.stringify(data?.socials || null))
      }
    };
  } catch (e) {
    console.error(e);
    return {
      props: { contactData: null, socialsData: null }
    };
  }
}

const Contact = ({ contactData, socialsData }) => {
  const contact = contactData || {
    description: "I am currently open to graduate engineering roles and exciting infrastructure projects. Let's discuss how we can build a sustainable future together.",
    email: "kshirsagaratul1604@gmail.com",
    location: "Pune, Maharashtra",
    linkedin: "linkedin.com/in/atulkshirsagar",
    availableFor: ["Graduate Engineering Roles", "Civil Infrastructure Projects", "Material Research", "Sustainable Consultation"]
  };
  const email = socialsData?.email || contact.email || "kshirsagaratul1604@gmail.com";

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
              {contact.description}
            </p>
            
            <div className="flex flex-col gap-y-6 mx-auto xl:mx-0 items-center xl:items-start">
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-accent text-xl">
                  <HiOutlineEnvelope />
                </div>
                <div className="text-white/80 text-lg font-light">{email}</div>
              </div>
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-amber text-xl">
                  <HiOutlineMapPin />
                </div>
                <div className="text-white/80 text-lg font-light">{contact.location}</div>
              </div>
              <div className="flex items-center gap-x-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-accent text-xl">
                  <RiLinkedinLine />
                </div>
                <div className="text-white/80 text-lg font-light">{contact.linkedin}</div>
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
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 sm:p-14 flex flex-col items-start justify-center text-left w-full mx-auto shadow-[0_4px_30px_rgba(0,0,0,0.1)] h-full min-h-[400px]">
              
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Currently Available For</h3>
              <p className="text-white/50 font-light mb-6 text-sm">Actively seeking opportunities in the following areas:</p>
              
              <ul className="flex flex-col gap-y-4 mb-10 w-full">
                {(contact.availableFor || []).map((item, i) => (
                  <li key={i} className="flex items-center gap-x-4 text-white/80 font-light text-base sm:text-lg bg-white/5 border border-white/10 p-3 px-5 rounded-xl transition-all duration-300 hover:bg-white/10 hover:-translate-y-1">
                    <div className="w-2.5 h-2.5 bg-accent rounded-full shadow-[0_0_10px_rgba(241,48,36,0.8)]"></div>
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link
                href={`mailto:${email}`}
                className="h-[56px] w-full sm:w-auto rounded-full border border-accent bg-accent/20 px-10 transition-all duration-300 flex items-center justify-center hover:bg-accent hover:shadow-[0_0_20px_rgba(241,48,36,0.5)] group"
              >
                <span className="font-semibold tracking-wider text-white transition-colors duration-300 uppercase text-sm">
                  Let's Talk
                </span>
                <BsArrowRight className="ml-3 text-xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white" />
              </Link>
              
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;

