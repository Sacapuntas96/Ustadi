"use client";
import { useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";
import { ListingsGridSkeleton } from "@/components/Skeletons";
import { GRADES, LISTINGS_PER_PAGE, SUBJECTS } from "@/lib/constants";

interface listing {
  listing_id: number;
  title: string;
  publish_date: string;
  author_id: string | number;
  type: string;
  subject: string;
  location: string;
  grade: string;
  hourly_price: number;
  description: string;
}

export function ListingsBrowser({
  initialListings,
  initialTotal,
  initialSubject,
  initialQuery,
}: {
  initialListings: listing[];
  initialTotal: number;
  initialSubject: string;
  initialQuery: string;
}) {
  const pathname = usePathname();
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

  const TYPES = ["En ligne", "Présentiel", "Hybride"];

  const [listings, setListings] = useState<listing[]>(initialListings);
  const [totalListings, setTotalListings] = useState(initialTotal);

  const [subjectHover, setSubjectHover] = useState(false);
  const [gradeHover, setGradeHover] = useState(false);
  const [typeHover, setTypeHover] = useState(false);
  const [locationHover, setLocationHover] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const [tempQuery, setTempQuery] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);

  const [max_price, setMaxPrice] = useState("0");
  const [min_price, setMinPrice] = useState("0");

  const [temp_max, setTempMax] = useState("0");
  const [temp_min, setTempMin] = useState("0");

  const [pageNumber, setPageNumber] = useState(1);

  const [isLoading, setIsLoading] = useState(false);
  const lastRequest = useRef<string | null>(null);

  const { data: session } = authClient.useSession();
  const { isTutor } = useUserRole(session?.user?.id);
  const [review_content, setReviewContent] = useState("");

  const closeAll = () => {
    setSubjectHover(false);
    setGradeHover(false);
    setTypeHover(false);
    setLocationHover(false);
  };

  const clearFilters = () => {
    setSelectedSubject("");
    setSelectedGrade("");
    setSelectedType("");
    setSelectedLocation("");
    setMinPrice("0");
    setMaxPrice("0");
    setTempMax("0");
    setTempMin("0");
    setPageNumber(1);
    setIsLoading(true);
    closeAll();
  };

  const hasFilters =
    selectedSubject.length !== 0 ||
    selectedGrade.length !== 0 ||
    selectedType.length !== 0 ||
    selectedLocation.length != 0 ||
    Number(min_price) != 0 ||
    Number(max_price) != 0 ||
    Number(temp_max) != 0 ||
    Number(temp_min) != 0;

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("page", String(pageNumber));
    if (selectedSubject) params.set("subject", selectedSubject);
    if (selectedLocation) params.set("location", selectedLocation);
    if (selectedGrade) params.set("grade", selectedGrade);
    if (selectedType) params.set("type", selectedType);
    if (min_price) params.set("min_price", min_price.toString());
    if (max_price) params.set("max_price", max_price.toString());
    if (query) params.set("query", query.trim());

    const requestKey = params.toString();
    if (lastRequest.current === requestKey) {
      return;
    }
    const isInitialRequest = lastRequest.current === null;
    lastRequest.current = requestKey;
    if (isInitialRequest) return;

    const controller = new AbortController();
    fetch(`/api/listings?${params}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: { listings: listing[]; total: number }) => {
        setListings(data.listings);
        setTotalListings(data.total);
        setIsLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setListings([]);
        setTotalListings(0);
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [
    selectedSubject,
    selectedLocation,
    selectedGrade,
    selectedType,
    min_price,
    max_price,
    query,
    pageNumber,
  ]);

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
            <button className="is-active">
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

      <div className="listing-container">
        <div className="listing-search">
          <h1>Rechercher un cours</h1>
          <p>
            Parcourez les profils des tuteurs par matière, niveau scolaire et
            format. Contactez-les directement.
          </p>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Matière, nom ou ville..."
              value={tempQuery}
              onChange={(e) => {
                setTempQuery(e.target.value);
                setPageNumber(1);
              }}
              onKeyDown={(event) => {
                if (event.key == "Enter") {
                  setQuery(tempQuery);
                  setPageNumber(1);
                  setIsLoading(true);
                }
              }}
            />
            <button
              className="search-button"
              onClick={() => {
                setQuery(tempQuery);
                setPageNumber(1);
                setMaxPrice(temp_max);
                setMinPrice(temp_min);
                setIsLoading(true);
              }}
            >
              Rechercher
            </button>
          </div>
        </div>

        <div className="listing-content">
          <div className="filters">
            <div
              className={`dropdown ${selectedSubject ? "active" : ""}`}
              onClick={() => {
                const next = !subjectHover;
                closeAll();
                setSubjectHover(next);
              }}
            >
              <p>{selectedSubject == "" ? "Matière" : selectedSubject}</p>
              <ul
                className={`dropdown-menu ${subjectHover ? "open" : ""}`}
                onMouseLeave={() => setSubjectHover(false)}
              >
                {SUBJECTS.map((subject) => (
                  <li key={subject}>
                    <button
                      type="button"
                      className={selectedSubject === subject ? "selected" : ""}
                      onClick={() => {
                        setSelectedSubject(subject);
                        setSubjectHover(false);
                        setPageNumber(1);
                        setIsLoading(true);
                        if (selectedSubject == subject) {
                          setSelectedSubject("");
                        }
                      }}
                    >
                      {subject}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`dropdown ${selectedGrade ? "active" : ""}`}
              onClick={() => {
                const next = !gradeHover;
                closeAll();
                setGradeHover(next);
              }}
            >
              <p>{selectedGrade == "" ? "Niveau" : selectedGrade}</p>
              <ul
                className={`dropdown-menu ${gradeHover ? "open" : ""}`}
                onMouseLeave={() => setGradeHover(false)}
              >
                {GRADES.map((grade) => (
                  <li key={grade}>
                    <button
                      type="button"
                      className={selectedGrade === grade ? "selected" : ""}
                      onClick={() => {
                        setSelectedGrade(grade);
                        setGradeHover(false);
                        setPageNumber(1);
                        setIsLoading(true);
                        if (selectedGrade == grade) {
                          setSelectedGrade("");
                        }
                      }}
                    >
                      {grade}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`dropdown ${selectedType ? "active" : ""}`}
              onClick={() => {
                const next = !typeHover;
                closeAll();
                setTypeHover(next);
              }}
            >
              <p>{selectedType == "" ? "Type" : selectedType}</p>
              <ul
                className={`dropdown-menu ${typeHover ? "open" : ""}`}
                onMouseLeave={() => setTypeHover(false)}
              >
                {TYPES.map((type) => (
                  <li key={type}>
                    <button
                      type="button"
                      className={selectedType === type ? "selected" : ""}
                      onClick={() => {
                        setSelectedType(type);
                        setTypeHover(false);
                        setPageNumber(1);
                        setIsLoading(true);
                        if (selectedType == type) {
                          setSelectedType("");
                        }
                      }}
                    >
                      {type}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`dropdown ${selectedLocation ? "active" : ""}`}
              onClick={() => {
                const next = !locationHover;
                closeAll();
                setLocationHover(next);
              }}
            >
              <p>
                {selectedLocation == "" ? "Localisation" : selectedLocation}
              </p>
              <ul
                className={`dropdown-menu ${locationHover ? "open" : ""}`}
                onMouseLeave={() => setLocationHover(false)}
              >
                {CITIES.map((location) => (
                  <li key={location}>
                    <button
                      type="button"
                      className={
                        selectedLocation === location ? "selected" : ""
                      }
                      onClick={() => {
                        setSelectedLocation(location);
                        setLocationHover(false);
                        setPageNumber(1);
                        setIsLoading(true);
                        if (selectedLocation == location) {
                          setSelectedLocation("");
                        }
                      }}
                    >
                      {location}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="price-filter">
              <label htmlFor="">Minimum</label>
              <div className="price-input">
                <input
                  type="number"
                  placeholder="0"
                  min={0}
                  max={20000}
                  value={temp_min}
                  onChange={(event) => setTempMin(event.target.value)}
                  onKeyDown={(e) => {
                    if (e.key == "Enter") {
                      setMinPrice(temp_min);
                      setPageNumber(1);
                      setIsLoading(true);
                    }
                  }}
                />
                <button onClick={() => setTempMin("0")}>Réinitialiser</button>
              </div>
              <label htmlFor="">Maximum</label>
              <div className="price-input">
                <input
                  type="number"
                  placeholder="0"
                  min={0}
                  max={20000}
                  value={temp_max}
                  onChange={(event) => setTempMax(event.target.value)}
                  onKeyDown={(e) => {
                    if (e.key == "Enter") {
                      setMaxPrice(temp_max);
                      setPageNumber(1);
                      setIsLoading(true);
                    }
                  }}
                />
                <button onClick={() => setTempMax("0")}>Réinitialiser</button>
              </div>
            </div>

            <button
              type="button"
              className="filter-cleaner"
              onClick={clearFilters}
              disabled={!hasFilters}
              style={{ opacity: hasFilters ? 1 : 0.4 }}
            >
              Retirer les filtres
            </button>
          </div>

          <div
            style={{
              width: 100 + "%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {isLoading ? (
              <ListingsGridSkeleton />
            ) : (
              <div className="listing">
                {listings.length === 0 ? (
                  hasFilters ? (
                    <p
                      style={{
                        gridColumn: "1 / -1",
                        color: "var(--grey-500)",
                        fontSize: 14,
                      }}
                    >
                      Aucune annonce ne correspond à vos filtres. Essayez de les
                      retirer.
                    </p>
                  ) : (
                    <p
                      style={{
                        gridColumn: "1 / -1",
                        color: "var(--grey-500)",
                        fontSize: 14,
                      }}
                    >
                      Aucune annonce pour le moment.
                    </p>
                  )
                ) : (
                  listings.map((p) => (
                    <ListingCard element={p} key={p.listing_id} />
                  ))
                )}
              </div>
            )}
            {totalListings > LISTINGS_PER_PAGE && (
              <div className="page-button">
                <button
                  disabled={pageNumber === 1}
                  onClick={() => {
                    if (pageNumber > 1) {
                      setIsLoading(true);
                      setPageNumber((prev) => prev - 1);
                    }
                  }}
                >
                  Précédent
                </button>
                <button
                  disabled={
                    pageNumber >= Math.ceil(totalListings / LISTINGS_PER_PAGE)
                  }
                  onClick={() => {
                    if (
                      pageNumber <
                      Math.ceil(totalListings / LISTINGS_PER_PAGE)
                    ) {
                      setIsLoading(true);
                      setPageNumber((prev) => prev + 1);
                    }
                  }}
                >
                  Suivant
                </button>
              </div>
            )}
          </div>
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

function ListingCard({ element }: { element: listing }) {
  return (
    <Link href={`/listings/${element.listing_id}`} className="nav-link">
      <div className="posting">
        <h4>{element.title}</h4>
        <div className="posting-details">
          <h5>
            <span>Matière</span>
            <span>{element.subject}</span>
          </h5>
          <h5>
            <span>Localisation</span>
            <span>{element.location}</span>
          </h5>
          <h5>
            <span>Type</span>
            <span>{element.type}</span>
          </h5>
        </div>
        <h5 className="posting-price">
          <span>Tarif horaire</span>
          <span>{element.hourly_price} DH / h</span>
        </h5>
      </div>
    </Link>
  );
}
