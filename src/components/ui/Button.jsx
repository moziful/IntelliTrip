import React from "react";

export default function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary:
      "bg-violet-600 hover:bg-violet-700 text-white dark:bg-violet-600 dark:hover:bg-violet-500 shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 px-5 py-2.5",
    secondary:
      "bg-violet-100 hover:bg-violet-200/80 text-violet-700 dark:bg-violet-900/40 dark:hover:bg-violet-900/70 dark:text-violet-300 px-5 py-2.5",
    outline:
      "border border-violet-200 dark:border-violet-800 text-violet-850 hover:bg-violet-50 dark:text-violet-200 dark:hover:bg-violet-900/40 px-5 py-2.5",
    ghost:
      "text-violet-800/80 hover:text-violet-600 hover:bg-violet-100/30 dark:text-violet-200/80 dark:hover:text-violet-300 dark:hover:bg-violet-900/20 px-3 py-2",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
