import type { ReactNode } from "react";

function SkeletonHeader() {
  return (
    <div className="skeleton-page-header" aria-hidden="true">
      <span className="skeleton" style={{ height: 24, width: 100 }} />
      <div className="skeleton-row" style={{ gap: 20 }}>
        <span className="skeleton" style={{ height: 14, width: 58 }} />
        <span className="skeleton" style={{ height: 14, width: 68 }} />
        <span className="skeleton" style={{ height: 14, width: 56 }} />
        <span className="skeleton" style={{ height: 14, width: 38 }} />
      </div>
      <div className="skeleton-row" style={{ gap: 8 }}>
        <span className="skeleton" style={{ height: 38, width: 132 }} />
        <span
          className="skeleton skeleton-circle"
          style={{ height: 38, width: 38 }}
        />
      </div>
    </div>
  );
}

function SkeletonShell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className="skeleton-page"
      role="status"
      aria-busy="true"
      aria-label={label}
    >
      <SkeletonHeader />
      {children}
    </div>
  );
}

export function ListingsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="listing"
      role="status"
      aria-busy="true"
      aria-label="Chargement des annonces"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div className="posting skeleton-card" key={index} aria-hidden="true">
          <div className="skeleton-card-title">
            <span className="skeleton" style={{ height: 20, width: "80%" }} />
          </div>
          <div className="posting-details">
            <h5>
              <span className="skeleton" style={{ height: 13, width: 52 }} />
              <span className="skeleton" style={{ height: 14, width: 92 }} />
            </h5>
            <h5>
              <span className="skeleton" style={{ height: 13, width: 76 }} />
              <span className="skeleton" style={{ height: 14, width: 84 }} />
            </h5>
            <h5>
              <span className="skeleton" style={{ height: 13, width: 36 }} />
              <span className="skeleton" style={{ height: 14, width: 74 }} />
            </h5>
          </div>
          <div className="posting-price">
            <span className="skeleton" style={{ height: 13, width: 78 }} />
            <span className="skeleton" style={{ height: 20, width: 88 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ListingDetailContentSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Chargement de l'annonce">
      <div className="listing-page-eyebrow">
        <span className="skeleton" style={{ height: 14, width: 112 }} />
      </div>
      <div style={{ marginTop: 8 }}>
        <span className="skeleton" style={{ height: 32, width: "74%" }} />
      </div>

      <div className="listing-page-tags">
        <span className="skeleton skeleton-tag" style={{ width: 78 }} />
        <span className="skeleton skeleton-tag" style={{ width: 98 }} />
        <span className="skeleton skeleton-tag" style={{ width: 86 }} />
      </div>

      <dl className="listing-page-details">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index}>
            <dt>
              <span className="skeleton" style={{ height: 12, width: "44%" }} />
            </dt>
            <dd>
              <span className="skeleton" style={{ height: 17, width: "68%" }} />
            </dd>
          </div>
        ))}
      </dl>

      <section className="listing-page-description">
        <span
          className="skeleton"
          style={{ height: 19, width: 112, marginBottom: 14 }}
        />
        <div className="skeleton-stack" style={{ gap: 10 }}>
          <span className="skeleton" style={{ height: 14, width: "100%" }} />
          <span className="skeleton" style={{ height: 14, width: "95%" }} />
          <span className="skeleton" style={{ height: 14, width: "68%" }} />
        </div>
      </section>
    </div>
  );
}

export function ListingDetailSideSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Chargement des détails">
      <div className="listing-page-side-label">
        <span className="skeleton" style={{ height: 13, width: 42 }} />
      </div>
      <div className="listing-page-price" style={{ marginTop: 8 }}>
        <span className="skeleton" style={{ height: 30, width: "66%" }} />
      </div>
      <span className="skeleton" style={{ height: 44, width: "100%" }} />
      <div className="skeleton-stack" style={{ gap: 8, marginTop: 14 }}>
        <span className="skeleton" style={{ height: 13, width: "92%" }} />
        <span className="skeleton" style={{ height: 13, width: "60%" }} />
      </div>
    </div>
  );
}

