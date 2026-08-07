import Image from "next/image";
import Link from "next/link";

import Socials from "../components/Socials";

const Header = () => {
  return (
    <header className="absolute z-30 w-full items-center px-16 xl-px-0 xl:h-[90px]">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-y-6 py-8">
          {/* logo */}
          <Link href="/" className="flex flex-col items-center lg:items-start group">
            <h1 className="text-[26px] md:text-[28px] font-sora font-semibold tracking-wide uppercase leading-none group-hover:text-accent transition-colors duration-300">
              Atul Kshirsagar<span className="text-accent group-hover:text-white transition-colors duration-300">.</span>
            </h1>
            <div className="flex items-center gap-x-3 mt-2">
              <span className="text-[9px] md:text-[10px] font-light tracking-[0.25em] text-white/80 uppercase">Civil Engineer</span>
              <span className="w-[3px] h-[3px] bg-accent rounded-full"></span>
              <span className="text-[9px] md:text-[10px] font-light tracking-[0.25em] text-white/80 uppercase">Infrastructure Designer</span>
            </div>
          </Link>

          {/* socials */}
          <Socials />
        </div>
      </div>
    </header>
  );
};

export default Header;
