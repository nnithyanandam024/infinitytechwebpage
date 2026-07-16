export default function Badge({
  children,
  variant = 'primary',
  className = ''
}) {
  const baseStyle = "inline-flex items-center px-4 py-1.5 rounded-full font-sans font-bold text-xs tracking-wider uppercase";
  
  const variants = {
    primary: "bg-primary-tint text-primary",
    success: "bg-green-50 text-success border border-green-100",
    neutral: "bg-slate-100 text-slate-600 border border-slate-200",
    dark: "bg-navy-light text-white",
  };

  const currentVariant = variants[variant] || variants.primary;

  return (
    <span className={`${baseStyle} ${currentVariant} ${className}`}>
      {children}
    </span>
  );
}
