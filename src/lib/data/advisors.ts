import type { Advisor } from "../types";

/**
 * Fictional advisor profiles for the proof of concept.
 * Telephone numbers use reserved / placeholder ranges and are not live.
 */
export const advisors: Advisor[] = [
  {
    id: "caribbean",
    name: "Lucía Ferrer",
    role: { en: "Private Advisor, Caribbean", es: "Asesora privada, Caribe" },
    languages: ["English", "Español", "Français"],
    office: "Punta Cana",
    phone: "+1 809 555 0142",
    whatsapp: "18095550142",
    email: "caribbean@santpol.example",
  },
  {
    id: "barcelona",
    name: "Martí Soler",
    role: { en: "Private Advisor, Barcelona", es: "Asesor privado, Barcelona" },
    languages: ["English", "Español", "Català", "Deutsch"],
    office: "Barcelona",
    phone: "+34 930 000 142",
    whatsapp: "34930000142",
    email: "barcelona@santpol.example",
  },
  {
    id: "madrid",
    name: "Isabel Navarro",
    role: { en: "Private Advisor, Madrid", es: "Asesora privada, Madrid" },
    languages: ["English", "Español", "Italiano"],
    office: "Madrid",
    phone: "+34 910 000 142",
    whatsapp: "34910000142",
    email: "madrid@santpol.example",
  },
];
