import { profile } from "../../data/profile";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 py-6 text-center text-slate-400">
      &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
};

export default Footer;