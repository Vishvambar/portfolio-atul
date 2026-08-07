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
    link: "mailto:contact@example.com",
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
    <div className="flex items-center gap-x-6 text-2xl">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${social.color} hover:scale-110 transition-transform duration-300 drop-shadow-md`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
