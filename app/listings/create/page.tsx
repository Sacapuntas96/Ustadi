"use client";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";
import { useRouter } from "next/navigation";
import {
  ListingCreationPageSkeleton,
  ListingCreationSkeleton,
} from "@/components/Skeletons";
import {
  DESCRIPTION_MAX_LENGTH,
  DESCRIPTION_MIN_LENGTH,
  GRADES,
  SUBJECTS,
} from "@/lib/constants";

const COURSE_TYPES = ["En ligne", "Présentiel", "Hybride"];

const CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Fès",
  "Tanger",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Salé",
  "Témara",
  "Mohammedia",
  "El Jadida",
  "Béni Mellal",
  "Nador",
  "Safi",
  "Essaouira",
  "Laâyoune",
  "Dakhla",
];

type FieldErrors = Partial<
  Record<
    | "title"
    | "subject"
    | "grade"
    | "type"
    | "location"
    | "hourly_price"
    | "description",
    string
  >
>;

export function ListingCreationContent() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const { isTutor, isLoading: isRoleLoading } = useUserRole(session?.user?.id);
  const [submitError, setSubmitError] = useState("");

  const [review_content, setReviewContent] = useState("");
  const [title, setTitle] = useState("");
  const [hourlyPrice, setHourlyPrice] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const [selectedSubject, setSelectedSubject] = useState("");
  const [subjectOpen, setSubjectOpen] = useState(false);

  const [selectedGrade, setSelectedGrade] = useState("");
  const [gradeOpen, setGradeOpen] = useState(false);

  const [selectedType, setSelectedType] = useState("");
  const [typeOpen, setTypeOpen] = useState(false);

  const [selectedCity, setSelectedCity] = useState("");
  const [cityOpen, setCityOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const closeAll = () => {
    setSubjectOpen(false);
    setGradeOpen(false);
    setTypeOpen(false);
    setCityOpen(false);
  };

  const clearForm = () => {
    setTitle("");
    setHourlyPrice("");
    setDescription("");
    setSelectedSubject("");
    setSelectedGrade("");
    setSelectedType("");
    setSelectedCity("");
    setErrors({});
    setSubmitError("");
  };

  useEffect(() => {
    const handleNavigationClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a");
      if (!link || link.target === "_blank") return;

      const destination = new URL(link.href, window.location.href);
      if (destination.pathname !== pathname) clearForm();
    };

    const handleHistoryNavigation = () => clearForm();

    document.addEventListener("click", handleNavigationClick, true);
    window.addEventListener("popstate", handleHistoryNavigation);

    return () => {
      document.removeEventListener("click", handleNavigationClick, true);
      window.removeEventListener("popstate", handleHistoryNavigation);
    };
  }, [pathname]);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      const next = prev[field] ? { ...prev } : prev;
      if (next === prev) return prev;
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    const nextErrors: FieldErrors = {};

    event.preventDefault();
    setSubmitError("");

    if (!isTutor || !session?.user?.id) {
      setSubmitError("Seuls les professeurs peuvent publier une annonce.");
      return;
    }

    if (!title.trim()) nextErrors.title = "Veuillez saisir un titre.";
    if (!selectedSubject) nextErrors.subject = "Veuillez choisir une matière.";
    if (!selectedGrade) nextErrors.grade = "Veuillez choisir un niveau.";
    if (!selectedType) nextErrors.type = "Veuillez choisir un type de cours.";
    if (!selectedCity) nextErrors.location = "Veuillez choisir une ville.";
    if (!hourlyPrice.trim() || Number(hourlyPrice) <= 0) {
      nextErrors.hourly_price = "Veuillez saisir un tarif horaire valide.";
    }
    if (description.trim().length < DESCRIPTION_MIN_LENGTH) {
      nextErrors.description = `La description doit contenir au moins ${DESCRIPTION_MIN_LENGTH} caractères.`;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      const response = await fetch("/api/listings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          grade: selectedGrade,
          subject: selectedSubject,
          type: selectedType,
          hourly_price: hourlyPrice.trim(),
          city: selectedCity,
          description: description.trim(),
        }),
} 
    );

    setSelectedCity("");
    setSelectedSubject("");
    setSelectedGrade("");
    setSelectedType("");
    setHourlyPrice("");
    setDescription("");
    setTitle("");

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitError(
          data.error || "Impossible d’enregistrer l’annonce.",
        );
        return;
      }

      router.push(`/profile/${session.user.id}`);
    } catch {
      setSubmitError("Impossible d’enregistrer l’annonce.");
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        formRef.current &&
        !formRef.current.contains(event.target as Node)
      ) {
        closeAll();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <>
      <div className="header">
        <Link href="/"></Link>
        <div className="button-container">
          <Link href="/" className="nav-link">
            <button type="button">
              <p>Accueil</p>
            </button>
          </Link>
          <Link href="/listings" className="nav-link">
            <button type="button">
              <p>Annonces</p>
            </button>
          </Link>
          <Link href="/contact" className="nav-link">
            <button type="button" className="is-active">
              <p>Contact</p>
            </button>
          </Link>
          <Link href="/help" className="nav-link">
            <button type="button">
              <p>Aide</p>
            </button>
          </Link>
        </div>
        <div className="account">
          {!isPending && !session?.user && (
            <>
              <Link
                href={`/login?previous=${encodeURIComponent(pathname ?? "/")}`}
                className="nav-link"
              >
                <button type="button" className="login">
                  Se connecter
                </button>
              </Link>
              <Link href="/signup" className="nav-link">
                <button type="button" className="signup">
                  S&apos;inscrire
                </button>
              </Link>
            </>
          )}
          {!isPending && session?.user && (
            <>
              {isTutor && (
                <button type="button" className="login">
                  Poster une annonce
                </button>
              )}
              <Link href={`/profile/${session.user.id}`} aria-label="Mon profil">
                <div className="profile"></div>
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="listing-creation-content">
        {isPending || isRoleLoading ? (
          <ListingCreationSkeleton />
        ) : !isTutor ? (
          <div className="missing-user-container">
            <h1>Accès refusé</h1>
            <h2>
              Seuls les professeurs peuvent publier une annonce sur Ustadi.
            </h2>
            <div className="missing-user-actions">
              <Link href="/listings" className="nav-link">
                <button type="button">Retour aux annonces</button>
              </Link>
              <Link href="/" className="nav-link">
                <button type="button">Accueil</button>
              </Link>
            </div>
          </div>
        ) : (
        <div className="listing-creation-container">
          <h1>Publier une annonce</h1>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="listing-creation-form"
          >
            <div>
              <label htmlFor="title">Titre</label>
              <input
                id="title"
                name="title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  clearError("title");
                }}
              />
              {errors.title && <p className="error">{errors.title}</p>}
            </div>

            <div>
              <label>Matière</label>
              <div
                className={`dropdown ${selectedSubject ? "active" : ""}`}
                onClick={() => {
                  const next = !subjectOpen;
                  closeAll();
                  setSubjectOpen(next);
                }}
              >
                <p>{selectedSubject}</p>
                <ul
                  className={`dropdown-menu ${subjectOpen ? "open" : ""}`}
                  onMouseLeave={() => setSubjectOpen(false)}
                >
                  {SUBJECTS.map((subject) => (
                    <li key={subject}>
                      <button
                        type="button"
                        className={selectedSubject === subject ? "selected" : ""}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSubject((prev) =>
                            prev === subject ? "" : subject,
                          );
                          clearError("subject");
                          setSubjectOpen(false);
                        }}
                      >
                        {subject}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <input type="hidden" name="subject" value={selectedSubject} />
              {errors.subject && <p className="error">{errors.subject}</p>}
            </div>

            <div>
              <label>Niveau</label>
              <div
                className={`dropdown ${selectedGrade ? "active" : ""}`}
                onClick={() => {
                  const next = !gradeOpen;
                  closeAll();
                  setGradeOpen(next);
                }}
              >
                <p>{selectedGrade}</p>
                <ul
                  className={`dropdown-menu ${gradeOpen ? "open" : ""}`}
                  onMouseLeave={() => setGradeOpen(false)}
                >
                  {GRADES.map((grade) => (
                    <li key={grade}>
                      <button
                        type="button"
                        className={selectedGrade === grade ? "selected" : ""}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGrade((prev) =>
                            prev === grade ? "" : grade,
                          );
                          clearError("grade");
                          setGradeOpen(false);
                        }}
                      >
                        {grade}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <input type="hidden" name="grade" value={selectedGrade} />
              {errors.grade && <p className="error">{errors.grade}</p>}
            </div>

            <div>
              <label>Type de cours</label>
              <div
                className={`dropdown ${selectedType ? "active" : ""}`}
                onClick={() => {
                  const next = !typeOpen;
                  closeAll();
                  setTypeOpen(next);
                }}
              >
                <p>{selectedType}</p>
                <ul
                  className={`dropdown-menu ${typeOpen ? "open" : ""}`}
                  onMouseLeave={() => setTypeOpen(false)}
                >
                  {COURSE_TYPES.map((type) => (
                    <li key={type}>
                      <button
                        type="button"
                        className={selectedType === type ? "selected" : ""}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedType((prev) =>
                            prev === type ? "" : type,
                          );
                          clearError("type");
                          setTypeOpen(false);
                        }}
                      >
                        {type}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <input type="hidden" name="type" value={selectedType} />
              {errors.type && <p className="error">{errors.type}</p>}
            </div>

            <div>
              <label>Ville</label>
              <div
                className={`dropdown ${selectedCity ? "active" : ""}`}
                onClick={() => {
                  const next = !cityOpen;
                  closeAll();
                  setCityOpen(next);
                }}
              >
                <p>{selectedCity}</p>
                <ul
                  className={`dropdown-menu ${cityOpen ? "open" : ""}`}
                  onMouseLeave={() => setCityOpen(false)}
                >
                  {CITIES.map((city) => (
                    <li key={city}>
                      <button
                        type="button"
                        className={selectedCity === city ? "selected" : ""}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCity((prev) =>
                            prev === city ? "" : city,
                          );
                          clearError("location");
                          setCityOpen(false);
                        }}
                      >
                        {city}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <input type="hidden" name="location" value={selectedCity} />
              {errors.location && <p className="error">{errors.location}</p>}
            </div>

            <div>
              <label htmlFor="hourly_price">Tarif horaire (DH)</label>
              <input
                id="hourly_price"
                name="hourly_price"
                type="number"
                min="0"
                value={hourlyPrice}
                onChange={(e) => {
                  setHourlyPrice(e.target.value);
                  clearError("hourly_price");
                }}
              />
              {errors.hourly_price && (
                <p className="error">{errors.hourly_price}</p>
              )}
            </div>

            <div>
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows={5}
                minLength={DESCRIPTION_MIN_LENGTH}
                maxLength={DESCRIPTION_MAX_LENGTH}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearError("description");
                }}
              />
              <span className="contact-count">
                {description.trim().length} / {DESCRIPTION_MIN_LENGTH} caractères minimum ·{" "}
                {description.length} / {DESCRIPTION_MAX_LENGTH} maximum
              </span>
              {errors.description && (
                <p className="error">{errors.description}</p>
              )}
            </div>

            {submitError && <p className="error">{submitError}</p>}
            <button type="submit">Publier</button>
          </form>
        </div>
        )}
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
              <Link href="/help" className="nav-link">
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

export default function ListingCreation() {
  return (
    <Suspense fallback={<ListingCreationPageSkeleton />}>
      <ListingCreationContent />
    </Suspense>
  );
}