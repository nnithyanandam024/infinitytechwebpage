import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  animate = true,
  onClick,
  hoverScale = true,
}) {
  const baseStyle = "bg-white border border-border rounded-card p-6 md:p-8 shadow-soft transition-all duration-300";
  const hoverStyle = animate ? "hover:shadow-hover hover:border-slate-300" : "";
  const cursorStyle = onClick ? "cursor-pointer" : "";

  if (animate) {
    return (
      <motion.div
        onClick={onClick}
        whileHover={hoverScale ? { y: -6 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`${baseStyle} ${hoverStyle} ${cursorStyle} ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`${baseStyle} ${hoverStyle} ${cursorStyle} ${className}`}
    >
      {children}
    </div>
  );
}
