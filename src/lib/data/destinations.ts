import type { Collection, Destination } from "../types";
import { img } from "./images";

export const destinations: Destination[] = [
  {
    slug: "dominican-republic",
    name: { en: "Dominican Republic", es: "República Dominicana" },
    country: "DO",
    heroImage: img.caribbeanBeach,
    secondaryImage: img.tropicalDeck,
    kicker: { en: "The Caribbean", es: "El Caribe" },
    intro: {
      en: "Tropical living, beachfront estates, golf residences and private communities on the Caribbean's most varied coastline.",
      es: "Vida tropical, fincas frente al mar, residencias de golf y comunidades privadas en la costa más variada del Caribe.",
    },
    body: [
      {
        en: "From the reef-protected beaches of Punta Cana to the cliff-top fairways of Cap Cana and the storied grounds of Casa de Campo, the Dominican Republic offers an unusual breadth of residential settings within a short flight of North America and Europe.",
        es: "Desde las playas protegidas por arrecifes de Punta Cana hasta los campos de golf sobre acantilados de Cap Cana y la histórica Casa de Campo, la República Dominicana ofrece una variedad excepcional de entornos residenciales a un vuelo corto de Norteamérica y Europa.",
      },
      {
        en: "Further north, Samaná and Las Terrenas offer a quieter, more bohemian Caribbean, while the highlands of Jarabacoa provide spring-like weather all year round.",
        es: "Más al norte, Samaná y Las Terrenas ofrecen un Caribe más tranquilo y bohemio, mientras las montañas de Jarabacoa disfrutan de un clima primaveral todo el año.",
      },
    ],
    areas: [
      { name: "Punta Cana", note: { en: "Beaches, resorts and international access", es: "Playas, resorts y conexión internacional" } },
      { name: "Cap Cana", note: { en: "Marina, cliff-top golf and Juanillo beach", es: "Marina, golf sobre acantilados y playa Juanillo" } },
      { name: "Cocotal Golf & Country Club", note: { en: "Established golf community in Bávaro", es: "Comunidad de golf consolidada en Bávaro" } },
      { name: "Punta Cana Village", note: { en: "Schools, cafés and family life", es: "Colegios, cafés y vida familiar" } },
      { name: "Casa de Campo", note: { en: "Legendary golf and marina resort", es: "Legendario resort de golf y marina" } },
      { name: "Santo Domingo", note: { en: "The capital's prime residential districts", es: "Los distritos residenciales prime de la capital" } },
      { name: "Las Terrenas", note: { en: "Long beaches and a European spirit", es: "Playas extensas y espíritu europeo" } },
      { name: "Samaná", note: { en: "Untouched bays and whale-watching", es: "Bahías vírgenes y avistamiento de ballenas" } },
      { name: "Jarabacoa", note: { en: "Mountain estates and a mild climate", es: "Fincas de montaña y clima suave" } },
    ],
    center: { lat: 18.85, lng: -69.6, zoom: 8 },
  },
  {
    slug: "barcelona",
    name: { en: "Barcelona", es: "Barcelona" },
    country: "ES",
    heroImage: img.barcelonaEixample,
    secondaryImage: img.barcelonaTibidabo,
    kicker: { en: "Mediterranean Spain", es: "La España mediterránea" },
    intro: {
      en: "Mediterranean architecture, exceptional urban residences, coastal villas and sophisticated city living.",
      es: "Arquitectura mediterránea, residencias urbanas excepcionales, villas en la costa y una vida urbana sofisticada.",
    },
    body: [
      {
        en: "Barcelona is a rare city where a modernista apartment on the Passeig de Gràcia, a garden villa in Pedralbes and a sea-facing house on the Maresme coast are all within half an hour of one another.",
        es: "Barcelona es una ciudad singular donde un piso modernista en el Passeig de Gràcia, una villa con jardín en Pedralbes y una casa frente al mar en el Maresme están a media hora entre sí.",
      },
      {
        en: "Its upper neighbourhoods offer leafy streets and leading international schools; its coast, from Sitges to the Maresme, offers Mediterranean light and a slower rhythm.",
        es: "Sus barrios altos ofrecen calles arboladas y colegios internacionales de referencia; su costa, de Sitges al Maresme, ofrece luz mediterránea y un ritmo más pausado.",
      },
    ],
    areas: [
      { name: "Pedralbes", note: { en: "Garden villas and diplomatic calm", es: "Villas con jardín y calma diplomática" } },
      { name: "Sarrià-Sant Gervasi", note: { en: "Leafy streets and leading schools", es: "Calles arboladas y colegios de referencia" } },
      { name: "Eixample", note: { en: "Modernista grandeur in the city centre", es: "Grandeza modernista en el centro" } },
      { name: "Turó Park", note: { en: "Refined addresses around the park", es: "Direcciones refinadas junto al parque" } },
      { name: "Diagonal Mar", note: { en: "Contemporary towers by the sea", es: "Torres contemporáneas junto al mar" } },
      { name: "Maresme", note: { en: "Teià, Llavaneres and Premià on the coast", es: "Teià, Llavaneres y Premià en la costa" } },
      { name: "Sant Cugat", note: { en: "Golf, schools and Collserola", es: "Golf, colegios y Collserola" } },
      { name: "Sitges", note: { en: "Seaside town with a cosmopolitan spirit", es: "Villa costera de espíritu cosmopolita" } },
      { name: "Castelldefels", note: { en: "Hillside villas close to the airport", es: "Villas en la colina cerca del aeropuerto" } },
    ],
    center: { lat: 41.43, lng: 2.17, zoom: 10 },
  },
  {
    slug: "madrid",
    name: { en: "Madrid", es: "Madrid" },
    country: "ES",
    heroImage: img.madridGranVia,
    secondaryImage: img.madridRooftops,
    kicker: { en: "The capital", es: "La capital" },
    intro: {
      en: "Elegant urban residences, exclusive neighbourhoods and private residential estates.",
      es: "Residencias urbanas elegantes, barrios exclusivos y fincas residenciales privadas.",
    },
    body: [
      {
        en: "Madrid combines the grandeur of a European capital with an intensely lived-in street life. Its classic neighbourhoods — Salamanca, Chamberí, Retiro, Justicia — offer full-floor residences with original period detail.",
        es: "Madrid combina la grandeza de una capital europea con una vida de calle intensamente vivida. Sus barrios clásicos —Salamanca, Chamberí, Retiro, Justicia— ofrecen residencias en planta completa con detalles de época originales.",
      },
      {
        en: "To the north and west, La Moraleja, El Viso and Pozuelo de Alarcón offer private estates and family villas within minutes of the centre.",
        es: "Al norte y al oeste, La Moraleja, El Viso y Pozuelo de Alarcón ofrecen fincas privadas y villas familiares a pocos minutos del centro.",
      },
    ],
    areas: [
      { name: "Salamanca", note: { en: "Madrid's most established luxury address", es: "La dirección de lujo más consolidada de Madrid" } },
      { name: "Chamberí", note: { en: "Authentic, residential and elegant", es: "Auténtico, residencial y elegante" } },
      { name: "Retiro", note: { en: "Living beside the great park", es: "Vivir junto al gran parque" } },
      { name: "Justicia", note: { en: "Between Alonso Martínez and Chueca", es: "Entre Alonso Martínez y Chueca" } },
      { name: "El Viso", note: { en: "A garden colony in the city", es: "Una colonia jardín en la ciudad" } },
      { name: "La Moraleja", note: { en: "Private estates north of the city", es: "Fincas privadas al norte de la ciudad" } },
      { name: "Pozuelo de Alarcón", note: { en: "Family villas and international schools", es: "Villas familiares y colegios internacionales" } },
    ],
    center: { lat: 40.44, lng: -3.69, zoom: 11 },
  },
];

