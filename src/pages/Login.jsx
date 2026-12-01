import "../Index.css";
import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";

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
          <Link to="/" className="nav-link">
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
          <form>
            <div className="field">
              <label>Je me connecte avec</label>
              <div
                className="selection"
                role="group"
                aria-label="Type de compte"
              >
                <button
                  type="button"
                  aria-pressed={loginType === "Adresse e-mail"}
                  onClick={() => {
                    setLoginType("Adresse e-mail");
                    handle_error("Adresse e-mail");
                    if (loginType != "Adresse e-mail") {
                      setErrors({});
                    }
                  }}
                >
                  Adresse e-mail
                </button>
                <button
                  type="button"
                  aria-pressed={loginType === "Numéro de téléphone"}
                  onClick={() => {
                    setLoginType("Numéro de téléphone");
                    handle_error("Numéro de téléphone");
                    if (loginType != "Numéro de téléphone") {
                      setErrors({});
                    }
                  }}
                >
                  Numéro de téléphone
                </button>
              </div>
            </div>
            <div className="field">
              <label>{loginType}</label>
              <input
                type="text"
                value={identifier}
                placeholder={
                  loginType == "Numéro de téléphone"
                    ? "06 12 34 56 78"
                    : "adresse@exemple.com"
                }
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  clearError("identifier");
                }}
                onKeyDown={(e) => {
                  if (e.key == "Enter") handleSubmit();
                }}
              />
              {errors.identifier && <p className="error">{errorMessage}</p>}
            </div>
            <div className="field">
              <label>Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearError("password");
                }}
                onKeyDown={(e) => {
                  if (e.key == "Enter") handleSubmit();
                }}
              />
              {errors.password && <p className="error">8 caractères minimum</p>}
            </div>
            <div
              style={{
                display: "flex",
                width: 100 + "%",
                justifyContent: "space-between",
              }}
            >
              <Link to="/forgot-password" className="nav-link">
                <p>Mot de passe oublié ?</p>
              </Link>
              <Link to="/sign-in " className="nav-link">
                <p>Pas de compte ?</p>
              </Link>
            </div>
            <button type="button" onClick={handleSubmit}>
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
