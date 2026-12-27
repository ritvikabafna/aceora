import Link from "next/link";

const BASE_CLASSES =
  "inline-flex min-h-[44px] items-center justify-center rounded-[6px] px-6 py-2.5 text-[16px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES = {
  primary: "bg-pen-blue text-white hover:bg-[#1D39A8]",
  secondary: "border border-edge bg-sheet text-ink hover:bg-desk/60",
};

export default function Button({
  href,
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...props
}) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
