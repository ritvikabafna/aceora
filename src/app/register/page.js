"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setNameError("");
    setEmailError("");
    setPasswordError("");
    setFormError("");

    let hasError = false;

    if (!name.trim()) {
      setNameError("Enter your name.");
      hasError = true;
    }

    if (!email.trim()) {
      setEmailError("Enter your email address.");
      hasError = true;
    }

    if (password.length < 8) {
      setPasswordError("Use at least 8 characters for your password.");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (error) {
        switch (error.code) {
          case "USER_ALREADY_EXISTS":
          case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
            setEmailError(
              "This email already has an account. Log in instead, or use a different email."
            );
            break;
          case "INVALID_EMAIL":
            setEmailError("Enter a valid email address.");
            break;
          case "PASSWORD_TOO_SHORT":
            setPasswordError("Use at least 8 characters for your password.");
            break;
          default:
            setFormError(
              error.message || "Could not create your account. Please try again."
            );
        }
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setFormError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-4 pb-16 pt-4">
        <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[44px]">
          Create an account
        </h1>
        <p className="mt-2 text-[17px] text-soft-ink">
          Start practising SDE interviews.
        </p>

        <div className="sheet mt-6 p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {formError ? (
              <p role="alert" className="text-[16px] text-examiner-red">
                {formError}
              </p>
            ) : null}

            <div>
              <label
                htmlFor="name"
                className="block text-[16px] font-semibold text-ink"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "name-error" : undefined}
                placeholder="Asha Verma"
                className={`mt-1.5 min-h-[44px] w-full rounded-[6px] border bg-sheet px-3.5 py-2.5 text-[17px] text-ink placeholder:text-soft-ink/60 ${
                  nameError ? "border-examiner-red" : "border-edge"
                }`}
              />
              {nameError ? (
                <p
                  id="name-error"
                  role="alert"
                  className="mt-1.5 text-[16px] text-examiner-red"
                >
                  {nameError}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[16px] font-semibold text-ink"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "email-error" : undefined}
                placeholder="asha@example.com"
                className={`mt-1.5 min-h-[44px] w-full rounded-[6px] border bg-sheet px-3.5 py-2.5 text-[17px] text-ink placeholder:text-soft-ink/60 ${
                  emailError ? "border-examiner-red" : "border-edge"
                }`}
              />
              {emailError ? (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-1.5 text-[16px] text-examiner-red"
                >
                  {emailError}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[16px] font-semibold text-ink"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? "password-error" : undefined}
                placeholder="At least 8 characters"
                className={`mt-1.5 min-h-[44px] w-full rounded-[6px] border bg-sheet px-3.5 py-2.5 text-[17px] text-ink placeholder:text-soft-ink/60 ${
                  passwordError ? "border-examiner-red" : "border-edge"
                }`}
              />
              {passwordError ? (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-1.5 text-[16px] text-examiner-red"
                >
                  {passwordError}
                </p>
              ) : null}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Creating account..." : "Create account"}
            </Button>
          </form>
        </div>

        <p className="mt-5 text-[16px] text-soft-ink">
          Already have an account?{" "}
          <Link
            href="/login"
            className="inline-flex min-h-[44px] items-center font-medium text-pen-blue underline"
          >
            Log in
          </Link>
        </p>
      </main>
    </div>
  );
}
