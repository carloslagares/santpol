/**
 * Demonstration photography library.
 * All images are served from Unsplash under the Unsplash License
 * (https://unsplash.com/license) and are used purely for illustration —
 * they do not depict the fictional listings.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const img = {
  // Contemporary & tropical exteriors
  tropicalModernPool: u("1582268611958-ebfd161ef9cf"),
  whiteVillaPool: u("1613490493576-7fde63acd811"),
  whiteVillaCube: u("1600596542815-ffad4c1539a9"),
  modernDusk: u("1600585154340-be6161a56a0c"),
  modernGardenFacade: u("1600566753190-17f0baa2a6c3"),
  timberModern: u("1600047509807-ba8f99d2cdde"),
  nightModern: u("1600585154526-990dced4db0d"),
  modernLawn: u("1600607688969-a5bfcd646154"),
  modernPoolPalms: u("1512917774080-9991f1c4c750"),
  mediterraneanPool: u("1564013799919-ab600027ffc6"),
  modernPoolCube: u("1580587771525-78b9dba3b914"),
  villaPoolWhite: u("1602343168117-bb8ffe3e2e9f"),
  infinityDusk: u("1571896349842-33c89424de2d"),
  whiteVillaSunset: u("1613977257363-707ba9348227"),
  whiteVillaFront: u("1613977257592-4871e5fcd7c4"),
  modernDriveway: u("1600047509358-9dc75507daeb"),
  modernNightFacade: u("1600566753376-12c8ab7fb75b"),
  modernHillside: u("1600563438938-a9a27216b4f5"),
  colonialPool: u("1564501049412-61c2a3083791"),
  palmPoolDusk: u("1551882547-ff40c63fe5fa"),
  pavilionPoolNight: u("1542314831-068cd1dbfeeb"),
  tropicalDeck: u("1584132967334-10e028bd69f7"),
  grandManor: u("1505843513577-22bb7d21e455"),
  classicResidence: u("1570129477492-45c003edd2be"),
  courtyardPalms: u("1535827841776-24afc1e255ac"),
  tropicalPoolMountains: u("1520250497591-112f2f40a3f4"),
  oceanResort: u("1540541338287-41700207dee6"),

  // Landscapes
  caribbeanBeach: u("1519046904884-53103b34b206"),
  beachCabana: u("1499793983690-e29da59ef1c2"),
  softBeach: u("1507525428034-b723cf961d3e"),
  turquoiseBay: u("1534008897995-27a23e859048"),
  lagoon: u("1510414842594-a61c69b5ae57"),
  golfGreen: u("1587174486073-ae5e5cff23aa"),
  golfLinks: u("1592919505780-303950717480"),

  // Cities
  barcelonaEixample: u("1583422409516-2895a77efded"),
  barcelonaAerial: u("1562883676-8c7feb83f09b"),
  barcelonaTibidabo: u("1558642084-fd07fae5282e"),
  barcelonaGaudi: u("1523531294919-4bcd7c65e216"),
  madridGranVia: u("1539037116277-4db20889f2d4"),
  madridSkyline: u("1543783207-ec64e4d95325"),
  madridRooftops: u("1570698473651-b2de99bae12f"),

  // Interiors
  livingGlass: u("1600607687939-ce8a6c25118c"),
  livingWarm: u("1600210492486-724fe5c67fb0"),
  glassStair: u("1600573472550-8090b5e0745e"),
  livingOpen: u("1600566753086-00f18fb6b3ea"),
  bedroomMinimal: u("1600607687644-c7171b42498f"),
  armchairCorner: u("1586023492125-27b2c045efd7"),
  livingMinimal: u("1618221195710-dd6b41faaea6"),
  bedroomDark: u("1616594039964-ae9021a400a0"),
  bedroomSuite: u("1631049307264-da0ec9d70304"),
  bathStone: u("1600566752355-35792bedcfea"),
  bathLight: u("1584622650111-993a426fbf0a"),
  kitchenDark: u("1600489000022-c2086d79f9d4"),
  livingBright: u("1613545325278-f24b0cae1224"),
  apartmentLight: u("1502672260266-1c1ef2d93688"),
  apartmentLounge: u("1522708323590-d24dbb6b0267"),
  apartmentWindows: u("1560448204-e02f11c3d0e2"),
  apartmentWhite: u("1493809842364-78817add7ffb"),
  bedroomLinen: u("1505691938895-1758d7feb511"),
  kitchenWhite: u("1484154218962-a197022b5858"),
  livingStone: u("1600585152915-d208bec867a1"),
  livingArches: u("1600210491892-03d54c0aaf87"),
  livingMonochrome: u("1600121848594-d8644e57abab"),
  diningRattan: u("1615529182904-14819c35db37"),
  bedroomGallery: u("1615874959474-d609969a20ed"),
  diningGreen: u("1617806118233-18e1de247200"),
  livingPlants: u("1618220179428-22790b461013"),
  bedroomHeadboard: u("1559599238-308793637427"),
  kitchenOak: u("1600607686527-6fb886090705"),
  studyLoft: u("1600210491369-e753d80a41f3"),
  consoleHall: u("1556020685-ae41abfc9365"),
  livingPanorama: u("1503174971373-b1f69850bded"),
  livingCanvas: u("1554995207-c18c203602cb"),
  terraceDining: u("1604014237800-1c9102c219da"),
  galleryLiving: u("1600566753051-f0b89df2dd90"),
  bedroomCalm: u("1609766857041-ed402ea8069a"),
  bedroomTimber: u("1611892440504-42a792e24d32"),
} as const;

/** Build a sized, optimised Unsplash URL. next/image will further optimise it. */
export function photo(src: string, w = 1600, q = 75) {
  return `${src}?auto=format&fit=crop&w=${w}&q=${q}`;
}
