import { MailIcon } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export const EMAIL = "emmanuelgerr@gmail.com";

export const CONTACT_DATA = {
  actions: [
    {
      href: null,
      icon: MailIcon,
      label: "copyEmail",
      type: "copy" as const,
    },
  ],
  social: {
    Facebook: {
      name: "facebook",
      url: "https://www.facebook.com/profile.php?id=100010054865787",
      icon: FaFacebook,
    },
    Instagram: {
      name: "instagram",
      url: "https://www.instagram.com/emmanuel_gerz/",
      icon: FaInstagram,
    },
    LinkedIn: {
      name: "linkedIn",
      url: "https://www.linkedin.com/in/emmanuel-cruz-dev/",
      icon: FaLinkedin,
    },
    Email: {
      name: "sendEmail",
      url: `mailto:${EMAIL}`,
      icon: FaPaperPlane,
    },
  },
};