export const collections: Collection[] = [
  { slug: "waterfront-living", name: { en: "Waterfront Living", es: "Frente al agua" }, description: { en: "Residences where the sea is part of daily life.", es: "Residencias donde el mar forma parte de la vida diaria." }, image: img.oceanResort },
  { slug: "golf-estates", name: { en: "Golf Estates", es: "Residencias de golf" }, description: { en: "Homes set on, or beside, exceptional courses.", es: "Viviendas sobre o junto a campos excepcionales." }, image: img.golfLinks },
  { slug: "architectural-masterpieces", name: { en: "Architectural Masterpieces", es: "Obras de arquitectura" }, description: { en: "Houses defined by design, material and light.", es: "Casas definidas por el diseño, la materia y la luz." }, image: "/listings/villa-elysium/0.jpg" },
  { slug: "private-estates", name: { en: "Private Estates", es: "Fincas privadas" }, description: { en: "Land, privacy and scale.", es: "Terreno, privacidad y escala." }, image: img.grandManor },
  { slug: "city-residences", name: { en: "City Residences", es: "Residencias urbanas" }, description: { en: "Exceptional addresses in Barcelona, Madrid and Santo Domingo.", es: "Direcciones excepcionales en Barcelona, Madrid y Santo Domingo." }, image: img.livingArches },
  { slug: "penthouses", name: { en: "Penthouses", es: "Áticos" }, description: { en: "Living above the city, with sky and terraces.", es: "Vivir sobre la ciudad, con cielo y terrazas." }, image: img.livingPanorama },
  { slug: "mediterranean-living", name: { en: "Mediterranean Living", es: "Vida mediterránea" }, description: { en: "Light, gardens and the Mediterranean rhythm.", es: "Luz, jardines y el ritmo mediterráneo." }, image: img.whiteVillaSunset },
  { slug: "tropical-retreats", name: { en: "Tropical Retreats", es: "Refugios tropicales" }, description: { en: "Caribbean houses made for slow days.", es: "Casas caribeñas hechas para días lentos." }, image: img.tropicalModernPool },
];
