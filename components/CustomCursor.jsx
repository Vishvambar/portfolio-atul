import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      if (!isVisible) setIsVisible(true);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", updateMousePosition);
    document.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (typeof window !== "undefined" && window.innerWidth < 768) return null; // Hide on mobile

  const variants = {
    default: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      opacity: isVisible ? 0.7 : 0,
      transition: {
        type: "spring",
        mass: 0.1,
        stiffness: 400,
        damping: 25,
        opacity: { duration: 0.2 }
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      animate="default"
      className="fixed top-0 left-0 w-10 h-10 rounded-full bg-accent pointer-events-none z-[9999] blur-[15px] mix-blend-screen will-change-transform hidden md:block"
    />
  );
};

export default CustomCursor;