export function ListingDetailRelatedSkeleton() {
  return (
    <div
      className="listing-page-related-skeleton"
      role="status"
      aria-busy="true"
      aria-label="Chargement des annonces suggérées"
    >
      <span className="skeleton" style={{ height: 19, width: 172 }} />
      <div className="listing-page-related-skeleton-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            className="listing-page-related-skeleton-card"
            key={index}
          >
            <span className="skeleton" style={{ height: 18, width: "72%" }} />
            <span className="skeleton" style={{ height: 13, width: "48%" }} />
            <span className="skeleton" style={{ height: 13, width: "84%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Chargement du profil">
      <div className="listing-page-back">
        <span className="skeleton" style={{ height: 15, width: 152 }} />
      </div>

      <div className="listing-page-grid">
        <article className="listing-page-content">
          <div className="profile-head">
            <span
              className="skeleton skeleton-circle"
              style={{ width: 64, height: 64, flexShrink: 0 }}
            />
            <div className="skeleton-stack" style={{ gap: 8, flex: 1 }}>
              <span className="skeleton" style={{ height: 13, width: 84 }} />
              <span className="skeleton" style={{ height: 28, width: "52%" }} />
            </div>
          </div>

          <div className="listing-page-tags">
            <span className="skeleton skeleton-tag" style={{ width: 108 }} />
            <span className="skeleton skeleton-tag" style={{ width: 86 }} />
          </div>

          <dl className="listing-page-details">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                <dt>
                  <span
                    className="skeleton"
                    style={{ height: 12, width: "48%" }}
                  />
                </dt>
                <dd>
                  <span
                    className="skeleton"
                    style={{ height: 17, width: "66%" }}
                  />
                </dd>
              </div>
            ))}
          </dl>

          <section className="listing-page-description">
            <span
              className="skeleton"
              style={{ height: 19, width: 92, marginBottom: 12 }}
            />
            <div className="skeleton-stack" style={{ gap: 10 }}>
              <span className="skeleton" style={{ height: 14, width: "100%" }} />
              <span className="skeleton" style={{ height: 14, width: "90%" }} />
              <span className="skeleton" style={{ height: 14, width: "62%" }} />
            </div>
          </section>

          <section className="listing-page-description">
            <span
              className="skeleton"
              style={{ height: 19, width: 58, marginBottom: 12 }}
            />
            <div className="skeleton-stack" style={{ gap: 8 }}>
              <span className="skeleton" style={{ height: 14, width: "45%" }} />
            </div>
          </section>

          <section className="listing-page-description">
            <span
              className="skeleton"
              style={{ height: 19, width: 168, marginBottom: 14 }}
            />
            <div className="profile-listings">
              {Array.from({ length: 2 }).map((_, index) => (
                <div className="posting skeleton-card" key={index} aria-hidden="true">
                  <div className="skeleton-card-title">
                    <span
                      className="skeleton"
                      style={{ height: 18, width: "82%" }}
                    />
                  </div>
                  <div className="posting-details">
                    <h5>
                      <span className="skeleton" style={{ height: 13, width: 38 }} />
                      <span className="skeleton" style={{ height: 14, width: 72 }} />
                    </h5>
                    <h5>
                      <span className="skeleton" style={{ height: 13, width: 48 }} />
                      <span className="skeleton" style={{ height: 14, width: 64 }} />
                    </h5>
                    <h5>
                      <span className="skeleton" style={{ height: 13, width: 36 }} />
                      <span className="skeleton" style={{ height: 14, width: 68 }} />
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>

        <aside className="listing-page-side">
          <div className="listing-page-side-label">
            <span className="skeleton" style={{ height: 13, width: 84 }} />
          </div>
          <div className="listing-page-price" style={{ marginTop: 8 }}>
            <span className="skeleton" style={{ height: 30, width: "58%" }} />
          </div>
          <div className="listing-page-price">
            <span className="skeleton" style={{ height: 30, width: "44%" }} />
          </div>
          <span className="skeleton" style={{ height: 44, width: "100%" }} />
          <div className="skeleton-stack" style={{ gap: 8, marginTop: 14 }}>
            <span className="skeleton" style={{ height: 13, width: "88%" }} />
            <span className="skeleton" style={{ height: 13, width: "54%" }} />
          </div>
        </aside>
      </div>
    </div>
  );
}

export function ProfilePageSkeleton() {
  return (
    <SkeletonShell label="Chargement du profil">
      <main className="listing-page-container">
        <ProfileSkeleton />
      </main>
    </SkeletonShell>
  );
}

export function ListingDetailPageSkeleton() {
  return (
    <SkeletonShell label="Chargement de l'annonce">
      <main className="listing-page-container">
        <div className="listing-page-back">
          <span className="skeleton" style={{ height: 15, width: 152 }} />
        </div>
        <div className="listing-page-grid">
          <article className="listing-page-content">
            <ListingDetailContentSkeleton />
          </article>
          <aside className="listing-page-side">
            <ListingDetailSideSkeleton />
          </aside>
        </div>
      </main>
    </SkeletonShell>
  );
}

export function ListingsPageSkeleton() {
  return (
    <SkeletonShell label="Chargement des annonces">
      <div className="listing-container">
        <div className="listing-search">
          <span className="skeleton" style={{ height: 34, width: 280 }} />
          <span
            className="skeleton"
            style={{ height: 16, width: "min(520px, 100%)", marginTop: 10 }}
          />
          <span
            className="skeleton"
            style={{ height: 48, width: "min(760px, 100%)", marginTop: 20 }}
          />
          <div
            className="skeleton-row"
            style={{ gap: 10, flexWrap: "wrap", marginTop: 16 }}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                className="skeleton skeleton-pill"
                key={index}
                style={{ height: 36, width: index === 4 ? 116 : 96 }}
              />
            ))}
          </div>
        </div>
        <ListingsGridSkeleton />
      </div>
    </SkeletonShell>
  );
}

