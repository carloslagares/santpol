import type { JournalArticle } from "../types";
import { img } from "./images";

/** Editorial content for The SANTPOL Journal (demonstration copy, no market statistics). */
export const articles: JournalArticle[] = [
  {
    slug: "a-guide-to-luxury-living-in-cap-cana",
    title: { en: "A guide to luxury living in Cap Cana", es: "Guía para vivir el lujo en Cap Cana" },
    excerpt: {
      en: "Cliff-top golf, a working marina and one of the Caribbean's most beautiful beaches — what daily life in Cap Cana is really like.",
      es: "Golf sobre acantilados, una marina activa y una de las playas más bellas del Caribe: cómo es realmente la vida diaria en Cap Cana.",
    },
    category: { en: "Destinations", es: "Destinos" },
    destination: "dominican-republic",
    image: img.tropicalDeck,
    readingMinutes: 6,
    publishedAt: "2026-11-12",
    body: [
      { text: { en: "Cap Cana occupies the south-eastern tip of the island, a gated community of several thousand hectares that combines residential neighbourhoods, a marina and championship golf along the cliffs.", es: "Cap Cana ocupa el extremo sudeste de la isla: una comunidad cerrada de varios miles de hectáreas que combina barrios residenciales, una marina y golf de campeonato sobre los acantilados." } },
      { heading: { en: "The rhythm of the day", es: "El ritmo del día" }, text: { en: "Mornings begin early, on the fairway or the water. Afternoons belong to Juanillo beach, and evenings to the marina's restaurants. Most residents move by golf cart within the community.", es: "Las mañanas empiezan temprano, en el campo o en el agua. Las tardes pertenecen a la playa Juanillo y las noches a los restaurantes de la marina. La mayoría de residentes se desplaza en carrito de golf dentro de la comunidad." } },
      { heading: { en: "Choosing where to live", es: "Elegir dónde vivir" }, text: { en: "Beachfront villas offer the most privacy, while marina residences favour convenience and lock-and-leave living. Golf neighbourhoods sit between the two, with larger plots and gardens.", es: "Las villas frente al mar ofrecen la máxima privacidad, mientras que las residencias en la marina priman la comodidad. Los barrios de golf se sitúan entre ambos, con parcelas y jardines más amplios." } },
    ],
  },
  {
    slug: "the-most-exclusive-residential-neighbourhoods-in-madrid",
    title: { en: "The most exclusive residential neighbourhoods in Madrid", es: "Los barrios residenciales más exclusivos de Madrid" },
    excerpt: {
      en: "From the full-floor apartments of Salamanca to the private estates of La Moraleja: a reading of the capital's finest addresses.",
      es: "De los pisos en planta completa de Salamanca a las fincas privadas de La Moraleja: una lectura de las mejores direcciones de la capital.",
    },
    category: { en: "Neighbourhoods", es: "Barrios" },
    destination: "madrid",
    image: img.madridGranVia,
    readingMinutes: 7,
    publishedAt: "2026-10-28",
    body: [
      { text: { en: "Madrid's prime residential map is compact. Within a few kilometres, the city offers grand nineteenth-century apartments, garden colonies of individual houses and, just beyond, private estates set in mature parkland.", es: "El mapa residencial prime de Madrid es compacto. En pocos kilómetros, la ciudad ofrece grandes pisos decimonónicos, colonias jardín de casas unifamiliares y, algo más allá, fincas privadas entre arbolado maduro." } },
      { heading: { en: "Salamanca and Justicia", es: "Salamanca y Justicia" }, text: { en: "The grid of Salamanca remains the reference for classic apartments with high ceilings and balconies. Justicia, around Alonso Martínez, offers a more intimate, village-like atmosphere.", es: "La cuadrícula de Salamanca sigue siendo la referencia para pisos clásicos con techos altos y balcones. Justicia, en torno a Alonso Martínez, ofrece un ambiente más íntimo, casi de pueblo." } },
      { heading: { en: "El Viso and La Moraleja", es: "El Viso y La Moraleja" }, text: { en: "El Viso is a rare enclave of individual houses in the city. La Moraleja, to the north, is where families seek land, security and proximity to international schools.", es: "El Viso es un raro enclave de casas unifamiliares dentro de la ciudad. La Moraleja, al norte, es donde las familias buscan terreno, seguridad y cercanía a colegios internacionales." } },
    ],
  },
  {
    slug: "buying-a-second-residence-in-the-dominican-republic",
    title: { en: "Buying a second residence in the Dominican Republic", es: "Comprar una segunda residencia en la República Dominicana" },
    excerpt: {
      en: "The practical considerations — from due diligence to residency — for international buyers looking at the Caribbean.",
      es: "Las consideraciones prácticas —de la due diligence a la residencia— para compradores internacionales que miran al Caribe.",
    },
    category: { en: "Advisory", es: "Asesoramiento" },
    destination: "dominican-republic",
    image: img.caribbeanBeach,
    readingMinutes: 8,
    publishedAt: "2026-10-04",
    body: [
      { text: { en: "Foreign buyers can acquire property in the Dominican Republic on the same terms as nationals. As anywhere, careful title review and an independent local lawyer are essential.", es: "Los compradores extranjeros pueden adquirir propiedades en la República Dominicana en las mismas condiciones que los nacionales. Como en cualquier lugar, una revisión cuidadosa del título y un abogado local independiente son esenciales." } },
      { heading: { en: "Due diligence", es: "Due diligence" }, text: { en: "Confirm the certificate of title, any community regulations and the status of permits for recent construction. In gated communities, review the association's rules and fees.", es: "Confirme el certificado de título, la normativa de la comunidad y el estado de las licencias en construcciones recientes. En comunidades cerradas, revise los estatutos y cuotas de la asociación." } },
      { heading: { en: "Living and renting", es: "Vivir y alquilar" }, text: { en: "Many owners combine personal use with managed rentals. This note is general information only and does not constitute legal or tax advice.", es: "Muchos propietarios combinan el uso personal con el alquiler gestionado. Esta nota es información general y no constituye asesoramiento legal ni fiscal." } },
    ],
  },
  {
    slug: "barcelona-through-the-lens-of-architecture",
    title: { en: "Barcelona through the lens of architecture", es: "Barcelona a través de la arquitectura" },
    excerpt: {
      en: "Modernisme, rationalism and the new Mediterranean house: how architecture shapes the way Barcelona lives.",
      es: "Modernismo, racionalismo y la nueva casa mediterránea: cómo la arquitectura da forma a la manera de vivir en Barcelona.",
    },
    category: { en: "Architecture", es: "Arquitectura" },
    destination: "barcelona",
    image: img.barcelonaGaudi,
    readingMinutes: 6,
    publishedAt: "2026-09-16",
    body: [
      { text: { en: "Few cities wear their architecture as openly as Barcelona. The Eixample grid, conceived in the nineteenth century, still organises daily life around light, chamfered corners and interior gardens.", es: "Pocas ciudades muestran su arquitectura tan abiertamente como Barcelona. La cuadrícula del Eixample, concebida en el siglo XIX, sigue organizando la vida diaria en torno a la luz, los chaflanes y los patios interiores." } },
      { heading: { en: "Living in a modernista building", es: "Vivir en un edificio modernista" }, text: { en: "Original mosaic floors, carved ceilings and galleries are the reward. Restoration demands patience and specialist craftsmen.", es: "Los suelos de mosaico, los techos de yesería y las galerías son la recompensa. La restauración exige paciencia y artesanos especializados." } },
      { heading: { en: "The new Mediterranean house", es: "La nueva casa mediterránea" }, text: { en: "On the coast and in the upper city, a contemporary generation of houses reinterprets terraces, shade and natural materials.", es: "En la costa y en la parte alta, una generación contemporánea de casas reinterpreta las terrazas, la sombra y los materiales naturales." } },
    ],
  },
  {
    slug: "the-appeal-of-caribbean-golf-communities",
    title: { en: "The appeal of Caribbean golf communities", es: "El atractivo de las comunidades de golf del Caribe" },
    excerpt: {
      en: "Why golf communities have become the preferred setting for many families buying in the Caribbean.",
      es: "Por qué las comunidades de golf se han convertido en el entorno preferido de muchas familias que compran en el Caribe.",
    },
    category: { en: "Lifestyle", es: "Estilo de vida" },
    destination: "dominican-republic",
    image: img.golfGreen,
    readingMinutes: 5,
    publishedAt: "2026-08-30",
    body: [
      { text: { en: "Golf communities offer something beyond the game: landscaped open space, security, and a social life organised around the clubhouse.", es: "Las comunidades de golf ofrecen algo más que el juego: espacio abierto paisajizado, seguridad y una vida social en torno a la casa club." } },
      { heading: { en: "Space and privacy", es: "Espacio y privacidad" }, text: { en: "Fairway frontage guarantees an open outlook that cannot be built upon, and plots tend to be larger than in beachfront developments.", es: "El frente al campo garantiza unas vistas abiertas que no pueden edificarse, y las parcelas suelen ser mayores que en las promociones de playa." } },
      { heading: { en: "Family life", es: "Vida familiar" }, text: { en: "Many communities now include schools, medical centres and beach clubs, making them suitable for year-round living.", es: "Muchas comunidades incluyen ya colegios, centros médicos y clubes de playa, lo que las hace aptas para vivir todo el año." } },
    ],
  },
];
