"use client";
import ".././globals.css";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [loginType, setLoginType] = useState("Adresse e-mail");

  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("E-mail invalide");

  const [searchParams, setSearchParams] = useSearchParams();

  const [hasSignedIn, setHasSignedIn] = useState(searchParams.get("signed_in"));

  const [prevousPage, setPreviousPage] = useState(searchParams.get("previous"));

  const handle_error = (type) => {
    if (type == "Numéro de téléphone") {
      setErrorMessage("Numéro de téléphone invalide");
    } else {
      setErrorMessage("E-mail invalide");
    }
  };

  const normalizePhone = (phone) => {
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

  const phone_error = (phone) => {
    return !/^0[5-7]\d{8}$/.test(normalizePhone(phone));
  };

  const email_error = (mail) => {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.trim());
  };

  const password_error = (pass) => {
    return pass.length < 8;
  };

  const clearError = (field) => {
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
      window.location.href = `${prevousPage}`;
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
          <SignIn></SignIn>
        </div>
      </div>
    </>
  );
}
