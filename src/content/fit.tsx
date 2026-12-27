import {
  Callout,
  DataTable,
  H3,
  Placeholder,
  Step,
  Steps,
} from "@/components/content";
import { WeldInspection3D } from "@/components/inspection-3d";

export function FitChapter() {
  return (
    <>
      <Callout kind="astuce">
        <p className="mb-0">
          Les <Placeholder>xxx</Placeholder> sont propres à chaque contrôle (référence pièce,
          cotes, n° d'appareil). C'est la <strong>structure</strong> qu'il faut connaître par
          cœur — c'est ce que le correcteur de FIT note.
        </p>
      </Callout>

      <div className="[counter-reset:step]">
        <Steps ot>
          <Step title="Objet">
            <p>
              Instruction de contrôle manuel à 100 % de la face supérieure de livraison.
              Examen ultrasons à 100 % d'une plaque acier, référence{" "}
              <Placeholder>xxx</Placeholder>, épaisseur <Placeholder>xxx</Placeholder>, largeur{" "}
              <Placeholder>xxx</Placeholder>, longueur <Placeholder>xxx</Placeholder>, selon la{" "}
              <strong>NF EN 10160</strong>.
            </p>
          </Step>
          <Step title="Références normatives">
            <DataTable
              headers={["Référence", "Rôle", "Statut"]}
              rows={[
                ["NF EN ISO 9712", "Certification du personnel", "Édition à vérifier dans le référentiel contractuel"],
                ["ISO 2400", "Bloc étalon n° 1 (V1)", "Édition à vérifier dans le sujet"],
                ["ISO 7963", "Bloc étalon n° 2 (V2)", "Édition à vérifier dans le sujet"],
                ["NF EN ISO 22232-1", "Caractérisation — appareils", "Édition publiée applicable à confirmer"],
                ["NF EN ISO 22232-2", "Caractérisation — traducteurs", "Édition publiée applicable à confirmer"],
                ["NF EN ISO 22232-3", "Caractérisation — équipement complet", "Édition publiée applicable à confirmer"],
                ["NF EN 10160", "US des produits plats acier", "Édition exigée par le sujet / contrat"],
                ["NF EN 10228-3", "US des pièces forgées ferritiques / martensitiques", "Édition exigée par le sujet / contrat"],
              ]}
            />
            <Callout kind="savoir">
              <p className="mb-0">
                <strong>À retenir — ISO 22232 :</strong> la série ISO 22232 est la base de la
                caractérisation des appareils, traducteurs et équipements US. Pour un contrôle réel,
                on applique l'édition exigée par le contrat, le code et la procédure approuvée ;
                les états de révision ou les projets ne remplacent pas une norme publiée.
              </p>
            </Callout>
          </Step>
          <Step title="Qualification">
            <ul className="mb-0">
              <li>
                Validation selon l'organisation de certification et la procédure applicable ; le niveau de certification requis doit être celui prévu par le sujet ou le système qualité.
              </li>
              <li>
                L'opérateur est au minimum <strong>niveau 1</strong> selon NF EN ISO 9712.
              </li>
              <li>Acuité visuelle conforme aux exigences applicables de certification et de l'employeur.</li>
            </ul>
          </Step>
          <Step title="Hygiène et sécurité">
            <ul className="mb-0">
              <li>Port des EPI.</li>
              <li>Règles de l'entreprise et de la zone (pont, pièce sur chandelles, etc.).</li>
            </ul>
          </Step>
          <Step title="Matériels, produits, équipements">
            <ul className="mb-0">
              <li>
                Appareil US réf. <Placeholder>xxx</Placeholder>, marque{" "}
                <Placeholder>xxx</Placeholder>, vérifié le <Placeholder>xxx</Placeholder>.
              </li>
              <li>
                Traducteur type <Placeholder>xxx</Placeholder>, f ={" "}
                <Placeholder>xxx</Placeholder>, Ø <Placeholder>xxx</Placeholder>.
              </li>
              <li>
                Bloc V1 n° <Placeholder>xxx</Placeholder>, couplant{" "}
                <Placeholder>xxx</Placeholder>.
              </li>
              <li>Cale à gradins pour la CAD + plexi, réglet, craie, chiffon.</li>
            </ul>
          </Step>
          <Step title="Préparation avant contrôle">
            <ul className="mb-0">
              <li>Enlever poussière / calamine adhérente.</li>
              <li>Dégraisser, contrôle d'aspect.</li>
              <li>Vérifier les marquages (identité de la pièce).</li>
            </ul>
          </Step>
          <Step title="Calibration">
            <ul className="mb-0">
              <li>
                Bloc étalon n°1 / V1 : réglages et vérifications selon la procédure applicable, la
                norme choisie pour caractériser l'équipement et les caractéristiques du traducteur
                (notamment distance, linéarité et paramètres requis).
              </li>
              <li>Cale à gradins : CAD, courbe infinie et courbe Ø5, sur 5 points.</li>
            </ul>
          </Step>
          <Step title="Mode opératoire">
            <ul className="mb-0">
              <li>Recontrôler marquage, aspect, propreté, validité du matériel.</li>
              <li>Étalonnage distance, échelle 50 mm.</li>
              <li>CAD 5 points, infinie + Ø5.</li>
              <li>
                Contrôle 100 % ; recouvrement et vitesse de balayage définis explicitement par la procédure,
                le produit et le sujet.
              </li>
              <li>
                Indications et modalités de délimitation selon les seuils, critères et règles de dimensionnement
                fixés par le sujet / code applicable.
              </li>
              <li>Cartographie + tableau des indications.</li>
            </ul>
          </Step>
          <Step title="Seuil de notation">
            <p className="mb-0 text-ink-muted">→ voir le sujet (spécifique à chaque contrôle).</p>
          </Step>
          <Step title="Critères d'acceptation">
            <p className="mb-0 text-ink-muted">→ voir le sujet (spécifique à chaque contrôle).</p>
          </Step>
          <Step title="Consignation des résultats">
            <p>Cartographie + rapport contenant au minimum :</p>
            <ul className="mb-0">
              <li>
                N° de pièce, cotes, date, nom et niveau du contrôleur, type et n° appareil /
                palpeur.
              </li>
              <li>Norme → NF EN 10160 (dans cet exemple plaque ; vérifier l'édition demandée et toute révision applicable).</li>
              <li>Critère d'acceptation → sujet.</li>
              <li>
                Sanction : <strong>accepté</strong> ou <strong>rebut</strong>.
              </li>
              <li>Repère d'axes et échelles sur la cartographie.</li>
            </ul>
          </Step>
          <Step title="Opérations après contrôle">
            <ul className="mb-0">
              <li>Indications vues par le niveau 2 pour décision.</li>
              <li>Triage bon / mauvais, nettoyage des pièces bonnes.</li>
            </ul>
          </Step>
        </Steps>
      </div>

      <H3 id="soudures">Contrôle des soudures — défauts et stratégie</H3>
      <WeldInspection3D />
      <p>
        Le contrôle de soudures est l'application centrale du UT2 : c'est là que le choix des
        angles, des faces de balayage et des niveaux d'essai se joue. Le cadre usuel est{" "}
        <strong>EN ISO 17640</strong> (techniques, niveaux d'essai A à D et évaluation), avec
        les niveaux d'acceptation d'<strong>EN ISO 11666</strong> et la caractérisation des
        discontinuités selon <strong>EN ISO 23279</strong> ; les règles générales des CND de
        soudures relèvent d'EN ISO 17635. Le niveau d'essai (A, B, C ou D) fixe la couverture
        et la probabilité de détection attendues : il se choisit selon le code et la qualité
        visée, pas selon l'habitude.
      </p>
      <DataTable
        headers={["Défaut de soudage", "Ce que l'US voit", "Réflexe de contrôle"]}
        rows={[
          [
            "Fissure (à chaud, à froid, de cratère)",
            "Réflecteur plan, écho franc surtout quand le faisceau est perpendiculaire au plan de fissure ; souvent au pied ou en racine",
            "Angles croisés (45°/60°/70°), balayage des deux faces si accessibles, confirmation par l'autre côté",
          ],
          [
            "Manque de fusion (bord, entre passes)",
            "Réflecteur plan orienté comme le chanfrein ; écho qui « suit » la géométrie du joint",
            "Angle adapté à l'angle du chanfrein, balayage en zigzag + orientation, croiser avec un second angle",
          ],
          [
            "Manque de pénétration",
            "Indication en racine, écho proche du parcours du ½ skip, souvent symétrique",
            "Vérifier en racine depuis les deux côtés ; distinguer de l'écho de géométrie de la racine",
          ],
          [
            "Inclusions (laitier, oxyde)",
            "Échos moins nets, plus diffus, amplitude modérée, souvent allongés dans le cordon",
            "Dimensionner en longueur (−6 dB / −20 dB selon le code), caractériser avant de conclure",
          ],
          [
            "Porosités / soufflures",
            "Petits échos multiples, diffus, sans orientation nette",
            "Amplitude faible : ne pas surdimensionner ; comparer aux critères d'acceptation du code",
          ],
          [
            "Caniveau, excès de pénétration, défauts de forme",
            "Échos de géométrie en surface ou en racine, parfois confondus avec des défauts internes",
            "Contrôle visuel d'abord ; cartographier la géométrie avant d'interpréter les échos",
          ],
        ]}
      />
      <ul>
        <li>
          <strong>Stratégie de balayage</strong> : couvrir le volume de la soudure et sa zone
          affectée thermiquement avec les skips nécessaires (½ skip et skip complet selon
          l'épaisseur), depuis chaque face accessible ; un défaut plan n'est vu que si le
          faisceau le frappe assez perpendiculairement — d'où plusieurs angles.
        </li>
        <li>
          <strong>Échos de géométrie</strong> : racine, contre-soudure, désalignement et bords
          du cordon produisent des échos prévisibles. Les convertir en (s, d) avec l'épaisseur
          (chapitre Géométrie) avant de conclure à un défaut.
        </li>
        <li>
          <strong>Caractérisation</strong> : avant la sanction, on distingue défaut plan
          (fissure, manque de fusion — généralement les plus pénalisés par les critères) et
          défaut volumique (inclusion, porosité) par le comportement de l'écho au balayage ;
          c'est l'objet d'EN ISO 23279.
        </li>
        <li>
          <strong>Réglages vérifiés</strong> : distance et sensibilité réglées avant le contrôle
          et revérifiées périodiquement pendant le contrôle (EN ISO 17640 prévoit des
          vérifications au moins toutes les 4 h et en fin de contrôle, avec actions correctives
          selon l'écart constaté) ; température de la pièce compatible avec le réglage.
        </li>
      </ul>

      <H3 id="memo">Mémo de rédaction</H3>
      <Callout kind="savoir">
        <p className="mb-0">
          Un niveau 2 rédige l'instruction pour un niveau 1 : phrases impératives, valeurs
          chiffrées, pas de « éventuellement ». Tout ce que l'opérateur ne peut pas décider tout
          seul (seuil, sanction, zone) doit être écrit. Les xxx, tu les tires du sujet, pas de ta
          mémoire.
        </p>
      </Callout>
    </>
  );
}
