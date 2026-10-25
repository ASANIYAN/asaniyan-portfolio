import React from "react";
import { cn } from "@/lib/utils";

type MonoButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

const MonoButton: React.FC<MonoButtonProps> = ({
  children,
  variant = "primary",
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  disabled = false,
  className,
}) => {
  const baseStyles =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3.5 text-[15px] font-semibold tracking-[-0.5px] transition-transform duration-300 active:scale-[0.97] cursor-pointer select-none";

  const variantStyles = {
    primary: "bg-black text-white",
    secondary: "bg-[#222222] text-white",
    light: "bg-white text-black border border-black/10",
  };

  const hoverBgStyles = {
    primary: "bg-[#333333]",
    secondary: "bg-[#444444]",
    light: "bg-[#f5f5f5]",
  };

  const content = (
    <>
      <span
        className={cn(
          "pointer-events-none absolute inset-0 translate-y-full rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0",
          hoverBgStyles[variant]
        )}
      />
      <span className="relative z-10 flex h-[20px] flex-col overflow-hidden leading-[20px]">
        <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
        >
          {children}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        className={cn(baseStyles, variantStyles[variant], className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        baseStyles,
        variantStyles[variant],
        disabled && "opacity-50 pointer-events-none",
        className
      )}
    >
      {content}
    </button>
  );
};

export default MonoButton;
