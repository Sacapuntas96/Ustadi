"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

function ContactContent() {
  const pathname = usePathname();
  const search = useSearchParams();

  const [review, setReview] = useState(search?.get("content") ?? "");
  const [messageError, setMessageError] = useState(false);

  const success = search ? search.get("success") : false;

  const { data: session, isPending } = authClient.useSession();

  const router = useRouter();

  return (
    <>
      <div className="header">
        <Link href={"/"}></Link>
        <div className="button-container">
          <Link href={"/"} className="nav-link">
            <button>
              <p>Accueil</p>
            </button>
          </Link>
          <Link href={"/listing"} className="nav-link">
            <button>
              <p>Annonces</p>
            </button>
          </Link>
          <Link href={"/contact"} className="nav-link">
            <button className="is-active">
              <p>Contact</p>
            </button>
          </Link>
          <Link href={"/get-help"} className="nav-link">
            <button>
              <p>Aide</p>
            </button>
          </Link>
        </div>
        <div className="account">
          {!session?.user && (<>
          <Link href={`/auth/login?previous=${pathname}`} className="nav-link">
            <button className="login">Se connecter</button>
          </Link>
          <Link href={"/auth/sign-up"} className="nav-link">
            <button className="signup">S&apos;inscrire</button>
          </Link>
          </>)}
          {session?.user && (
            <>
              <Link className="nav-link" href="/listing-creation"><button className="login">Poster une annonce</button></Link>
              <button className="profile"></button>
            </>
          )}
        </div>
      </div>
      <main className="contact-content">
        {success && (
          <div className="signing-confirmation">
            <p>Votre avis a été envoyé avec succès</p>
          </div>
        )}
        <section className="contact-container">
          <p className="contact-eyebrow">Contact</p>
          <h1>Contactez nous</h1>
          <p className="contact-intro">
            Une question, une suggestion ? Dites-nous ce que vous pensez
            d&apos;Ustadi, nous lisons chaque message.
          </p>

          <Suspense fallback={<p>Chargement...</p>}>
            <form
              className="contact-form"
              action={"/"}
              onSubmit={(e) => {
                if (review.length >= 15) {
                  fetch(`/api/reviews?content=${review}`);
                  setMessageError(false);
                  router.push("/contact?success=true");
                  e.preventDefault();
                } else {
                  setMessageError(true);
                }
                e.preventDefault();
              }}
            >
              <label htmlFor="contact-review">Donnez votre avis</label>
              <textarea
                id="contact-review"
                rows={5}
                maxLength={500}
                placeholder="Donnez votre avis…"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                style={{ resize: "none" }}
              />
              {messageError && (
                <p className="error">
                  L&apos;avis doit faire au moins 15 caractères
                </p>
              )}
              <div className="contact-actions">
                <span className="contact-count">{review.length} / 500</span>
                <button type="submit" className="contact-submit">
                  Envoyer
                </button>
              </div>
            </form>
          </Suspense>
        </section>
      </main>
      <div className="footer">
        <div className="footer-top">
          <div className="first-container">
            <h1>
              Ustadi<span>.</span>
            </h1>
            <p className="footer-tagline">
              Trouve le bon professeur pour chaque matière, au bon prix.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h2>Assistance</h2>
              <Link href={"/get-help"} className="nav-link">
                <button>Obtenir de l&apos;aide</button>
              </Link>
              <button>Comment ça marche</button>
            </div>
            <div className="footer-column">
              <h2>Mentions légales</h2>
              <Link href="/privacy-policy" className="nav-link">
                <button>Politique de confidentialité</button>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ustadi. Tous droits réservés.</span>
          <span>Fabriqué au Maroc 🇲🇦</span>
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <ContactContent />
    </Suspense>
  );
}
