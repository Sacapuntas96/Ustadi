"use client";
import { useEffect, useState, Suspense } from "react";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";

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

function ListingContent() {
  const pathname = usePathname();
  const SUBJECTS = [
    "Français",
    "Arabe",
    "Amazighe",
    "Anglais",
    "Espagnol",
    "Mathématiques",
    "Physique-Chimie",
    "Sciences de la Vie et de la Terre (SVT)",
    "Histoire-Géographie",
    "Éducation islamique",
    "Philosophie",
    "Informatique",
    "Technologie",
    "Éducation physique et sportive",
    "Éducation artistique",
  ];

  const GRADES = [
    "CP",
    "CE1",
    "CE2",
    "CM1",
    "CM2",
    "6ème",
    "5ème",
    "4ème",
    "3ème",
    "Seconde",
    "Première",
    "Terminale",
    "Bac+1",
    "Bac+2",
    "Bac+3",
  ];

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

  const TYPES = ["Distanciel", "Présentiel", "Hybride"];

  const passed_subject = useSearchParams()?.get("subject");
  const passed_query = useSearchParams()?.get("query");

  const [listings, setListings] = useState<listing[]>([]);

  const [subjectHover, setSubjectHover] = useState(false);
  const [gradeHover, setGradeHover] = useState(false);
  const [typeHover, setTypeHover] = useState(false);
  const [locationHover, setLocationHover] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState(passed_subject || "");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const [tempQuery, setTempQuery] = useState(passed_query || "");
  const [query, setQuery] = useState(passed_query || "");

  const [max_price, setMaxPrice] = useState("0");
  const [min_price, setMinPrice] = useState("0");

  const [temp_max, setTempMax] = useState("0");
  const [temp_min, setTempMin] = useState("0");

  const MAX_LISTING_PER_PAGE = 15;
  const [pageNumber, setPageNumber] = useState(1);

  const [isLoading, setIsLoading] = useState(true);

  const { data: session, isPending } = authClient.useSession();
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
    if (selectedSubject) params.set("subject", selectedSubject);
    if (selectedLocation) params.set("location", selectedLocation);
    if (selectedGrade) params.set("grade", selectedGrade);
    if (selectedType) params.set("type", selectedType);
    if (min_price) params.set("min_price", min_price.toString());
    if (max_price) params.set("max_price", max_price.toString());
    if (query) params.set("query", query.trim());
    fetch(`/api/listings?${params}`)
      .then((res) => res.json())
      .then((data) => {
        setListings(data);
        setIsLoading(false);
      });
  }, [
    selectedSubject,
    selectedLocation,
    selectedGrade,
    selectedType,
    min_price,
    max_price,
    query,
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
          <Link href={"/listing"} className="nav-link">
            <button className="is-active">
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
              <Link className="nav-link" href="/listing-creation"><button className="login">Poster une annonce</button></Link>
              <button className="profile"></button>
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
              placeholder="Rechercher par sujet, nom ou ville…"
              value={tempQuery}
              onChange={(e) => {
                setTempQuery(e.target.value);
                setPageNumber(1);
              }}
              onKeyDown={(event) => {
                if (event.key == "Enter") {
                  setQuery(tempQuery);
                  setPageNumber(1);
                }
              }}
            />
            <button
              className="search-button"
              onClick={() => {
                setQuery(tempQuery);
                setPageNumber(1);
                setMaxPrice(temp_max);
                setMinPrice(min_price);
              }}
            >
              Recherche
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
              <p>{selectedGrade == "" ? "Classe" : selectedGrade}</p>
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
              <div className="loader"></div>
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
                      Aucune annonce n&apos;existe.
                    </p>
                  )
                ) : (
                  listings
                    .slice(
                      (pageNumber - 1) * MAX_LISTING_PER_PAGE,
                      pageNumber * MAX_LISTING_PER_PAGE,
                    )
                    .map((p) => <ListingCard element={p} key={p.listing_id} />)
                )}
              </div>
            )}
            {listings.length / MAX_LISTING_PER_PAGE > 1 && (
              <div className="page-button">
                <button
                  onClick={() =>
                    pageNumber > 1
                      ? setPageNumber((prev) => prev - 1)
                      : setPageNumber((prev) => prev)
                  }
                >
                  Retour
                </button>
                <button
                  onClick={() =>
                    pageNumber < listings.length / MAX_LISTING_PER_PAGE
                      ? setPageNumber((prev) => prev + 1)
                      : setPageNumber((prev) => prev)
                  }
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

function ListingCard({ element }: { element: listing }) {
  return (
    <Link href={`/listing-page?id=${element.listing_id}`} className="nav-link">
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

export default function Listing() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <ListingContent />
    </Suspense>
  );
}
