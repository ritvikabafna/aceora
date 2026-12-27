import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Header from "@/components/Header";
import Button from "@/components/Button";
import LogoutButton from "./logout-button";

const CATEGORIES = [
  {
    name: "DBMS",
    summary: "Keys, joins, normalization, transactions",
    selected: true,
  },
  {
    name: "OOP",
    summary: "Classes, inheritance, polymorphism",
    selected: false,
  },
  {
    name: "My projects",
    summary: "Questions about the work on your resume",
    selected: false,
  },
];

const DIFFICULTIES = [
  { label: "Easy", selected: false },
  { label: "Medium", selected: true },
  { label: "Hard", selected: false },
];

async function DashboardSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 flex-col">
      <Header>
        <span className="text-[16px] text-soft-ink">{session.user.name}</span>
        <LogoutButton />
      </Header>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pb-16 pt-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.45fr_1fr]">
          <section className="sheet p-6 sm:p-10">
            <h1 className="text-[32px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[38px]">
              Start an interview
            </h1>

            <div className="mt-6">
              <p className="text-[16px] font-semibold text-ink">
                What do you want to practise?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CATEGORIES.map((category) => (
                  <div
                    key={category.name}
                    className={`rounded-[6px] p-4 ${
                      category.selected
                        ? "border-2 border-pen-blue bg-[#EDF2FC]"
                        : "border border-edge bg-sheet"
                    }`}
                  >
                    <p className="text-[17px] font-bold text-ink">
                      {category.name}
                    </p>
                    <p className="mt-1.5 text-[16px] leading-[1.4] text-soft-ink">
                      {category.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[16px] font-semibold text-ink">How hard?</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {DIFFICULTIES.map((level) => (
                  <span
                    key={level.label}
                    className={`inline-flex min-h-[44px] items-center rounded-[6px] px-5 text-[16px] font-medium text-ink ${
                      level.selected
                        ? "border-2 border-pen-blue bg-[#EDF2FC]"
                        : "border border-edge bg-sheet"
                    }`}
                  >
                    {level.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button disabled>Start interview</Button>
              <p className="text-[16px] text-soft-ink">
                Interview practice is coming next.
              </p>
            </div>
          </section>

          <aside className="space-y-8 pt-1">
            <section>
              <h2 className="text-[22px] font-bold text-ink">
                Your interviews
              </h2>
              <p className="mt-3 text-[16px] text-soft-ink">
                No interviews yet. Start your first one.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-bold text-ink">Weakest topic</h2>
              <p className="mt-3 text-[16px] text-soft-ink">
                Finish an interview to see which topic to practise next.
              </p>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-8 sm:px-8">
            <p className="text-[17px] text-soft-ink">
              Checking your session...
            </p>
          </main>
        </div>
      }
    >
      <DashboardSession />
    </Suspense>
  );
}
