import Link from "next/link";

export default function Header({ children }) {
  return (
    <header className="w-full">
      <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-[18px] font-extrabold tracking-wide text-ink"
        >
          ACEORA
        </Link>
        {children ? (
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
