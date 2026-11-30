export const siteConfig = {
  brandLogo:
    "https://embed.filekitcdn.com/e/jEyMAaVWEU9LcZf3LuLnxJ/obNveqCA4BP64Pf5X4Kuy7/email",
  privacyUrl: "https://www.motorshare.co.nz/privacy-policy.html",
  kitScriptUrl: "https://f.convertkit.com/ckjs/ck.5.js",
  kitFormAction: "https://app.kit.com/forms/10261124/subscriptions",
  images: {
    // Replace these four values with your hosted image URLs when they are ready.
    hero: "/assets/jdm-trio-hero.png",
    supra: "/assets/toyota-supra.jpg",
    s2000: "/assets/honda-s2000.jpg",
    evo: "/assets/mitsubishi-evo.jpg",
  },
};

export const cars = [
  {
    image: siteConfig.images.supra,
    alt: "Orange Toyota Supra movie-car replica in the garage",
    type: "The orange hero",
    name: "Toyota Supra",
    description: "Bright, bold and impossible to mistake.",
    width: 1156,
    height: 2048,
  },
  {
    image: siteConfig.images.s2000,
    alt: "Pink Honda S2000 movie-car replica in the garage",
    type: "The pink standout",
    name: "Honda S2000",
    description: "Open-top, unapologetic and instantly iconic.",
    width: 1170,
    height: 2048,
  },
  {
    image: siteConfig.images.evo,
    alt: "Yellow Mitsubishi Lancer Evolution movie-car replica in the garage",
    type: "The yellow charger",
    name: "Mitsubishi Evo",
    description: "Rally-bred attitude with serious street presence.",
    width: 1166,
    height: 2048,
  },
];

export const kitOptions = {
  settings: {
    after_subscribe: {
      action: "message",
      success_message:
        "You are on the priority list. Check your inbox now and confirm your email so you do not miss the drop.",
      redirect_url: "",
    },
    analytics: {
      google: null,
      fathom: null,
      facebook: null,
      segment: null,
      pinterest: null,
      sparkloop: null,
      googletagmanager: null,
    },
    powered_by: {
      show: false,
      url: "https://kit.com/features/forms",
    },
    recaptcha: { enabled: false },
    return_visitor: { action: "show", custom_content: "" },
  },
  version: "5",
};
