import Link from "next/link";
import { usePathname } from "next/navigation";

// icons
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineViewColumns,
  HiOutlineRectangleGroup,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineEnvelope,
} from "react-icons/hi2";

// nav data
export const navData = [
  { name: "home", path: "/", Icon: HiOutlineHome },
  { name: "about", path: "/about", Icon: HiOutlineUser },
  { name: "work", path: "/work", Icon: HiOutlineViewColumns },
  {
    name: "contact",
    path: "/contact",
    Icon: HiOutlineEnvelope,
  },
];

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center xl:justify-center gap-y-4 fixed h-max bottom-0 mt-auto xl:right-[4%] z-50 top-0 w-full xl:w-20 xl:max-w-md xl:h-screen">
      <div className="flex w-full xl:flex-col items-center justify-between xl:justify-center gap-y-12 px-4 md:px-40 xl:px-0 h-[80px] xl:h-max py-10 bg-white/5 backdrop-blur-md border border-white/10 text-3xl xl:rounded-full">
        {navData.map((link, i) => {
          const isActive = link.path === pathname;
          return (
            <Link
              className="relative flex items-center group transition-all duration-300"
              href={link.path}
              key={i}
            >
              {/* tooltip */}
              <div
                role="tooltip"
                className="absolute pr-14 right-0 hidden xl:group-hover:flex"
              >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 relative flex text-white items-center p-[8px] px-3 rounded-md">
                  <div className="text-[10px] leading-none font-semibold uppercase tracking-widest">
                    {link.name}
                  </div>
                </div>
              </div>

              {/* active indicator */}
              <div className="absolute -left-2 xl:-left-4 flex items-center justify-center transition-all duration-300">
                 <div className={`w-[4px] h-[4px] rounded-full bg-accent transition-all duration-300 ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
              </div>

              {/* icon */}
              <div className={`transition-all duration-300 group-hover:-translate-x-1 group-hover:text-accent group-hover:drop-shadow-[0_0_8px_rgba(241,48,36,0.6)] ${isActive ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]' : 'text-white/40'}`}>
                <link.Icon aria-hidden />
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;
