const devices = [
  // == PHONES ==
  {
    name: "iPhone 14 Pro",
    category: "Mobile",
    portrait: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-iphone14promax-deeppurple-portrait.png",
      outlineWidth: 460,
      outlineHeight: 942,
      screenWidth: 414,
      screenHeight: 882,
      screenX: 23,
      screenY: 30,
      // Actual iPhone 14 Pro dimensions
      actualWidth: 393,
      actualHeight: 852,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-iphone14promax-deeppurple-landscape.png",
      outlineWidth: 942,
      outlineHeight: 460,
      screenWidth: 882,
      screenHeight: 414,
      screenX: 30,
      screenY: 23,
      // Actual iPhone 14 Pro dimensions (landscape)
      actualWidth: 852,
      actualHeight: 393,
    },
  },
  {
    name: "iPhone 15",
    category: "Mobile",
    portrait: {
      outline:
        "https://mockuphone.com/images/mockup_templates/apple-iphone-15-pro-max-black-titanium-portrait.png",
      outlineWidth: 460,
      outlineHeight: 942,
      screenWidth: 380,
      screenHeight: 864,
      screenX: 40,
      screenY: 38,
      // Actual iPhone 15 Pro Max dimensions
      actualWidth: 430,
      actualHeight: 932,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/mockup_templates/apple-iphone-15-pro-max-black-titanium-landscape.png",
      outlineWidth: 942,
      outlineHeight: 460,
      screenWidth: 864,
      screenHeight: 380,
      screenX: 37,
      screenY: 40,
      // Actual iPhone 15 Pro Max dimensions (landscape)
      actualWidth: 932,
      actualHeight: 430,
    },
  },
  {
    name: "Samsung S24 Ultra",
    category: "Mobile",
    portrait: {
      outline:
        "https://mockuphone.com/images/mockup_templates/samsung-galaxy-s24-ultra-portrait.png",
      outlineWidth: 452,
      outlineHeight: 945,
      screenWidth: 350,
      screenHeight: 832,
      screenX: 48,
      screenY: 54,
      // Actual Samsung S24 Ultra dimensions
      actualWidth: 384,
      actualHeight: 854,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/mockup_templates/samsung-galaxy-s24-ultra-landscape.png",
      outlineWidth: 945,
      outlineHeight: 452,
      screenWidth: 832,
      screenHeight: 350,
      screenX: 55,
      screenY: 55,
      // Actual Samsung S24 Ultra dimensions (landscape)
      actualWidth: 854,
      actualHeight: 384,
    },
  },
  {
    name: "Google Pixel 8 Pro",
    category: "Mobile",
    portrait: {
      outline:
        "https://mockuphone.com/images/mockup_templates/google-pixel-8-rose-portrait.png",
      outlineWidth: 450,
      outlineHeight: 928,
      screenWidth: 410,
      screenHeight: 880,
      screenX: 20,
      screenY: 24,
      // Actual Google Pixel 8 Pro dimensions
      actualWidth: 412,
      actualHeight: 915,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/mockup_templates/google-pixel-8-rose-landscape.png",
      outlineWidth: 928,
      outlineHeight: 450,
      screenWidth: 880,
      screenHeight: 410,
      screenX: 24,
      screenY: 20,
      // Actual Google Pixel 8 Pro dimensions (landscape)
      actualWidth: 915,
      actualHeight: 412,
    },
  },

  // == TABLETS ==
  {
    name: "iPad Pro (12.9 inches)",
    category: "Tablet",
    portrait: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-ipadpro13-spacegrey-portrait.png",
      outlineWidth: 942,
      outlineHeight: 1264,
      screenWidth: 884,
      screenHeight: 1194,
      screenX: 29,
      screenY: 35,
      // Actual iPad Pro 12.9" dimensions
      actualWidth: 1024,
      actualHeight: 1366,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-ipadpro13-spacegrey-landscape.png",
      outlineWidth: 1264,
      outlineHeight: 942,
      screenWidth: 1194,
      screenHeight: 884,
      screenX: 35,
      screenY: 29,
      // Actual iPad Pro 12.9" dimensions (landscape)
      actualWidth: 1366,
      actualHeight: 1024,
    },
  },
  {
    name: "iPad Pro (11 inches)",
    category: "Tablet",
    portrait: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-ipadpro13-spacegrey-portrait.png",
      outlineWidth: 942,
      outlineHeight: 1264,
      screenWidth: 884,
      screenHeight: 1194,
      screenX: 29,
      screenY: 35,
      // Actual iPad Pro 11" dimensions
      actualWidth: 834,
      actualHeight: 1194,
    },
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-ipadpro13-spacegrey-landscape.png",
      outlineWidth: 1264,
      outlineHeight: 942,
      screenWidth: 1194,
      screenHeight: 884,
      screenX: 35,
      screenY: 29,
      // Actual iPad Pro 11" dimensions (landscape)
      actualWidth: 1194,
      actualHeight: 834,
    },
  },

  // == SMART WATCHES ==
  {
    name: "Apple Watch Ultra 2",
    category: "Watch",
    portrait: {
      outline:
        "https://mockuphone.com/images/mockup_templates/apple-watch-ultra-2-orange-ocean-band-portrait.png",
      outlineWidth: 428,
      outlineHeight: 526,
      screenWidth: 320,
      screenHeight: 280,
      screenX: 41,
      screenY: 120,
      // Actual Apple Watch Ultra 2 dimensions
      actualWidth: 410,
      actualHeight: 502,
    },
  },

  // == LAPTOPS (Landscape Only) ==
  {
    name: "MacBook Pro (14 inches)",
    category: "Laptop",
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-macbookpro14-front.png",
      outlineWidth: 1400,
      outlineHeight: 720,
      screenWidth: 830, // 1100 - 270
      screenHeight: 560, // 620 - 60
      screenX: 113, // 78 + 35
      screenY: 81, // 46 + 35
      // Actual MacBook Pro 14" screen dimensions
      actualWidth: 1512,
      actualHeight: 982,
    },
  },
  {
    name: "MacBook Pro 16Inches",
    category: "Laptop",
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/apple-macbookpro16-front.png",
      outlineWidth: 1400,
      outlineHeight: 720,
      screenWidth: 830, // 1100 - 270
      screenHeight: 560, // 620 - 60
      screenX: 113, // 78 + 35
      screenY: 81, // 46 + 35
      // Actual MacBook Pro 14" screen dimensions
      actualWidth: 1728,
      actualHeight: 1117,
    },
  },
  {
    name: "Surface Laptop Studio",
    category: "Laptop",
    landscape: {
      outline:
        "https://mockuphone.com/images/devices_picture/microsoft-surfacelaptopstudio-portrait.png",
      outlineWidth: 1600,
      outlineHeight: 1162,
      screenWidth: 1440,
      screenHeight: 960,
      screenX: 80,
      screenY: 74,
      // Actual Surface Laptop Studio screen dimensions
      actualWidth: 2400,
      actualHeight: 1600,
    },
  },

  // == TVS & MONITORS (Landscape Only) ==
  {
    name: "Studio Display (1440p)",
    category: "TV",
    landscape: {
      outline: "",
      outlineWidth: 1400,
      outlineHeight: 920,
      screenWidth: 1280,
      screenHeight: 720,
      screenX: 60,
      screenY: 52,
      // Actual Studio Display dimensions (5K scaled to 1440p)
      actualWidth: 2560,
      actualHeight: 1440,
    },
  },
  {
    name: "TV Display (1080p)",
    category: "TV",
    landscape: {
      outline: "",
      outlineWidth: 1920,
      outlineHeight: 1080,
      screenWidth: 1680,
      screenHeight: 944,
      screenX: 60,
      screenY: 74,
      // Actual 1080p TV dimensions
      actualWidth: 1920,
      actualHeight: 1080,
    },
  },
  {
    name: "4K TV Display",
    category: "TV",
    landscape: {
      outline: "",
      outlineWidth: 1800,
      outlineHeight: 1142,
      screenWidth: 1680,
      screenHeight: 944,
      screenX: 60,
      screenY: 74,
      // Actual 4K TV dimensions
      actualWidth: 3840,
      actualHeight: 2160,
    },
  },
];

export { devices };
