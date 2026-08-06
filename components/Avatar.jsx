import Image from "next/image";
import { motion } from "framer-motion";

const Avatar = () => {
  return (
    <motion.div 
      className="hidden xl:flex xl:max-w-none pointer-events-none select-none"
      animate={{ y: [0, -20, 0] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
    >
      <Image
        src="/civil_3d_building.png"
        alt="avatar"
        width={800}
        height={800}
        className="translate-z-0 w-full h-full"
      />
    </motion.div>
  );
};

export default Avatar;
