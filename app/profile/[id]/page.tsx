"use client";
import { useState, useEffect, Suspense } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";

import Link from "next/link";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";
import { GRADES, SUBJECTS } from "@/lib/constants";
import {
  ProfilePageSkeleton,
  ProfileSkeleton,
} from "@/components/Skeletons";

export function UserProfileContent() {
  interface user_data {
    last_name?: string;
    first_name?: string;
    main_subject?: string;
    main_grade?: string;
    bio?: string;
    age?: number;
    join_date?: Date;
    birth_date?: string;
    role?: "student" | "tutor";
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
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [editFirstName, setEditFirstName] = useState("");
  const [editLastName, setEditLastName] = useState("");
  const [editMainSubject, setEditMainSubject] = useState("");
  const [editMainGrade, setEditMainGrade] = useState("");
  const [editBio, setEditBio] = useState("");

  const params = useParams<{ id: string }>();
  const userId = params?.id;

  const [isLoading, setIsLoading] = useState(Boolean(userId));

  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { isTutor: isCurrentUserTutor } = useUserRole(session?.user?.id);
  const isOwner = Boolean(
    session?.user?.id && String(session.user.id) === String(userId),
  );
  const isTutor = user?.role === "tutor";
  const isStudent = user?.role === "student";
  const calculatedAge = user?.birth_date
    ? Math.max(
        0,
        new Date().getFullYear() -
          new Date(user.birth_date).getFullYear(),
      )
    : user?.age;

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/profiles?id=${userId}`)
      .then((res) => res.json())
      .then((value) => {
        setUser(value[0]);
        setEditFirstName(value[0]?.first_name || "");
        setEditLastName(value[0]?.last_name || "");
        setEditMainSubject(value[0]?.main_subject || "");
        setEditMainGrade(value[0]?.main_grade || "");
        setEditBio(value[0]?.bio || "");
        setIsLoading(false);
      });
  }, [userId]);

  const startEditing = () => {
    setEditFirstName(user?.first_name || "");
    setEditLastName(user?.last_name || "");
    setEditMainSubject(user?.main_subject || "");
    setEditMainGrade(user?.main_grade || "");
    setEditBio(user?.bio || "");
    setSaveError("");
    setIsEditing(true);
  };

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userId) return;

    setSaving(true);
    setSaveError("");

    try {
      const response = await fetch("/api/profiles", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tutorId: userId,
          firstName: editFirstName,
          lastName: editLastName,
          mainSubject: editMainSubject,
          mainGrade: editMainGrade,
          bio: editBio,
          role: user?.role,
        }),
      });

      const updated = await response.json();
      if (!response.ok) {
        throw new Error(updated.error || "Impossible de mettre à jour le profil.");
      }

      setUser(updated);
      setIsEditing(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Impossible de mettre à jour le profil.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  useEffect(() => {
    if (!userId || user?.role !== "tutor") return;
    fetch(`/api/listings?author_id=${userId}`)
      .then((res) => res.json())
      .then((value) => setListings(value));
  }, [userId, user?.role]);

  useEffect(() => {
    if (!userId || user?.role !== "tutor") return;
    fetch(`/api/reviews?id=${userId}`)
      .then((res) => res.json())
      .then((value) => setTutorReviews(Array.isArray(value) ? value : []))
      .catch(() => setTutorReviews([]));
  }, [userId, user?.role]);
  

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
            <button>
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
          {!isPending && !session?.user && (
            <>
              <Link href={`/login?previous=${pathname}`} className="nav-link">
                <button className="login">Se connecter</button>
              </Link>
              <Link href={"/signup"} className="nav-link">
                <button className="signup">S&apos;inscrire</button>
              </Link>
            </>
          )}
          {!isPending && session?.user && (
            <>
              {isCurrentUserTutor && (
                <Link className="nav-link" href="/listings/create">
                  <button className="login">Poster une annonce</button>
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
        {isLoading ? (
          <ProfileSkeleton />
        ) : user ? (
          <>
            <Link href="/listings" className="listing-page-back">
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
                    <p className="listing-page-eyebrow">
                      {isStudent ? "Élève" : "Professeur"}
                    </p>
                    <h1>
                      {user.first_name} {user.last_name}
                    </h1>
                  </div>
                </div>

                {isTutor && (
                  <div className="listing-page-tags">
                    <span className="listing-tag">
                      {user.main_subject || "Générale"}
                    </span>
                    <span className="listing-tag">
                      {user.main_grade || "Général"}
                    </span>
                  </div>
                )}

                {isOwner && (
                  <div className="profile-edit-actions">
                    {!isEditing ? (
                      <>
                        <button
                          type="button"
                          className="login"
                          onClick={startEditing}
                        >
                          Modifier le profil
                        </button>
                        <button
                          type="button"
                          className="login profile-signout"
                          onClick={handleSignOut}
                          disabled={signingOut}
                        >
                          {signingOut ? "Déconnexion..." : "Se déconnecter"}
                        </button>
                      </>
                    ) : null}
                  </div>
                )}

                {isEditing && (
                  <form className="profile-edit-form" onSubmit={saveProfile}>
                    <div className="profile-edit-grid">
                      <div className="profile-edit-field">
                        <label htmlFor="profile-first-name">Prénom</label>
                        <input
                          id="profile-first-name"
                          value={editFirstName}
                          onChange={(event) =>
                            setEditFirstName(event.target.value)
                          }
                          required
                        />
                      </div>
                      <div className="profile-edit-field">
                        <label htmlFor="profile-last-name">Nom</label>
                        <input
                          id="profile-last-name"
                          value={editLastName}
                          onChange={(event) =>
                            setEditLastName(event.target.value)
                          }
                          required
                        />
                      </div>
                      {isTutor && (
                        <div className="profile-edit-field">
                          <label htmlFor="profile-subject">Matière principale</label>
                          <select
                            id="profile-subject"
                            value={editMainSubject}
                            onChange={(event) =>
                              setEditMainSubject(event.target.value)
                            }
                          >
                            <option value="">Sélectionner une matière</option>
                            {editMainSubject &&
                              !SUBJECTS.includes(editMainSubject) && (
                                <option value={editMainSubject}>
                                  {editMainSubject} (actuelle)
                                </option>
                              )}
                            {SUBJECTS.map((subject) => (
                              <option key={subject} value={subject}>
                                {subject}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      {isTutor && (
                        <div className="profile-edit-field">
                          <label htmlFor="profile-grade">Niveau principal</label>
                          <select
                            id="profile-grade"
                            value={editMainGrade}
                            onChange={(event) =>
                              setEditMainGrade(event.target.value)
                            }
                          >
                            <option value="">Sélectionner un niveau</option>
                            {editMainGrade &&
                              !GRADES.includes(editMainGrade) && (
                                <option value={editMainGrade}>
                                  {editMainGrade} (actuel)
                                </option>
                              )}
                            {GRADES.map((grade) => (
                              <option key={grade} value={grade}>
                                {grade}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                    {isTutor && (
                      <div className="profile-edit-field">
                        <label htmlFor="profile-bio">À propos</label>
                        <textarea
                          id="profile-bio"
                          value={editBio}
                          onChange={(event) => setEditBio(event.target.value)}
                          maxLength={1000}
                          rows={5}
                        />
                      </div>
                    )}
                    {saveError && <p className="error">{saveError}</p>}
                    <div className="profile-edit-buttons">
                      <button
                        type="submit"
                        className="listing-page-cta"
                        disabled={saving}
                      >
                        {saving ? "Enregistrement..." : "Enregistrer"}
                      </button>
                      <button
                        type="button"
                        className="login"
                        onClick={() => setIsEditing(false)}
                        disabled={saving}
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                )}

                <dl className="listing-page-details">
                  {isTutor && (
                    <div>
                      <dt>Matière principale</dt>
                      <dd>{user.main_subject || "Générale"}</dd>
                    </div>
                  )}
                  {isTutor && (
                    <div>
                      <dt>Niveau principal</dt>
                      <dd>{user.main_grade || "Général"}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Âge</dt>
                    <dd>{calculatedAge || "Non fourni"}</dd>
                  </div>
                  <div>
                    <dt>Membre depuis</dt>
                    <dd>
                      {(user.join_date &&
                        new Date(user.join_date).toLocaleDateString(
                          "fr-FR",
                          {
                            dateStyle: "long",
                          },
                        )) ||
                        "Non fourni"}
                    </dd>
                  </div>
                </dl>

                {isTutor && (
                  <>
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
                              href={`/listings/${l.listing_id}`}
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
                  </>
                )}
              </article>

              <aside className="listing-page-side">
                <p className="listing-page-side-label">Statistiques</p>
                {isTutor ? (
                  <>
                    <p className="listing-page-price">
                      {listings.length}
                      <span> {listings.length > 1 ? "annonces" : "annonce"}</span>
                    </p>
                    <p className="listing-page-price">
                      {tutorReviews.length}
                      <span> avis</span>
                    </p>
                  </>
                ) : (
                  <p className="listing-page-price">
                    Élève
                    <span> membre Ustadi</span>
                  </p>
                )}
                {isOwner ? (
                  isTutor ? (
                    <Link href="/listings/create" className="nav-link">
                      <button className="listing-page-cta">
                        Publier une annonce
                      </button>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="listing-page-cta"
                      onClick={startEditing}
                    >
                      Modifier mon profil
                    </button>
                  )
                ) : isTutor ? (
                  <button className="listing-page-cta">
                    Contacter le professeur
                  </button>
                ) : null}
                <p className="listing-page-note">
                  Pour votre sécurité, échangez uniquement via Ustadi.
                </p>
              </aside>
            </div>
          </>
        ) : (
          <div className="missing-user-container">
            <h1>Erreur</h1>
            <h2>Ce profil est introuvable.</h2>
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
              <Link href={`/contact?content=${review_content}`}>
                <button>Envoyer</button>
              </Link>
            </div>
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

export default function UserProfile() {
  return (
    <Suspense fallback={<ProfilePageSkeleton />}>
      <UserProfileContent />
    </Suspense>
  );
}
