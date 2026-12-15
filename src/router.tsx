import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: AppErrorComponent,
    // Placement d'écran : chaque navigation intentionnelle repart en haut
    // de la zone utile (ou sur l'ancre visée), et le retour arrière
    // restaure la position précédente. Sans cette option, le défilement
    // hérité de la page précédente laissait l'utilisateur au milieu de la
    // nouvelle page.
    scrollRestoration: true,
    scrollRestorationBehavior: "auto",
  });
}
