"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

interface errors {
  identifier?: boolean;
  password?: boolean;
}

function LoginContent() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [loginType, setLoginType] = useState("Adresse e-mail");

  const [errors, setErrors] = useState<errors>({});
  const [errorMessage, setErrorMessage] = useState("E-mail invalide");

  const [hasSignedIn, setHasSignedIn] = useState(
    useSearchParams()?.get("signed_in") || "",
  );

  const [prevousPage, setPreviousPage] = useState(
    useSearchParams()?.get("previous") || "",
  );

  const handle_error = (type: string) => {
    if (type == "Numéro de téléphone") {
      setErrorMessage("Numéro de téléphone invalide");
    } else {
      setErrorMessage("E-mail invalide");
    }
  };

  const normalizePhone = (phone: string) => {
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
    return pass.length < 8;
  };

  const clearError = (field: keyof errors) => {
    setErrors({ ...errors, [field]: false });
  };

  const handleSubmit = () => {
    const newErrors = {
      identifier:
        loginType == "Numéro de téléphone"
          ? phone_error(identifier)
          : email_error(identifier),
      password: password_error(password),
    };
    setErrors(newErrors);

    if (!Object.values(newErrors).some((element) => element == true)) {
      router.push(prevousPage);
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
          {hasSignedIn && (
            <div className="signing-confirmation">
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
