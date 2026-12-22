"use client";
import { useState, useEffect, Suspense } from "react";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export function ListingPageContent() {
  interface listing_data {
    author_id?: number;
    description?: string;
    grade?: string;
    hourly_price?: number;
    listing_id?: number;
    location?: string;
    publish_date?: string;
    subject?: string;
    title?: string;
    type?: string;
  }

  interface user_data {
    last_name?: string;
    first_name?: string;
  }

  const pathname = usePathname();

  const [isLoading, setIsLoading] = useState(false);

  const [listingData, setListingData] = useState<listing_data>({});
  const [publisherData, setPublisherData] = useState<user_data>({});

  const searchParams = useSearchParams();
  const id = searchParams?.get("id");

  useEffect(() => {
    if (!id) {
      return;
    }

    fetch(`/api/listing-page?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setListingData(data[0]);
        setIsLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!listingData.author_id) return;
    fetch(`/api/tutors?id=${listingData.author_id}`)
      .then((res) => res.json())
      .then((value) => setPublisherData(value[0]));
  }, [listingData]);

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
            <button>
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
              <button className="login">Poster une annonce</button>
              <button className="profile"></button>
            </>
          )}
        </div>
      </div>

      <main className="listing-page-container">
        <Link href="/listing" className="listing-page-back">
          ← Retour aux annonces
        </Link>

        {listingData && (
          <div className="listing-page-grid">
            <article className="listing-page-content">
              {isLoading ? (
                <div className="loader"></div>
              ) : (
                <>
                  <p className="listing-page-eyebrow">{listingData.subject}</p>
                  <h1>{listingData.title}</h1>

                  <div className="listing-page-tags">
                    <span className="listing-tag">{listingData.grade}</span>
                    <span className="listing-tag">{listingData.type}</span>
                    <span className="listing-tag">{listingData.location}</span>
                  </div>

                  <dl className="listing-page-details">
                    <div>
                      <dt>Matière</dt>
                      <dd>{listingData.subject}</dd>
                    </div>
                    <div>
                      <dt>Niveau</dt>
                      <dd>{listingData.grade}</dd>
                    </div>
                    <div>
                      <dt>Ville</dt>
                      <dd>{listingData.location}</dd>
                    </div>
                    <div>
                      <dt>Type de cours</dt>
                      <dd>{listingData.type}</dd>
                    </div>
                    <div>
                      <dt>Publiée le</dt>
                      <dd>
                        {new Date(
                          listingData.publish_date
                            ? listingData.publish_date
                            : "",
                        ).toLocaleDateString("fr-FR", {
                          dateStyle: "long",
                        })}
                      </dd>
                    </div>
                    <div>
                      <dt>Identifiant d&apos;annonce</dt>
                      <dd>{listingData.listing_id}</dd>
                    </div>
                  </dl>

                  <section className="listing-page-description">
                    <h2>Description</h2>
                    {listingData.description ? (
                      <p>{listingData.description}</p>
                    ) : (
                      <p className="listing-page-description-empty">
                        Aucune description fournie.
                      </p>
                    )}
                  </section>
                </>
              )}
            </article>

            <aside className="listing-page-side">
              {isLoading ? (
                <div className="loader"></div>
              ) : (
                <>
                  <p className="listing-page-side-label">Tarif</p>
                  <p className="listing-page-price">
                    {listingData.hourly_price} DH<span> / heure</span>
                  </p>
                  <Link href={`/user-profile?id=${listingData.author_id}`}>
                    <button className="listing-page-cta">
                      Contacter le professeur
                    </button>
                  </Link>
                  <p className="listing-page-note">
                    Annonce publiée par le professeur{" "}
                    <Link
                      className="nav-link"
                      style={{ color: "#ff8f3c", fontWeight: 600 }}
                      href={`/user-profile?id=${listingData.author_id}`}
                    >
                      {publisherData.last_name ?? ""} {publisherData.first_name}
                    </Link>
                  </p>
                </>
              )}
            </aside>
          </div>
        )}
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

export default function ListingPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ListingPageContent />
    </Suspense>
  );
}
