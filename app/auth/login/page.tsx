"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

interface errors {
  email?: boolean;
  password?: boolean;
  confirm?: boolean;
}

export function LoginContent() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<errors>({});
  const [authError, setAuthError] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [role, setRole] = useState("student");

  const hasSignedUp = useSearchParams()?.get("signed_in") || "";

  const prevousPage = useSearchParams()?.get("previous") || "/";

  const email_error = (mail: string) => {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.trim());
  };

  const password_error = (pass: string) => {
    return pass.length < 8;
  };

  const clearError = () => {
    setErrors({
      email: false,
      password: false,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError("");
    clearError();
    const newErrors = {
      email: email_error(email),
      password: password_error(password),
    };
    setErrors(newErrors);

    if (!Object.values(newErrors).some((element) => element == true)) {
      setSubmitting(true);
      try {
        const { data, error } = await authClient.signIn.email({
          email: email.trim(),
          password,
          rememberMe: true,
        });

        if (error) {
          setAuthError(error.message || "Identifiants incorrectes");
          setSubmitting(false);
          return;
        }

        router.push(prevousPage);
        router.refresh();
      } catch (err) {
        setAuthError("Identifiants incorrectes");
        setSubmitting(false);
      }
    }
  };

  return (
    <>
      <div className="container">
        <div className="landscape">
          <Link href="/" className="nav-link">
            <h1>
              Ustadi<span>.</span>
            </h1>
          </Link>
        </div>
        <div className="filler">
          <form onSubmit={(e) => handleSubmit(e)} noValidate>
            <div className="selection" role="group" aria-label="Role">
              <button
                type="button"
                aria-pressed={role === "student"}
                onClick={() => setRole("student")}
              >
                Étudiant
              </button>
              <button
                type="button"
                aria-pressed={role === "tutor"}
                onClick={() => setRole("tutor")}
              >
                Tuteur
              </button>
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errors.email && (
                <p className="error">Addresse E-mail invalide</p>
              )}
            </div>

            <div className="field">
              <label htmlFor="password">Mot de passe</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {errors.password && (
                <p className="error">
                  Mot de passe doit contenir au moins 8 caractères
                </p>
              )}
            </div>

            {authError && <p className="error">{authError}</p>}

            <button type="submit" disabled={submitting}>
              {submitting ? "Connexion..." : "Se connecter"}
            </button>
            <Link href={"/auth/sign-up"} className="nav-link"><p>Tu n&apos;as pas encore de compte ?</p></Link>
          </form>
          {hasSignedUp && (
            <div className="signup-confirmation">
              <p>Votre compte a été créé avec succès</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <LoginContent />
    </Suspense>
  );
}
