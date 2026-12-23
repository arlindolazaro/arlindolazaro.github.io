import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const SocialLinks = () => (
  <div className="flex gap-3">
    {[
      { href: 'https://www.linkedin.com/in/arlindo-lázaro-974932267/', icon: <FaLinkedin />, label: 'LinkedIn' },
      { href: 'https://github.com/arlindolazaro', icon: <FaGithub />, label: 'GitHub' },
    ].map((item, i) => (
      <motion.a
        key={i}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -4, scale: 1.05 }}
        className="w-10 sm:w-11 h-10 sm:h-11 flex items-center justify-center rounded-xl
                   bg-[var(--surface)] border border-[var(--border)]
                   text-[var(--muted)] hover:text-[var(--on-accent)] hover:bg-[var(--lime)] hover:border-[var(--lime)]
                   transition-all duration-300 text-lg sm:text-xl"
        aria-label={item.label}
      >
        {item.icon}
      </motion.a>
    ))}
  </div>
);

export default SocialLinks;