import Link from "next/link";

import {
  RiLinkedinFill,
  RiGithubFill,
  RiMailFill,
  RiWhatsappFill,
} from "react-icons/ri";

export const socialData = [
  {
    name: "LinkedIn",
    link: "https://linkedin.com",
    Icon: RiLinkedinFill,
    color: "text-[#0A66C2]",
  },
  {
    name: "Github",
    link: "https://github.com",
    Icon: RiGithubFill,
    color: "text-white",
  },
  {
    name: "Mail",
    link: "mailto:kshirsagaratul1604@gmail.com",
    Icon: RiMailFill,
    color: "text-[#EA4335]",
  },
  {
    name: "WhatsApp",
    link: "https://wa.me/1234567890",
    Icon: RiWhatsappFill,
    color: "text-[#25D366]",
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-2 sm:gap-x-4 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-center p-1 sm:p-2 rounded-full hover:bg-white/10 transition-all duration-300 group"
        >
          <social.Icon className={`text-2xl sm:text-3xl ${social.color} group-hover:scale-110 transition-transform duration-300 drop-shadow-md`} aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
