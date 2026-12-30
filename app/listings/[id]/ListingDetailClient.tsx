"use client";
import { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";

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
  first_name?: string | null;
  last_name?: string | null;
}

export function ListingPageContent({
  initialListing,
}: {
  initialListing: listing_data | null;
}) {
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();
  const { isTutor } = useUserRole(session?.user?.id);
  const [review_content, setReviewContent] = useState("");

  const fullPath = pathname ?? "/";

  const effectiveListingData = initialListing;
  const effectivePublisherData = initialListing ?? {};

  const formattedPublishDate = effectiveListingData?.publish_date
    ? new Date(effectiveListingData.publish_date).toLocaleDateString("fr-FR", {
        dateStyle: "long",
      })
    : "—";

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
          <Link href={"/listings"} className="nav-link">
            <button type="button">
              <p>Annonces</p>
            </button>
          </Link>
          <Link href={"/contact"} className="nav-link">
            <button type="button">
              <p>Contact</p>
            </button>
          </Link>
          <Link href={"/help"} className="nav-link">
            <button type="button">
              <p>Aide</p>
            </button>
          </Link>
        </div>
        <div className="account">
          {!isPending && !session?.user?.id && (
            <>
              <Link
                href={`/login?previous=${encodeURIComponent(fullPath)}`}
                className="nav-link"
              >
                <button type="button" className="login">
                  Se connecter
                </button>
              </Link>
              <Link href={"/signup"} className="nav-link">
                <button type="button" className="signup">
                  S&apos;inscrire
                </button>
              </Link>
            </>
          )}
          {!isPending && session?.user && (
            <>
              {isTutor && (
                <Link className="nav-link" href="/listings/create">
                  <button type="button" className="login">
                    Poster une annonce
                  </button>
                </Link>
              )}
              <Link href={`/profile/${session.user.id}`} aria-label="Mon profil">
                <div className="profile"></div>
              </Link>
            </>
          )}
        </div>
      </div>

      <main className="listing-page-container">
        <Link href="/listings" className="listing-page-back">
          ← Retour aux annonces
        </Link>

        <div className="listing-page-grid">
          <article className="listing-page-content">
            {effectiveListingData ? (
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
                <h1>Erreur</h1>
                <h2>Cette annonce est introuvable.</h2>
                <div className="missing-user-actions">
                  <Link href="/listings" className="nav-link">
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
              {effectiveListingData ? (
                <>
                  <p className="listing-page-side-label">Tarif</p>
                  <p className="listing-page-price">
                    {effectiveListingData.hourly_price ?? "—"} DH
                    <span> / heure</span>
                  </p>
                  {effectiveListingData.author_id != null && (
                    <Link
                      href={`/profile/${encodeURIComponent(String(effectiveListingData.author_id))}`}
                    >
                      <button type="button" className="listing-page-cta">
                        Contacter le professeur
                      </button>
                    </Link>
                  )}
                  <p className="listing-page-note">
                    Publiée par{" "}
                    {effectiveListingData.author_id != null ? (
                      <Link
                        className="nav-link"
                        style={{ color: "var(--primary)", fontWeight: 600 }}
                        href={`/profile/${encodeURIComponent(String(effectiveListingData.author_id))}`}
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

        <section
          className="listing-page-related"
          aria-label="Annonces suggérées"
        >
          <h2>Annonces suggérées</h2>
          <div className="listing-page-related-empty" />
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
            <label htmlFor="review">Envie de nous laisser un avis ?</label>
            <div className="submit">
              <input
                id="review"
                type="text"
                value={review_content}
                onChange={(e) => setReviewContent(e.target.value)}
                placeholder="Écris ton avis..."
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
              <Link href={"/help"} className="nav-link">
                <button type="button">Obtenir de l&apos;aide</button>
              </Link>
              <button type="button">Comment ça marche</button>
            </div>
            <div className="footer-column">
              <h2>Mentions légales</h2>
              <Link href="/privacy" className="nav-link">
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
