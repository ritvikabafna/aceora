import Link from "next/link";
import Header from "@/components/Header";
import Button from "@/components/Button";

const STEPS = [
  {
    title: "1. Answer",
    text: "Five questions with follow-ups. No scores or hints until you finish.",
  },
  {
    title: "2. Read the marks",
    text: "Your weak line is highlighted, with the reason beside it.",
  },
  {
    title: "3. Answer again",
    text: "Use a hint and improve it. You get two more tries.",
  },
  {
    title: "4. Prove it",
    text: "Take one new question on the same idea, without hints.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Header>
        <Link
          href="/login"
          className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-pen-blue hover:underline"
        >
          Log in
        </Link>
      </Header>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pb-16 pt-6 sm:px-8 sm:pt-12">
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[56px]">
              Ace every round.
              <br />
              Own your future.
            </h1>
            <p className="mt-5 max-w-lg text-[18px] text-soft-ink">
              Practise SDE interviews, see exactly which line of your answer was
              weak, then answer it again.
            </p>
            <div className="mt-7">
              <Button href="/dashboard">Start practising</Button>
            </div>
          </div>

          <div className="sheet overflow-hidden">
            <div className="border-b border-rule px-5 py-4 sm:px-6">
              <p className="text-[18px] font-bold text-ink">
                What is normalization in DBMS?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1.65fr_1fr]">
              <div className="divide-y divide-rule text-[17px] leading-[1.7] text-ink">
                <p className="px-5 py-2.5 sm:px-6">
                  Normalization is the process of
                </p>
                <p className="px-5 py-2.5 sm:px-6">
                  organizing data in tables. We do it{" "}
                  <mark className="bg-marker px-1 py-0.5 text-ink">
                    so that
                  </mark>
                </p>
                <p className="px-5 py-2.5 sm:px-6">
                  <mark className="bg-marker px-1 py-0.5 text-ink">
                    the database is good and faster
                  </mark>
                  . There
                </p>
                <p className="px-5 py-2.5 sm:px-6">are 1NF, 2NF and 3NF.</p>
              </div>

              <div className="flex items-center border-t border-margin px-5 py-4 sm:border-l sm:border-t-0 sm:px-5">
                <p className="font-note text-[19px] leading-[1.35] text-examiner-red">
                  Too vague. Which problem does it solve?
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <h2 className="text-[26px] font-bold text-ink sm:text-[28px]">
            How a practice round works
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.title} className="border-t-2 border-ink pt-4">
                <h3 className="text-[18px] font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-[16px] text-soft-ink">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
