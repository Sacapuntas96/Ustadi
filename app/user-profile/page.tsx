"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, usePathname } from "next/navigation";

import Link from "next/link";

export function UserProfileContent() {
  interface user_data {
    last_name?: string;
    first_name?: string;
    main_subject?: string;
    main_grade?: string;
    bio?: string;
    age?: number;
    account_creation_date?: Date;
  }

  interface review_data {
    content?: string;
    review_id?: number;
  }

  interface listing {
    listing_id: number;
    title: string;
    publish_date: string;
    author_id: number;
    type: string;
    subject: string;
    location: string;
    grade: string;
    hourly_price: number;
    description: string;
  }

  const [user, setUser] = useState<user_data | null>(null);
  const [listings, setListings] = useState<listing[]>([]);
  const [tutorReviews, setTutorReviews] = useState<review_data[]>([]);

  const [review_content, setReviewContent] = useState("");

  const userId = useSearchParams()?.get("id");

  const [isLoading, setIsLoading] = useState(Boolean(userId));

  const pathname = usePathname();

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/tutors?id=${userId}`)
      .then((res) => res.json())
      .then((value) => {
        setUser(value[0]);
        setIsLoading(false);
      });
  }, [userId]);

  useEffect(() => {
    fetch(`/api/listings?author_id=${userId}`)
      .then((res) => res.json())
      .then((value) => setListings(value));
  }, [userId]);

  useEffect(() => {
    fetch(`/api/tutor-reviews?id=${userId}`)
      .then((res) => res.json())
      .then((value) => setTutorReviews(value));
  }, [userId]);
  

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
          <Link href={`/login?previous=${pathname}`} className="nav-link">
            <button className="login">Se connecter</button>
          </Link>
          <Link href={"/auth/sign-up"} className="nav-link">
            <button className="signup">S&apos;inscrire</button>
          </Link>
          <Link className="nav-link" href="/listing-creation"><button className="login">Poster une annonce</button></Link>
          <div className="profile"></div>
        </div>
      </div>

      <main className="listing-page-container">
        {isLoading ? (
          <div className="loader"></div>
        ) : user ? (
          <>
            <Link href="/listing" className="listing-page-back">
              ← Retour aux annonces
            </Link>

            <div className="listing-page-grid">
              <article className="listing-page-content">
                <div className="profile-head">
                  <div className="profile-avatar">
                    {user.first_name?.[0]}
                    {user.last_name?.[0]}
                  </div>
                  <div>
                    <p className="listing-page-eyebrow">Professeur</p>
                    <h1>
                      {user.first_name} {user.last_name}
                    </h1>
                  </div>
                </div>

                <div className="listing-page-tags">
                  <span className="listing-tag">
                    {user.main_subject || "Générale"}
                  </span>
                  <span className="listing-tag">
                    {user.main_grade || "Général"}
                  </span>
                </div>

                <dl className="listing-page-details">
                  <div>
                    <dt>Matière principale</dt>
                    <dd>{user.main_subject || "Générale"}</dd>
                  </div>
                  <div>
                    <dt>Niveau principal</dt>
                    <dd>{user.main_grade || "Général"}</dd>
                  </div>
                  <div>
                    <dt>Âge</dt>
                    <dd>{user.age || "Non fourni"}</dd>
                  </div>
                  <div>
                    <dt>Membre depuis</dt>
                    <dd>
                      {(user.account_creation_date &&
                        new Date(user.account_creation_date).toLocaleDateString(
                          "fr-FR",
                          {
                            dateStyle: "long",
                          },
                        )) ||
                        "Non fourni"}
                    </dd>
                  </div>
                </dl>

                <section className="listing-page-description">
                  <h2>À propos</h2>
                  {user.bio ? (
                    <p>{user.bio}</p>
                  ) : (
                    <p className="listing-page-description-empty">
                      Aucune biographie fournie.
                    </p>
                  )}
                </section>

                <section className="listing-page-description">
                  <h2>Avis</h2>
                  {tutorReviews.length === 0 ? (
                    <p>Aucun</p>
                  ) : (
                    tutorReviews.map((review) => (
                      <p key={review.review_id}>{review.content}</p>
                    ))
                  )}
                </section>

                <section className="listing-page-description">
                  <h2>Annonces de {user.first_name}</h2>
                  {listings.length > 0 ? (
                    <div className="profile-listings">
                      {listings.map((l) => (
                        <Link
                          key={l.listing_id}
                          href={`/listing-page?id=${l.listing_id}`}
                          className="posting nav-link"
                        >
                          <h4>{l.title}</h4>
                          <div>
                            <h5>
                              <span>Tarif</span>
                              <span>{l.hourly_price} DH / h</span>
                            </h5>
                            <h5>
                              <span>Niveau</span>
                              <span>{l.grade}</span>
                            </h5>
                            <h5>
                              <span>Ville</span>
                              <span>{l.location}</span>
                            </h5>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="listing-page-description-empty">
                      Aucune annonce publiée.
                    </p>
                  )}
                </section>
              </article>

              <aside className="listing-page-side">
                <p className="listing-page-side-label">Statistiques</p>
                <p className="listing-page-price">
                  {listings.length}
                  <span> annonces</span>
                </p>
                <p className="listing-page-price">
                  {tutorReviews.length}
                  <span> avis</span>
                </p>
                <button className="listing-page-cta">
                  Contacter le professeur
                </button>
                <p className="listing-page-note">
                  Pour votre sécurité, échangez uniquement via Ustadi.
                </p>
              </aside>
            </div>
          </>
        ) : (
          <div className="missing-user-container">
            <h1>ERREUR</h1>
            <h2>
              L&apos;utilisateur que vous essayez de chercher n&apos;existe pas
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

export default function UserProfile() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <UserProfileContent />
    </Suspense>
  );
}
