import Link from "next/link";
import { useState, useEffect } from "react";

import {
  RiLinkedinFill,
  RiGithubFill,
  RiMailFill,
  RiWhatsappFill,
} from "react-icons/ri";

const defaultSocials = {
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  email: "kshirsagaratul1604@gmail.com",
  whatsapp: "1234567890",
};

const Socials = () => {
  const [socials, setSocials] = useState(defaultSocials);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        if (data.socials) {
          setSocials(data.socials);
        }
        setIsLoaded(true);
      })
      .catch(() => setIsLoaded(true));
  }, []);

  const socialData = [
    {
      name: "LinkedIn",
      link: socials.linkedin,
      Icon: RiLinkedinFill,
      color: "text-[#0A66C2]",
    },
    {
      name: "Github",
      link: socials.github,
      Icon: RiGithubFill,
      color: "text-white",
    },
    {
      name: "Mail",
      link: `mailto:${socials.email}`,
      Icon: RiMailFill,
      color: "text-[#EA4335]",
    },
    {
      name: "WhatsApp",
      link: `https://wa.me/${socials.whatsapp}`,
      Icon: RiWhatsappFill,
      color: "text-[#25D366]",
    },
  ];

  return (
    <div className={`flex items-center gap-x-2 sm:gap-x-4 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-40 animate-pulse'}`}>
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