export function ListingCreationSkeleton() {
  return (
    <div
      className="listing-creation-container"
      role="status"
      aria-busy="true"
      aria-label="Chargement du formulaire"
    >
      <span
        className="skeleton"
        style={{ height: 30, width: 230, marginBottom: 24 }}
      />
      <div className="listing-creation-form">
        <div className="skeleton-full-row">
          <span className="skeleton" style={{ height: 14, width: 48 }} />
          <span className="skeleton" style={{ height: 42, width: "100%" }} />
        </div>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index}>
            <span className="skeleton" style={{ height: 14, width: "38%" }} />
            <span className="skeleton" style={{ height: 42, width: "100%" }} />
          </div>
        ))}
        <div className="skeleton-full-row">
          <span className="skeleton" style={{ height: 14, width: 96 }} />
          <span className="skeleton" style={{ height: 126, width: "100%" }} />
        </div>
        <span
          className="skeleton skeleton-full-row"
          style={{ height: 44, width: "100%" }}
        />
      </div>
    </div>
  );
}

export function ListingCreationPageSkeleton() {
  return (
    <SkeletonShell label="Chargement du formulaire">
      <div className="listing-creation-content">
        <ListingCreationSkeleton />
      </div>
    </SkeletonShell>
  );
}

export function AuthFormSkeleton() {
  return (
    <div className="container">
      <div className="landscape">
        <span
          className="skeleton"
          style={{ height: 40, width: 140, opacity: 0.35 }}
        />
      </div>
      <div className="filler">
        <div
          className="skeleton-stack skeleton-auth-form"
          role="status"
          aria-busy="true"
          aria-label="Chargement"
        >
          <div className="skeleton-stack" style={{ gap: 8 }}>
            <span className="skeleton" style={{ height: 14, width: 120 }} />
            <span className="skeleton" style={{ height: 44, width: "100%" }} />
          </div>
          <div className="skeleton-stack" style={{ gap: 8 }}>
            <span className="skeleton" style={{ height: 14, width: 100 }} />
            <span className="skeleton" style={{ height: 44, width: "100%" }} />
          </div>
          <span className="skeleton" style={{ height: 44, width: "100%" }} />
          <span className="skeleton" style={{ height: 14, width: 180 }} />
        </div>
      </div>
    </div>
  );
}

