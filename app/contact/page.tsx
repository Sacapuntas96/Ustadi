"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";
import { ContactPageSkeleton } from "@/components/Skeletons";

function ContactContent() {
  const pathname = usePathname();
  const search = useSearchParams();

  const [review, setReview] = useState(search?.get("content") ?? "");
  const [messageError, setMessageError] = useState(false);

  const success = search ? search.get("success") : false;

  const { data: session, isPending } = authClient.useSession();
  const { isTutor } = useUserRole(session?.user?.id);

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
          <Link href={"/listings"} className="nav-link">
            <button>
              <p>Annonces</p>
            </button>
          </Link>
          <Link href={"/contact"} className="nav-link">
            <button className="is-active">
              <p>Contact</p>
            </button>
          </Link>
          <Link href={"/help"} className="nav-link">
            <button>
              <p>Aide</p>
            </button>
          </Link>
        </div>
        <div className="account">
          {!session?.user && (<>
          <Link href={`/login?previous=${pathname}`} className="nav-link">
            <button className="login">Se connecter</button>
          </Link>
          <Link href={"/signup"} className="nav-link">
            <button className="signup">S&apos;inscrire</button>
          </Link>
          </>)}
          {session?.user && (
            <>
              {isTutor && (
                <Link className="nav-link" href="/listings/create"><button className="login">Poster une annonce</button></Link>
              )}
              <Link href={`/profile/${session.user.id}`} aria-label="Mon profil">
                <div className="profile"></div>
              </Link>
            </>
          )}
        </div>
      </div>
      <main className="contact-content">
        {success && (
          <div className="signing-confirmation">
            <p>Merci, votre avis a bien été envoyé.</p>
          </div>
        )}
        <section className="contact-container">
          <p className="contact-eyebrow">Contact</p>
          <h1>Contactez-nous</h1>
          <p className="contact-intro">
            Une question ou une suggestion ? Écrivez-nous, nous lisons tous les
            messages.
          </p>

          <Suspense
            fallback={
              <div
                className="skeleton-stack"
                role="status"
                aria-busy="true"
                aria-label="Chargement du formulaire"
                style={{ gap: 14 }}
              >
                <span className="skeleton" style={{ height: 14, width: 120 }} />
                <span className="skeleton" style={{ height: 110, width: "100%" }} />
                <span className="skeleton" style={{ height: 42, width: "100%" }} />
              </div>
            }
          >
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
                placeholder="Écrivez votre message..."
                value={review}
                onChange={(e) => setReview(e.target.value)}
                style={{ resize: "none" }}
              />
              {messageError && (
                <p className="error">
                  L&apos;avis doit contenir au moins 15 caractères.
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
              <Link href={"/help"} className="nav-link">
                <button>Obtenir de l&apos;aide</button>
              </Link>
              <button>Comment ça marche</button>
            </div>
            <div className="footer-column">
              <h2>Mentions légales</h2>
              <Link href="/privacy" className="nav-link">
                <button>Politique de confidentialité</button>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ustadi. Tous droits réservés.</span>
          <span>Fabriqué au Maroc</span>
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<ContactPageSkeleton />}>
      <ContactContent />
    </Suspense>
  );
}
