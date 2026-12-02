// All photography is served from images.unsplash.com.
// Every <SafeImage> falls back to a branded placeholder if a URL ever fails,
// so a removed photo can never leave a broken image on the site.
// To swap a photo, replace the ID below with any ID from unsplash.com.
const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  hero: u("1548036328-c9fa89d128fa", 1600),
  velvet: [u("1584917865442-de89df76afd3"), u("1566150905458-1bf1fc113f0d"), u("1590874103328-eac38a683ce7")],
  floralBag: [u("1548036328-c9fa89d128fa"), u("1594223274512-ad4803739b7c"), u("1591561954557-26941169b49e")],
  bouquet: [u("1487530811176-3780de880c2d"), u("1490750967868-88aa4486c946"), u("1561181286-d3fee7d55364")],
  resin: [u("1602173574767-37ac01994b2a"), u("1611085583191-a3b181a88401"), u("1573408301185-9146fe634ad0")],
  keychain: [u("1531346878377-a5be20888e57"), u("1622434641406-a158123450f9"), u("1584917865442-de89df76afd3", 600)],
  teddy: [u("1559454403-b8fb88521f11"), u("1558060370-d644479cb6f7"), u("1535572290543-960a8046f5af")],
  pot: [u("1485955900006-10f4d324d411"), u("1463320726281-696a485928c7"), u("1416879595882-3373a0480b5b")],
  jewelry: [u("1515562141207-7a88fb7ce338"), u("1535632066927-ab7c9ab60908"), u("1599643478518-a784e5dc4c8f")],
  gajra: [u("1490750967868-88aa4486c946", 700), u("1455659817273-f96807779a8a"), u("1469259943454-aa100abba749")],
  diary: [u("1544816155-12df9643f363"), u("1531346878377-a5be20888e57", 700), u("1506880018603-83d5b814b5a6")],
  about: u("1522673607200-164d1b6ce486", 1200),
  workshop: u("1452860606245-08befc0ff44b", 1200),
  gallery: [u("1490750967868-88aa4486c946", 600), u("1584917865442-de89df76afd3", 600), u("1559454403-b8fb88521f11", 600), u("1602173574767-37ac01994b2a", 600), u("1485955900006-10f4d324d411", 600), u("1487530811176-3780de880c2d", 600)],
};
