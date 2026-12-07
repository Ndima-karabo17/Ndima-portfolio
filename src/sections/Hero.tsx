import SocialLinks from "../components/ui/SocialLinks";
import Profile from "../assets/images/profile.jpeg";
import { fadeInUp } from "../animations/variants";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

const primaryBtn =
  "rounded-lg bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-hover";
const secondaryBtn =
  "rounded-lg border border-line px-6 py-3 font-medium text-fg transition hover:border-accent hover:text-accent-text";

const Hero = () => {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-5rem)] items-center"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div variants={fadeInUp} initial="hidden" animate="visible">
          <p className="font-medium text-accent-text">Hi, I'm</p>

          <h1 className="mt-4 text-5xl font-extrabold text-fg md:text-7xl">
            {firstName} <br /> {rest.join(" ")}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-accent-text md:text-3xl">
            {profile.role}
          </p>
          <p className="mt-1 text-fg">{profile.stack}</p>

          <p className="mt-6 max-w-xl text-lg text-muted">{profile.summary}</p>

          <p className="mt-3 text-sm text-subtle">
            Open to {profile.openTo} · {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className={primaryBtn}>
              View Projects
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryBtn}
            >
              Download CV
            </a>
            <a href="#contact" className={secondaryBtn}>
              Contact Me
            </a>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </motion.div>

        <div className="flex justify-center">
          <img
            src={Profile}
            alt={`Portrait of ${profile.name}`}
            width={320}
            height={320}
            className="h-64 w-64 rounded-full object-cover ring-4 ring-accent-soft md:h-80 md:w-80"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;