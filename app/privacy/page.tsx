"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { useUserRole } from "@/lib/auth/use-user-role";
import { PrivacyPageSkeleton } from "@/components/Skeletons";

function PrivacyPolicyContent() {
  const pathname = usePathname()
  const [review_content, setReviewContent] = useState("");
    const { data: session, isPending } = authClient.useSession();
    const { isTutor } = useUserRole(session?.user?.id);
  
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

      <div className="policy">
        <h1>Politique de confidentialité</h1>
        <h4>Dernière mise à jour : 20 octobre 2026</h4>

        <h3>1. Introduction</h3>
        <p>
          Ustadi (« nous », « notre ») respecte votre vie privée. Cette
          politique explique quelles données personnelles nous recueillons,
          pourquoi nous les recueillons, comment nous les utilisons et les
          protégeons, ainsi que les droits dont vous disposez. En utilisant
          notre site, vous acceptez cette politique.
        </p>

        <h3>2. Qui sommes-nous ?</h3>
        <p>
          Responsable du traitement : [Nom ou raison sociale à compléter]
          <br />
          Adresse : [Adresse à compléter]
          <br />
          Contact : [Adresse e-mail à compléter]
        </p>

        <h3>3. Données que nous recueillons</h3>
        <ul>
          <li>
            Données du compte : nom d’utilisateur, adresse e-mail et mot de
            passe (stocké sous forme hachée).
          </li>
          <li>
            Données de vérification : codes à usage unique envoyés pour
            confirmer votre compte.
          </li>
          <li>
            Données techniques : adresse IP, type de navigateur, informations
            sur l’appareil et pages consultées, le cas échéant.
          </li>
          <li>
            Données d’utilisation : contenu que vous créez ou actions que vous
            effectuez sur le site, le cas échéant.
          </li>
          <li>Cookies : voir la section 8.</li>
        </ul>
        <p>
          Nous ne recueillons pas sciemment de données sensibles (santé,
          religion, données biométriques, etc.).
        </p>

        <h3>4. Utilisation de vos données</h3>
        <ul>
          <li>Créer et gérer votre compte.</li>
          <li>Vérifier votre identité et sécuriser votre compte.</li>
          <li>Fournir et améliorer nos services.</li>
          <li>
            Vous envoyer des messages liés au service (codes de vérification,
            alertes de sécurité et mises à jour de la politique).
          </li>
          <li>Prévenir la fraude et les abus.</li>
          <li>Respecter nos obligations légales.</li>
        </ul>

        <h3>5. Base juridique</h3>
        <p>
          Nous traitons vos données sur la base de votre consentement, de la
          nécessité de fournir le service demandé, de notre intérêt légitime à
          sécuriser et améliorer le site, ainsi que de nos obligations légales.
        </p>

        <h3>6. Partage de vos données</h3>
        <p>
          Nous ne vendons pas vos données personnelles. Nous pouvons uniquement
          les partager avec :
        </p>
        <ul>
          <li>
            Les prestataires qui nous aident à exploiter le site (hébergement,
            envoi d’e-mails, mesure d’audience) : [Prestataires à préciser].
          </li>
          <li>Les autorités, lorsque la loi l’exige.</li>
        </ul>

        <h3>7. Conservation des données</h3>
        <p>
          Nous conservons vos données tant que votre compte est actif ou aussi
          longtemps que nécessaire pour fournir le service. Vous pouvez
          demander leur suppression à tout moment. Certaines données peuvent
          être conservées plus longtemps lorsque la loi l’exige. Les codes de
          vérification expirent après [Durée à préciser].
        </p>

        <h3>8. Cookies</h3>
        <p>
          Nous utilisons des cookies pour les fonctions essentielles (session de
          connexion, sécurité) et, le cas échéant, la mesure d’audience. Vous
          pouvez les bloquer ou les supprimer dans les paramètres de votre
          navigateur, mais certaines fonctionnalités pourraient ne plus
          fonctionner.
        </p>

        <h3>9. Sécurité</h3>
        <p>
          Nous mettons en œuvre des mesures telles que le chiffrement HTTPS, le
          hachage des mots de passe et des contrôles d’accès. Aucun système
          n’est totalement sécurisé, mais nous faisons le nécessaire pour
          protéger vos données contre tout accès non autorisé, toute perte ou
          toute utilisation abusive.
        </p>

        <h3>10. Vos droits</h3>
        <p>Selon votre pays, vous pouvez disposer du droit de :</p>
        <ul>
          <li>Accéder à vos données.</li>
          <li>Rectifier les données inexactes.</li>
          <li>Demander la suppression de vos données.</li>
          <li>Limiter le traitement de vos données ou vous y opposer.</li>
          <li>Retirer votre consentement à tout moment.</li>
          <li>Recevoir une copie de vos données (portabilité).</li>
        </ul>
        <p>
          Pour exercer ces droits, contactez-nous à [Adresse e-mail à
          compléter]. Nous vous répondrons dans un délai de 30 jours.
        </p>

        <h3>11. Enfants</h3>
        <p>
          Ustadi n’est pas destiné aux enfants de moins de [Âge minimum à
          préciser]. Nous ne recueillons pas sciemment leurs données. Si vous
          pensez qu’un enfant nous a communiqué des données, contactez-nous et
          nous les supprimerons.
        </p>

        <h3>12. Transferts internationaux</h3>
        <p>
          Si vos données sont traitées en dehors de votre pays, nous veillons,
          le cas échéant, à ce que des garanties appropriées soient mises en
          place.
        </p>

        <h3>13. Modifications de cette politique</h3>
        <p>
          Nous pouvons mettre à jour cette politique. La date de dernière mise
          à jour indique la version la plus récente. Nous vous informerons de
          toute modification importante.
        </p>

        <h3>14. Contact</h3>
        <p>
          Pour toute question concernant cette politique : [Adresse e-mail à
          compléter].
        </p>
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

export default function PrivacyPolicy() {
  return (
    <Suspense fallback={<PrivacyPageSkeleton />}>
      <PrivacyPolicyContent />
    </Suspense>
  );
}
