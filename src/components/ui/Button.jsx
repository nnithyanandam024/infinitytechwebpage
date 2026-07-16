import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon
}) {
  const baseStyle = "inline-flex items-center justify-center font-sans font-bold text-sm rounded-button transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover shadow-soft hover:shadow-hover",
    secondary: "border border-border text-navy bg-white hover:bg-primary-tint hover:border-primary hover:text-primary shadow-sm",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-soft",
  };

  const currentVariant = variants[variant] || variants.primary;

  return (
    <motion.button
      whileHover={disabled ? {} : { y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${currentVariant} ${className}`}
    >
      {children}
      {Icon && <Icon className="w-4 h-4 ml-2 transition-transform duration-200" />}
    </motion.button>
  );
}
