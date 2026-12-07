import { profile } from "../../data/profile";

const Footer = () => {
  return (
    <footer className="border-t border-line py-6 text-center text-muted">
      &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
};

export default Footer;