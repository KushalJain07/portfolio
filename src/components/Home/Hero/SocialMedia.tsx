import SocialCard from "./SocialCard";
import InstagramIcon from "@app/assets/social/instagram.svg?react";
import LinkedinIcon from "@app/assets/social/linkedin.svg?react";
import GmailIcon from "@app/assets/social/gmail.svg?react";
import GitHubIcon from "@app/assets/social/github.svg?react";

const socialLinks = [
  {
    path: "https://www.linkedin.com/in/kushal-jain-b25698291/",
    icon: LinkedinIcon,
    label: "LinkedIn"
  },
  {
    path: "https://github.com/KushalJain07",
    icon: GitHubIcon,
    label: "GitHub"
  },
  {
    path: "https://www.instagram.com/kushalagainsttheworld",
    icon: InstagramIcon,
    label: "Instagram"
  },
  {
    path: "https://mail.google.com/mail/?view=cm&fs=1&to=jainkushal785%40gmail.com",
    icon: GmailIcon,
    label: "Email"
  }
];

const iconStyles = "group-hover:fill-primary-white h-5 w-5 md:h-10 md:w-10";

export default function SocialMedia() {
  return (
    <div className="flex gap-6 text-black">
      {socialLinks.map(({ path, icon: Icon, label }) => (
        <SocialCard key={path} path={path} aria-label={label}>
          <Icon className={iconStyles} />
        </SocialCard>
      ))}
    </div>
  );
}