export function ContactPageSkeleton() {
  return (
    <SkeletonShell label="Chargement de la page contact">
      <main className="contact-content">
        <section className="contact-container">
          <span className="skeleton" style={{ height: 13, width: 64 }} />
          <span
            className="skeleton"
            style={{ height: 32, width: 220, marginTop: 10 }}
          />
          <div className="skeleton-stack" style={{ gap: 8, marginTop: 12 }}>
            <span className="skeleton" style={{ height: 15, width: "86%" }} />
            <span className="skeleton" style={{ height: 15, width: "54%" }} />
          </div>
          <div className="skeleton-stack" style={{ gap: 12, marginTop: 28 }}>
            <span className="skeleton" style={{ height: 14, width: 124 }} />
            <span className="skeleton" style={{ height: 130, width: "100%" }} />
            <div
              className="skeleton-row"
              style={{ justifyContent: "space-between", marginTop: 4 }}
            >
              <span className="skeleton" style={{ height: 13, width: 64 }} />
              <span className="skeleton" style={{ height: 42, width: 120 }} />
            </div>
          </div>
        </section>
      </main>
    </SkeletonShell>
  );
}

export function HelpPageSkeleton() {
  return (
    <SkeletonShell label="Chargement de la page d'aide">
      <div className="get-help-content">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            className="skeleton-stack"
            style={{ gap: 10, marginBottom: 32 }}
            key={index}
          >
            <span
              className="skeleton"
              style={{
                height: 22,
                width: index % 2 === 0 ? "46%" : "38%",
                marginBottom: 4,
              }}
            />
            <span className="skeleton" style={{ height: 14, width: "100%" }} />
            <span className="skeleton" style={{ height: 14, width: "95%" }} />
            <span className="skeleton" style={{ height: 14, width: "78%" }} />
          </div>
        ))}
      </div>
    </SkeletonShell>
  );
}

export function PrivacyPageSkeleton() {
  return (
    <SkeletonShell label="Chargement de la politique de confidentialité">
      <div className="policy">
        <span className="skeleton" style={{ height: 34, width: "56%" }} />
        <span
          className="skeleton"
          style={{ height: 14, width: 210, marginTop: 10, marginBottom: 28 }}
        />
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            className="skeleton-stack"
            style={{ gap: 10, marginBottom: 28 }}
            key={index}
          >
            <span
              className="skeleton"
              style={{ height: 18, width: "36%", marginBottom: 4 }}
            />
            <span className="skeleton" style={{ height: 14, width: "100%" }} />
            <span className="skeleton" style={{ height: 14, width: "92%" }} />
            <span className="skeleton" style={{ height: 14, width: "68%" }} />
          </div>
        ))}
      </div>
    </SkeletonShell>
  );
}

export function HomePageSkeleton() {
  return (
    <SkeletonShell label="Chargement de la page d'accueil">
      <div
        className="hero"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <span
          className="skeleton"
          style={{ height: 48, width: "min(460px, 85%)" }}
        />
        <span
          className="skeleton"
          style={{ height: 48, width: "min(340px, 68%)" }}
        />
        <span
          className="skeleton"
          style={{ height: 18, width: "min(280px, 60%)", marginTop: 4 }}
        />
        <div
          className="catalog"
          style={{ width: "min(760px, 100%)", marginTop: 12 }}
        >
          <span
            className="skeleton"
            style={{ height: 52, width: "100%", borderRadius: "var(--radius)" }}
          />
          <div
            className="subjects"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              marginTop: 18,
            }}
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <span
                className="skeleton skeleton-pill"
                key={index}
                style={{
                  height: 36,
                  width: index % 3 === 0 ? 116 : index % 3 === 1 ? 88 : 138,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </SkeletonShell>
  );
}

export function PageFallbackSkeleton() {
  return (
    <SkeletonShell label="Chargement de la page">
      <main className="listing-page-container">
        <span className="skeleton" style={{ height: 32, width: "42%" }} />
        <span
          className="skeleton"
          style={{ height: 16, width: "68%", marginTop: 12 }}
        />
        <div className="skeleton-page-surface" style={{ marginTop: 24 }}>
          <dl className="listing-page-details">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                <dt>
                  <span
                    className="skeleton"
                    style={{ height: 12, width: "42%" }}
                  />
                </dt>
                <dd>
                  <span
                    className="skeleton"
                    style={{ height: 18, width: "74%" }}
                  />
                </dd>
              </div>
            ))}
          </dl>
          <div className="skeleton-stack" style={{ gap: 10, marginTop: 24 }}>
            <span className="skeleton" style={{ height: 14, width: "100%" }} />
            <span className="skeleton" style={{ height: 14, width: "92%" }} />
            <span className="skeleton" style={{ height: 14, width: "70%" }} />
          </div>
        </div>
      </main>
    </SkeletonShell>
  );
}
