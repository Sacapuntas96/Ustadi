"use client";
import { useState, useEffect, Suspense } from "react";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export function ListingPageContent() {
  interface listing_data {
    author_id?: string | number;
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

  const [isLoading, setIsLoading] = useState(true);

  const [listingData, setListingData] = useState<listing_data | null>(null);
  const [publisherData, setPublisherData] = useState<user_data>({});

  const searchParams = useSearchParams();
  const id = searchParams?.get("id");
  const authorId = listingData?.author_id;

  const { data: session, isPending } = authClient.useSession();
  const [review_content, setReviewContent] = useState("");

  const fullPath = id
    ? `${pathname ?? "/"}?id=${encodeURIComponent(id)}`
    : (pathname ?? "/");

  const effectiveIsLoading = id ? isLoading : false;
  const effectiveListingData = id ? listingData : null;
  const effectivePublisherData =
    authorId == null || authorId === "" ? {} : publisherData;

  const formattedPublishDate = effectiveListingData?.publish_date
    ? new Date(effectiveListingData.publish_date).toLocaleDateString("fr-FR", {
        dateStyle: "long",
      })
    : "—";

  useEffect(() => {
    if (!id) {
      return;
    }

    let ignore = false;

    fetch(`/api/listing-page?id=${encodeURIComponent(id)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        const item = Array.isArray(data) ? (data[0] ?? null) : null;
        if (ignore) return;
        setListingData(item);
        setIsLoading(false);
      })
      .catch(() => {
        if (ignore) return;
        setListingData(null);
        setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    if (authorId == null || authorId === "") {
      return;
    }

    let ignore = false;

    fetch(`/api/tutors?id=${encodeURIComponent(String(authorId))}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((value) => {
        if (ignore) return;
        setPublisherData(Array.isArray(value) && value[0] ? value[0] : {});
      })
      .catch(() => {
        if (ignore) return;
        setPublisherData({});
      });

    return () => {
      ignore = true;
    };
  }, [authorId]);

  return (
    <>
      <div className="header">
        <Link href={"/"}></Link>
        <div className="button-container">
          <Link href={"/"} className="nav-link">
            <button type="button">
              <p>Accueil</p>
            </button>
          </Link>
          <Link href={"/listing"} className="nav-link">
            <button type="button">
              <p>Annonces</p>
            </button>
          </Link>
          <Link href={"/contact"} className="nav-link">
            <button type="button">
              <p>Contact</p>
            </button>
          </Link>
          <Link href={"/get-help"} className="nav-link">
            <button type="button">
              <p>Aide</p>
            </button>
          </Link>
        </div>
        <div className="account">
          {!isPending && !session?.user?.id && (
            <>
              <Link
                href={`/auth/login?previous=${encodeURIComponent(fullPath)}`}
                className="nav-link"
              >
                <button type="button" className="login">
                  Se connecter
                </button>
              </Link>
              <Link href={"/auth/sign-up"} className="nav-link">
                <button type="button" className="signup">
                  S&apos;inscrire
                </button>
              </Link>
            </>
          )}
          {!isPending && session?.user && (
            <>
              <button type="button" className="login">
                Poster une annonce
              </button>
              <button type="button" className="profile"></button>
            </>
          )}
        </div>
      </div>

      <main className="listing-page-container">
        <Link href="/listing" className="listing-page-back">
          ← Retour aux annonces
        </Link>

        <div className="listing-page-grid">
          <article className="listing-page-content">
            {effectiveIsLoading ? (
              <div className="loader"></div>
            ) : effectiveListingData ? (
              <>
                <p className="listing-page-eyebrow">
                  {effectiveListingData.subject}
                </p>
                <h1>{effectiveListingData.title}</h1>

                <div className="listing-page-tags">
                  <span className="listing-tag">
                    {effectiveListingData.grade}
                  </span>
                  <span className="listing-tag">
                    {effectiveListingData.type}
                  </span>
                  <span className="listing-tag">
                    {effectiveListingData.location}
                  </span>
                </div>

                <dl className="listing-page-details">
                  <div>
                    <dt>Matière</dt>
                    <dd>{effectiveListingData.subject}</dd>
                  </div>
                  <div>
                    <dt>Niveau</dt>
                    <dd>{effectiveListingData.grade}</dd>
                  </div>
                  <div>
                    <dt>Ville</dt>
                    <dd>{effectiveListingData.location}</dd>
                  </div>
                  <div>
                    <dt>Type de cours</dt>
                    <dd>{effectiveListingData.type}</dd>
                  </div>
                  <div>
                    <dt>Publiée le</dt>
                    <dd>{formattedPublishDate}</dd>
                  </div>
                  <div>
                    <dt>Identifiant d&apos;annonce</dt>
                    <dd>{effectiveListingData.listing_id}</dd>
                  </div>
                </dl>

                <section className="listing-page-description">
                  <h2>Description</h2>
                  {effectiveListingData.description ? (
                    <p>{effectiveListingData.description}</p>
                  ) : (
                    <p className="listing-page-description-empty">
                      Aucune description fournie.
                    </p>
                  )}
                </section>
              </>
            ) : (
              <div className="missing-user-container">
                <h1>ERREUR</h1>
                <h2>
                  L&apos;annonce que vous essayez de chercher n&apos;existe pas
                </h2>
                <div className="missing-user-actions">
                  <Link href="/listing" className="nav-link">
                    <button type="button">Retour aux annonces</button>
                  </Link>
                  <Link href="/" className="nav-link">
                    <button type="button">Accueil</button>
                  </Link>
                </div>
              </div>
            )}
          </article>

          <aside className="listing-page-side">
            {effectiveIsLoading ? (
              <div className="loader"></div>
            ) : effectiveListingData ? (
              <>
                <p className="listing-page-side-label">Tarif</p>
                <p className="listing-page-price">
                  {effectiveListingData.hourly_price ?? "—"} DH
                  <span> / heure</span>
                </p>
                {effectiveListingData.author_id != null && (
                  <Link
                    href={`/user-profile?id=${encodeURIComponent(String(effectiveListingData.author_id))}`}
                  >
                    <button type="button" className="listing-page-cta">
                      Contacter le professeur
                    </button>
                  </Link>
                )}
                <p className="listing-page-note">
                  Annonce publiée par le professeur{" "}
                  {effectiveListingData.author_id != null ? (
                    <Link
                      className="nav-link"
                      style={{ color: "#ff8f3c", fontWeight: 600 }}
                      href={`/user-profile?id=${encodeURIComponent(String(effectiveListingData.author_id))}`}
                    >
                      {[
                        effectivePublisherData.last_name,
                        effectivePublisherData.first_name,
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    </Link>
                  ) : (
                    <span>
                      {[
                        effectivePublisherData.last_name,
                        effectivePublisherData.first_name,
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    </span>
                  )}
                </p>
              </>
            ) : (
              <p className="listing-page-note">Annonce indisponible.</p>
            )}
          </aside>
        </div>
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
              <Link
                href={`/contact?content=${encodeURIComponent(review_content)}`}
              >
                <button type="button">Envoyer</button>
              </Link>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h2>Assistance</h2>
              <Link href={"/get-help"} className="nav-link">
                <button type="button">Obtenir de l&apos;aide</button>
              </Link>
              <button type="button">Comment ça marche</button>
            </div>
            <div className="footer-column">
              <h2>Mentions légales</h2>
              <Link href="/privacy-policy" className="nav-link">
                <button type="button">Politique de confidentialité</button>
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

export default function ListingPage() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <ListingPageContent />
    </Suspense>
  );
}