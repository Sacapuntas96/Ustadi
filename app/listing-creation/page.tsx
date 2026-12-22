'use client'
import { authClient } from "@/lib/auth/client";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";

export function ListingCreationContent() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [review_content, setReviewContent] = useState("");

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
          {!session?.user && (
            <>
              <Link
                href={`/auth/login?previous=${pathname}`}
                className="nav-link"
              >
                <button className="login">Se connecter</button>
              </Link>
              <Link href={"/auth/sign-up"} className="nav-link">
                <button className="signup">S&apos;inscrire</button>
              </Link>
            </>
          )}
          {session?.user && (
            <>
              <button className="login">Poster une annonce</button>
              <button className="profile"></button>
            </>
          )}
        </div>
      </div>
      <div className="listing-creation-content">
          <div className="listing-creation-container">

          </div>
      </div>
      <div className="footer">
        <div className="footer-top">
          <div className="first-container">
            <h1>
              Ustadi<span>.</span>
            </h1>
            <p className="footer-tagline">
              Trouve le bon professeur pour chaque matière, au bon prix.
            </p>
            <label htmlFor="review">Envie de nous laisser un avis ?</label>
            <div className="submit">
              <input
                id="review"
                type="text"
                value={review_content}
                onChange={(e) => setReviewContent(e.target.value)}
                placeholder="Je pense que..."
              />
              <Link href={`/contact?content=${review_content}`}>
                <button>Envoyer</button>
              </Link>
            </div>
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

export default function ListingCreation() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ListingCreationContent />
    </Suspense>
  );
}
