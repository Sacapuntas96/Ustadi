"use client";

import Link from "next/link";
import { Suspense, useState, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

const MIN_AGE = 16;

const years_ago = (years: number) => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toLocaleDateString("en-CA");
};

const MAX_BIRTH = years_ago(MIN_AGE);
const MIN_BIRTH = years_ago(100);

const name_error = (name: string) => {
  const n = name.trim();

return (
    n.length < 2 ||
    n.length > 50 ||
    !/^[\p{L}][\p{L}\s'-]*$/u.test(n) ||
    /(.)\1{2,}/.test(n)
  );
};

const normalizePhone: (phone: string) => string = (phone: string) => {
  let p = phone.replace(/[\s.-]/g, "");

  if (p.startsWith("+212")) {
    p = "0" + p.slice(4);
  } else if (p.startsWith("00212")) {
    p = "0" + p.slice(5);
  } else if (p.startsWith("212")) {
    p = "0" + p.slice(3);
  }

  return p;
};

const phone_error = (phone: string) => {
  return !/^0[5-7]\d{8}$/.test(normalizePhone(phone));
};

const email_error = (mail: string) => {
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.trim());
};

const password_error = (pass: string) => {
  return pass.length < 8 || !/\d/.test(pass) || !/[A-Za-z]/.test(pass);
};

const birth_date_error = (value: string) => {
  return !value || value > MAX_BIRTH || value < MIN_BIRTH;
};

type FormErrors = {
  first_name?: boolean;
  last_name?: boolean;
  birth_date?: boolean;
  phone?: boolean;
  email?: boolean;
  password?: boolean;
  confirm?: boolean;
};

function SigninContent() {
  const router = useRouter();
  const passed_type = useSearchParams()?.get("type");

  const [role, setRole] = useState(
    passed_type === "tutor" ? "tutor" : "student",
  );
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordconfirm, setPasswordConfirm] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    const newErrors: FormErrors = {
      first_name: name_error(first_name),
      last_name: name_error(last_name),
      birth_date: birth_date_error(birthDate),
      phone:phone_error(phoneNumber),
      email: email_error(email),
      password: password_error(password),
      confirm: password !== passwordconfirm,
    };

    e.preventDefault();

    setErrors(newErrors);
    setAuthError(null);

    if (Object.values(newErrors).includes(true)) return;

    setSubmitting(true);

    try{
      setAuthError("");
        const { data, error: signUpError } = await authClient.signUp.email({
        name: `${first_name.trim()} ${last_name.trim()}`,
        email: email.trim(),
        password,
      });

      if (signUpError) {
        setSubmitting(false);
        setAuthError("Impossible de créer le compte. Veuillez vérifier vos informations et réessayer.");
        return;
      }

      if (data?.user?.id) {
        const profileRes = await fetch("/api/sign-up", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: data.user.id,
            role: role,
            firstName: first_name.trim(),
            email: email,
            lastName: last_name.trim(),
            birthDate,
            phoneNumber: phoneNumber.trim()
              ? normalizePhone(phoneNumber)
              : null,
          }),
        });
        
        if (!profileRes.ok) {
          setSubmitting(false);
          setAuthError("Votre compte a été créé, mais les informations du profil n'ont pas pu être enregistrées.");
          return;
        }
      }

      setSubmitting(false);
      router.push("/auth/login?signed_in=true");
      router.refresh();
    }
    catch {
      setSubmitting(false); 
      setAuthError("Un compte existe déjà avec cette adresse e-mail. Essayez de vous connecter.");
    }
  };

  return (
    <div className="container">
      <div className="landscape">
        <Link href="/" className="nav-link">
          <h1>
            Ustadi<span>.</span>
          </h1>
        </Link>
      </div>
      <div className="filler">
        <form onSubmit={handleSubmit} noValidate>
          <div className="selection" role="group" aria-label="Type de compte">
            <button
              type="button"
              aria-pressed={role === "student"}
              onClick={() => setRole("student")}
            >
              Élève
            </button>
            <button
              type="button"
              aria-pressed={role === "tutor"}
              onClick={() => setRole("tutor")}
            >
              Professeur
            </button>
          </div>

          <div>
            <div className="field">
              <label htmlFor="first_name">Prénom</label>
              <input
                id="first_name"
                type="text"
                value={first_name}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              {errors.first_name && <p className="error">Prénom invalide</p>}
            </div>

            <div className="field">
              <label htmlFor="last_name">Nom</label>
              <input
                id="last_name"
                type="text"
                value={last_name}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
              {errors.last_name && <p className="error">Nom invalide</p>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="birth_date">Date de naissance</label>
            <input
              id="birth_date"
              type="date"
              min={MIN_BIRTH}
              max={MAX_BIRTH}
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              required
            />
            {errors.birth_date && (
              <p className="error">
                Doit être entre {MIN_AGE} et 100 ans
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="phone">
              Numéro de téléphone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="06 12 34 56 78"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
            {errors.phone && <p className="error">Numéro de téléphone invalide</p>}
          </div>

          <div className="field">
            <label htmlFor="email">Adresse e-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {errors.email && <p className="error">Adresse e-mail invalide</p>}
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
                Le mot de passe doit contenir au moins 8 caractères, dont une lettre et un chiffre.
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="password_confirm">Confirmer le mot de passe</label>
            <input
              id="password_confirm"
              type="password"
              value={passwordconfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
            />
            {errors.confirm && <p className="error">Les deux mots de passe ne sont pas similaires</p>}
          </div>

          {authError && <p className="error">{authError}</p>}

          <button type="submit" disabled={submitting}>
            {submitting ? "Création du compte..." : "Créer un compte"}
          </button>

          <Link href="/auth/login" className="nav-link">
            <p>Tu as déjà un compte ? Connecte-toi</p>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default function Signin() {
  return (
    <Suspense
      fallback={
        <div className="container">
          <div className="filler">
            <div className="loader" />
          </div>
        </div>
      }
    >
      <SigninContent />
    </Suspense>
  );
}