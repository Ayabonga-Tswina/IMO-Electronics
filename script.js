/* ============================================
   IMO ELECTRONICS - JavaScript
   ============================================ */

// ============================================
// DEMO DATA
// ============================================
const categories = [
  { id: 'laptops', name: 'Laptops', icon: '💻', color: '#e3f2fd', desc: 'Work & play' },
  { id: 'smartphones', name: 'Smartphones', icon: '📱', color: '#f3e5f5', desc: 'Stay connected' },
  { id: 'tablets', name: 'Tablets', icon: '📟', color: '#e8f5e9', desc: 'Create anywhere' },
  { id: 'gaming', name: 'Gaming', icon: '🎮', color: '#fff3e0', desc: 'Level up' },
  { id: 'pc-components', name: 'PC Components', icon: '🔧', color: '#e0f7fa', desc: 'Build your rig' },
  { id: 'audio', name: 'Audio', icon: '🎧', color: '#fce4ec', desc: 'Making Noise' },
  { id: 'networking', name: 'Networking', icon: '🌐', color: '#f1f8e9', desc: 'Stay online' }
];

const products = [
  {
    id: 1, name: 'ProBook X1 Ultra', brand: 'TechPro', model: 'TP-X1U-2024', sku: 'TP-X1U-001',
    category: 'laptops', price: 1299, salePrice: 1099, availability: 'in-stock', rating: 4.7, reviewCount: 128,
    image: 'Laptop', color: '#e3f2fd',
    desc: 'Ultra-slim professional laptop featuring a premium aluminum chassis, all-day battery life, and a stunning 15.6" 144Hz display. Perfect for creatives and professionals who demand performance on the go.',
    specs: { 'Dimensions': '35.6 x 24.2 x 1.7 cm', 'Weight': '1.45 kg', 'Colour': 'Space Grey', 'Materials': 'Aluminum unibody', 'Manufacturer': 'TechPro Industries', 'Country': 'Taiwan', 'Warranty': '2 years' },
    techSpecs: { 'CPU': 'Intel Core i7-13700H', 'GPU': 'NVIDIA RTX 4060', 'RAM': '16GB DDR5', 'Storage': '512GB NVMe SSD', 'Display': '15.6" IPS 144Hz', 'Resolution': '2560 x 1440', 'Refresh Rate': '144Hz', 'Battery': '86Wh (12h)', 'Ports': '2x USB-C, 2x USB-A, HDMI 2.1', 'Wi-Fi': 'Wi-Fi 6E', 'Bluetooth': '5.3', 'OS': 'Windows 11 Pro' },
    inBox: ['ProBook X1 Ultra', '100W USB-C Charger', 'USB-C Cable', 'Quick Start Guide', 'Warranty Card'],
    shipping: 'Free express shipping. Delivered in 2-3 business days.',
    returns: '30-day hassle-free returns. Full refund guaranteed.',
    reviews: [
      { author: 'James K.', date: '2024-12-15', stars: 5, text: 'Excellent build quality and performance. The display is absolutely gorgeous and the battery easily lasts a full workday. Highly recommended for professionals!' },
      { author: 'Sarah M.', date: '2024-11-28', stars: 4, text: 'Great laptop overall. Performance is stellar but the fan can get a bit loud under heavy load. Still, the best value in this price range.' },
      { author: 'David L.', date: '2024-11-10', stars: 5, text: 'Switched from a MacBook and I do not regret it. Windows 11 Pro runs flawlessly and the RTX 4060 handles all my creative work.' }
    ],
    relatedIds: [2, 5, 8]
  },
  {
    id: 2, name: 'Galaxy Ultra S24', brand: 'Samsung', model: 'SM-S928B', sku: 'SAM-S24U-001',
    category: 'smartphones', price: 1199, salePrice: 999, availability: 'in-stock', rating: 4.8, reviewCount: 342,
    image: 'Phone', color: '#f3e5f5',
    desc: 'The ultimate flagship smartphone with AI-powered camera system, titanium frame, and a stunning 6.8" Dynamic AMOLED display. Experience photography like never before.',
    specs: { 'Dimensions': '162.3 x 79.0 x 8.6 mm', 'Weight': '233g', 'Colour': 'Titanium Grey', 'Materials': 'Titanium & Gorilla Glass', 'Manufacturer': 'Samsung Electronics', 'Country': 'Vietnam', 'Warranty': '2 years' },
    techSpecs: { 'CPU': 'Snapdragon 8 Gen 3', 'RAM': '12GB', 'Storage': '256GB', 'Camera': '200MP Main + 50MP Tele', 'Display': '6.8" Dynamic AMOLED', 'Resolution': '3120 x 1440', 'Refresh Rate': '120Hz', 'Battery': '5000mAh', 'Ports': 'USB-C 3.2', 'Wi-Fi': 'Wi-Fi 7', 'Bluetooth': '5.4', 'OS': 'Android 14' },
    inBox: ['Galaxy S24 Ultra', '25W Charger', 'USB-C Cable', 'S Pen', 'SIM Ejector', 'Case'],
    shipping: 'Free shipping. Next-day delivery available in major cities.',
    returns: '30-day return policy. Must be in original condition.',
    reviews: [
      { author: 'Mike T.', date: '2024-12-20', stars: 5, text: 'Best camera I have ever used on a phone. The 200MP sensor produces stunning detail and the AI features are genuinely useful.' },
      { author: 'Lisa R.', date: '2024-12-05', stars: 4, text: 'Battery lasts two days easily with moderate use. The titanium build feels premium but the phone is quite large for one-handed use.' },
      { author: 'Anna P.', date: '2024-11-22', stars: 5, text: 'The S Pen integration is seamless. Perfect for taking notes and sketching ideas on the go.' }
    ],
    relatedIds: [3, 6, 9]
  },
  {
    id: 3, name: 'GameStation 5 Pro', brand: 'Sony', model: 'CFI-1215B', sku: 'SON-PS5P-001',
    category: 'gaming', price: 549, salePrice: 499, availability: 'low-stock', rating: 4.9, reviewCount: 876,
    image: 'Console', color: '#fff3e0',
    desc: 'Next-generation gaming console with lightning-fast load times, immersive 3D audio, and support for 4K gaming at 120fps. The ultimate entertainment hub.',
    specs: { 'Dimensions': '390 x 104 x 260 mm', 'Weight': '4.5 kg', 'Colour': 'White / Black', 'Materials': 'ABS Plastic', 'Manufacturer': 'Sony Interactive', 'Country': 'Japan', 'Warranty': '1 year' },
    techSpecs: { 'CPU': 'AMD Zen 2 (8-core)', 'GPU': 'AMD RDNA 2 (10.28 TFLOPS)', 'RAM': '16GB GDDR6', 'Storage': '825GB Custom SSD', 'Display Output': '4K @ 120Hz', 'Ray Tracing': 'Hardware Accelerated', 'Audio': 'Tempest 3D Audio', 'Ports': 'USB-C, USB-A x2, HDMI 2.1', 'Wi-Fi': 'Wi-Fi 6', 'Bluetooth': '5.1', 'OS': 'Custom OS' },
    inBox: ['PS5 Pro Console', 'DualSense Controller', 'HDMI 2.1 Cable', 'Power Cord', 'Console Stand', 'Manual'],
    shipping: 'Free shipping. 3-5 business days.',
    returns: '14-day returns for unopened units.',
    reviews: [
      { author: 'Alex D.', date: '2024-12-18', stars: 5, text: 'Worth every penny. The haptic feedback on the DualSense controller is incredible and the load times are basically non-existent.' },
      { author: 'Ryan G.', date: '2024-12-01', stars: 5, text: 'Spider-Man 2 looks absolutely stunning in 4K with ray tracing. Best console experience I have ever had.' }
    ],
    relatedIds: [1, 12, 8]
  },
  {
    id: 4, name: 'TabPro 12 Studio', brand: 'TechPro', model: 'TP-T12S-2024', sku: 'TP-T12S-001',
    category: 'tablets', price: 799, salePrice: null, availability: 'in-stock', rating: 4.6, reviewCount: 89,
    image: 'Tablet', color: '#e8f5e9',
    desc: 'Creative powerhouse tablet with a stunning 12.9" OLED display, M2 chip, and precision stylus included. Perfect for digital artists, designers, and note-takers.',
    specs: { 'Dimensions': '28.1 x 21.5 x 0.6 cm', 'Weight': '682g', 'Colour': 'Silver', 'Materials': 'Aluminum', 'Manufacturer': 'TechPro Industries', 'Country': 'China', 'Warranty': '2 years' },
    techSpecs: { 'CPU': 'M2 Chip (8-core)', 'RAM': '8GB', 'Storage': '256GB', 'Display': '12.9" OLED', 'Resolution': '2732 x 2048', 'Refresh Rate': '120Hz', 'Battery': '10,758mAh', 'Ports': 'USB-C (Thunderbolt)', 'Wi-Fi': 'Wi-Fi 6E', 'Bluetooth': '5.3', 'OS': 'TechOS 17' },
    inBox: ['TabPro 12', 'Precision Stylus', '20W Charger', 'USB-C Cable', 'Screen Protector'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Emma W.', date: '2024-12-10', stars: 5, text: 'Perfect for digital art and note-taking. The OLED display is the best I have seen on any tablet.' },
      { author: 'Chris B.', date: '2024-11-30', stars: 4, text: 'Display is gorgeous but the accessories are quite pricey. Still worth it for the performance.' }
    ],
    relatedIds: [1, 2, 6]
  },
  {
    id: 5, name: 'RTX 4080 Super', brand: 'NVIDIA', model: 'RTX-4080S', sku: 'NVD-4080S-001',
    category: 'pc-components', price: 1199, salePrice: 899, availability: 'in-stock', rating: 4.8, reviewCount: 215,
    image: 'GPU', color: '#e0f7fa',
    desc: 'Dominate 4K gaming and creative workflows with this beastly GPU. Featuring 16GB GDDR6X memory and 9728 CUDA cores for unparalleled performance.',
    specs: { 'Dimensions': '34.4 x 14.0 x 6.1 cm', 'Weight': '2.1 kg', 'Colour': 'Black / Silver', 'Materials': 'Aluminum & PCB', 'Manufacturer': 'NVIDIA', 'Country': 'Taiwan', 'Warranty': '3 years' },
    techSpecs: { 'VRAM': '16GB GDDR6X', 'CUDA Cores': '9728', 'Boost Clock': '2.51 GHz', 'TDP': '320W', 'Ray Tracing': '3rd Gen RT Cores', 'DLSS': 'DLSS 3.5', 'Ports': '3x DP 1.4a, 1x HDMI 2.1', 'Power': '3x 8-pin PCIe', 'Cooling': 'Triple-fan vapor chamber' },
    inBox: ['RTX 4080 Super', '3x 8-pin Adapter', 'Support Bracket', 'Manual'],
    shipping: 'Free express shipping. Insured delivery.',
    returns: '14-day returns. Must be unopened for full refund.',
    reviews: [
      { author: 'Dave P.', date: '2024-12-12', stars: 5, text: 'Handles every game at 4K max settings. Cyberpunk 2077 with full ray tracing runs at 80+ fps. Incredible!' },
      { author: 'Kevin S.', date: '2024-11-25', stars: 5, text: 'Upgraded from a 3080 and the difference in DLSS 3.5 quality is night and day. Best GPU purchase I have made.' }
    ],
    relatedIds: [1, 11, 8]
  },
  {
    id: 6, name: 'NoiseCancel Pro Max', brand: 'AudioTech', model: 'AT-NCPM-2024', sku: 'AT-NCPM-001',
    category: 'accessories', price: 349, salePrice: 249, availability: 'in-stock', rating: 4.7, reviewCount: 567,
    image: 'Headphones', color: '#fce4ec',
    desc: 'Industry-leading adaptive noise cancellation with plush memory foam ear cushions for all-day comfort. Supports LDAC hi-res audio codec.',
    specs: { 'Dimensions': '20.0 x 18.0 x 8.0 cm', 'Weight': '250g', 'Colour': 'Midnight Black', 'Materials': 'Memory Foam & Aluminum', 'Manufacturer': 'AudioTech', 'Country': 'China', 'Warranty': '2 years' },
    techSpecs: { 'Type': 'Over-ear closed back', 'ANC': 'Adaptive (45dB)', 'Battery': '30 hours', 'Codec': 'LDAC, aptX HD, AAC', 'Driver': '40mm Beryllium', 'Frequency': '4Hz - 40kHz', 'Connection': 'Bluetooth 5.3 / 3.5mm', 'Charging': 'USB-C (2h full)' },
    inBox: ['Headphones', 'Carrying Case', 'USB-C Cable', '3.5mm Cable', 'Airplane Adapter'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Nina S.', date: '2024-12-08', stars: 5, text: 'I cannot hear my coworkers anymore. Bliss. The ANC is better than Bose and Sony combined.' },
      { author: 'Tom H.', date: '2024-11-20', stars: 4, text: 'Sound is amazing, especially with LDAC. The carrying case is a bit bulky for travel though.' },
      { author: 'Sophie L.', date: '2024-11-05', stars: 5, text: 'Best headphones for long flights. Wore them for 14 hours straight with zero discomfort.' }
    ],
    relatedIds: [2, 4, 9]
  },
  {
    id: 7, name: 'Mesh Router AX6000', brand: 'NetLink', model: 'NL-AX6K-2024', sku: 'NL-AX6K-001',
    category: 'networking', price: 229, salePrice: 179, availability: 'in-stock', rating: 4.5, reviewCount: 134,
    image: 'Router', color: '#f1f8e9',
    desc: 'Blanket your entire home in ultra-fast Wi-Fi 6E with seamless mesh roaming. Covers up to 3,000 sq ft with a single unit.',
    specs: { 'Dimensions': '16.0 x 16.0 x 18.0 cm', 'Weight': '1.2 kg', 'Colour': 'White', 'Materials': 'Plastic', 'Manufacturer': 'NetLink', 'Country': 'China', 'Warranty': '3 years' },
    techSpecs: { 'Wi-Fi Standard': 'Wi-Fi 6E (802.11ax)', 'Max Speed': '6Gbps', 'Bands': 'Tri-band (2.4/5/6GHz)', 'Ports': '1x 2.5G WAN, 4x 1G LAN', 'Coverage': '3,000 sq ft', 'Devices': 'Supports 200+', 'CPU': 'Quad-core 2.0GHz', 'RAM': '1GB' },
    inBox: ['Mesh Router', 'Power Adapter', 'Ethernet Cable', 'Quick Setup Guide'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Pat G.', date: '2024-12-14', stars: 5, text: 'Finally no dead zones in the basement! The 6GHz band is a game changer for my VR setup.' },
      { author: 'Mark J.', date: '2024-11-18', stars: 4, text: 'Setup was incredibly easy via the app. Speeds are consistent throughout the house.' }
    ],
    relatedIds: [1, 3, 12]
  },
  {
    id: 8, name: 'MechKey RGB Pro', brand: 'KeyCraft', model: 'KC-RGBP-2024', sku: 'KC-RGBP-001',
    category: 'accessories', price: 159, salePrice: 129, availability: 'in-stock', rating: 4.9, reviewCount: 423,
    image: 'Keyboard', color: '#fce4ec',
    desc: 'Tactile precision with customizable per-key RGB lighting and hot-swappable Cherry MX switches. The ultimate typing and gaming experience.',
    specs: { 'Dimensions': '36.0 x 14.0 x 3.5 cm', 'Weight': '980g', 'Colour': 'Gunmetal Grey', 'Materials': 'Aluminum top plate', 'Manufacturer': 'KeyCraft', 'Country': 'Taiwan', 'Warranty': '2 years' },
    techSpecs: { 'Switches': 'Cherry MX Red (Hot-swap)', 'Layout': 'Tenkeyless (87 keys)', 'Lighting': 'Per-key RGB (16.8M)', 'Connection': 'USB-C / Bluetooth 5.1', 'Polling Rate': '1000Hz', 'Keycaps': 'PBT Double-shot', 'Battery': '200h (wireless)' },
    inBox: ['Keyboard', 'USB-C Cable', 'Keycap Puller', 'Switch Puller', 'Extra Switches'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Ryan L.', date: '2024-12-16', stars: 5, text: 'Typing feels like a dream. The PBT keycaps will never shine and the stabilizers are factory-lubed perfectly.' },
      { author: 'Jake M.', date: '2024-12-02', stars: 5, text: 'Best TKL keyboard under $200. The hot-swap feature let me try different switches easily.' }
    ],
    relatedIds: [5, 1, 12]
  },
  {
    id: 9, name: 'SmartWatch Ultra 2', brand: 'TechPro', model: 'TP-SWU2-2024', sku: 'TP-SWU2-001',
    category: 'accessories', price: 799, salePrice: null, availability: 'in-stock', rating: 4.8, reviewCount: 201,
    image: 'Watch', color: '#fce4ec',
    desc: 'Rugged smartwatch built for extreme adventures and deep health insights. Features a 49mm titanium case and dual-band GPS.',
    specs: { 'Dimensions': '49 x 44 x 14.4 mm', 'Weight': '61g', 'Colour': 'Natural Titanium', 'Materials': 'Grade 5 Titanium', 'Manufacturer': 'TechPro', 'Country': 'China', 'Warranty': '1 year' },
    techSpecs: { 'Display': '49mm Always-On Retina', 'CPU': 'S9 SiP', 'Storage': '64GB', 'Battery': '72 hours', 'GPS': 'Dual-band L1+L5', 'Water': '100m WR100', 'Sensors': 'ECG, SpO2, Temp', 'Connectivity': 'LTE, Wi-Fi, BT 5.3' },
    inBox: ['SmartWatch Ultra 2', 'Alpine Loop Band', 'Magnetic Charger', 'Documentation'],
    shipping: 'Free shipping. Next-day delivery available.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Kate J.', date: '2024-12-19', stars: 5, text: 'Battery lasts forever and the GPS is spot on for my trail runs. The action button is super useful.' },
      { author: 'Ben T.', date: '2024-11-28', stars: 5, text: 'Wore this on a 3-day hike without charging. The battery life is genuinely impressive.' }
    ],
    relatedIds: [2, 6, 4]
  },
  {
    id: 10, name: '4K Webcam Pro', brand: 'VisionCam', model: 'VC-4KP-2024', sku: 'VC-4KP-001',
    category: 'accessories', price: 199, salePrice: 149, availability: 'in-stock', rating: 4.4, reviewCount: 78,
    image: 'Webcam', color: '#fce4ec',
    desc: 'Crystal-clear 4K video calls and streaming with AI-powered noise reduction and auto-framing. Perfect for content creators.',
    specs: { 'Dimensions': '10.0 x 3.5 x 3.5 cm', 'Weight': '120g', 'Colour': 'Space Grey', 'Materials': 'Aluminum', 'Manufacturer': 'VisionCam', 'Country': 'China', 'Warranty': '1 year' },
    techSpecs: { 'Resolution': '4K @ 30fps', 'FoV': '90° adjustable', 'Mic': 'Stereo AI Noise Cancel', 'Focus': 'Auto with AI tracking', 'Mount': 'Universal clip + tripod', 'Connection': 'USB-C', 'HDR': 'Yes' },
    inBox: ['Webcam', 'USB-C Cable', 'Privacy Shutter', 'Tripod Mount', 'Carry Pouch'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Sam O.', date: '2024-12-11', stars: 4, text: 'Image quality is stellar for the price. The AI tracking keeps me in frame during presentations.' },
      { author: 'Laura H.', date: '2024-11-15', stars: 5, text: 'Finally a webcam that makes me look good on Zoom calls. The 4K detail is noticeable.' }
    ],
    relatedIds: [1, 4, 6]
  },
  {
    id: 11, name: 'NVMe SSD 2TB Pro', brand: 'SpeedStore', model: 'SS-NV2T-2024', sku: 'SS-NV2T-001',
    category: 'pc-components', price: 199, salePrice: 159, availability: 'in-stock', rating: 4.7, reviewCount: 312,
    image: 'SSD', color: '#e0f7fa',
    desc: 'Blazing-fast storage for gamers and professionals who demand speed. PCIe 4.0 x4 interface with read speeds up to 7,000 MB/s.',
    specs: { 'Dimensions': '80.0 x 22.0 x 2.4 mm', 'Weight': '7g', 'Colour': 'Black PCB', 'Materials': 'PCB & NAND', 'Manufacturer': 'SpeedStore', 'Country': 'South Korea', 'Warranty': '5 years' },
    techSpecs: { 'Read Speed': '7,000 MB/s', 'Write Speed': '6,500 MB/s', 'Interface': 'PCIe 4.0 x4 NVMe', 'Endurance': '1,200 TBW', 'Form Factor': 'M.2 2280', 'Controller': 'In-house 8-channel', 'NAND': '3D TLC', 'DRAM': '2GB LPDDR4' },
    inBox: ['NVMe SSD 2TB', 'Heatsink', 'Screwdriver', 'Manual'],
    shipping: 'Free shipping. 2-3 business days.',
    returns: '30-day returns.',
    reviews: [
      { author: 'Jordan F.', date: '2024-12-17', stars: 5, text: 'Windows boots in under 10 seconds now. Game load times are virtually eliminated.' },
      { author: 'Eric W.', date: '2024-11-30', stars: 5, text: 'Best value 2TB Gen4 SSD on the market. The included heatsink keeps temps under 60C.' }
    ],
    relatedIds: [5, 1, 8]
  },
  {
    id: 12, name: 'Gaming Monitor 27" Pro', brand: 'ViewMax', model: 'VM-27GP-2024', sku: 'VM-27GP-001',
    category: 'gaming', price: 449, salePrice: 349, availability: 'in-stock', rating: 4.6, reviewCount: 156,
    image: 'Monitor', color: '#fff3e0',
    desc: 'Competitive edge with ultra-smooth 240Hz refresh rate and vibrant IPS colors. 1ms response time for zero ghosting.',
    specs: { 'Dimensions': '61.4 x 36.5 x 5.5 cm', 'Weight': '5.8 kg', 'Colour': 'Matte Black', 'Materials': 'Plastic & Metal', 'Manufacturer': 'ViewMax', 'Country': 'China', 'Warranty': '3 years' },
    techSpecs: { 'Panel': 'Fast IPS', 'Size': '27"', 'Resolution': '2560 x 1440', 'Refresh Rate': '240Hz', 'Response Time': '1ms GtG', 'HDR': 'DisplayHDR 400', 'Color': '99% sRGB', 'Ports': '2x DP 1.4, 2x HDMI 2.1, USB hub' },
    inBox: ['Monitor', 'Stand', 'DP Cable', 'Power Cable', 'Manual'],
    shipping: 'Free shipping. 3-5 business days.',
    returns: '14-day returns for monitors.',
    reviews: [
      { author: 'Blake N.', date: '2024-12-13', stars: 5, text: 'Zero ghosting. Perfect for esports. The 240Hz makes a real difference in competitive FPS games.' },
      { author: 'Mia C.', date: '2024-11-25', stars: 4, text: 'Colors are vibrant and the stand is very adjustable. Wish it had better HDR though.' }
    ],
    relatedIds: [3, 5, 8]
  }
];

const newArrivals = [products[1], products[3], products[8], products[9], products[10], products[11]];
const specialOffers = products.filter(p => p.salePrice !== null);

// Demo orders for customer account
const demoOrders = [
  { id: 'IMO-2024-001', date: '2024-12-20', status: 'delivered', total: 1099, items: 1, products: ['ProBook X1 Ultra'] },
  { id: 'IMO-2024-002', date: '2024-12-15', status: 'shipped', total: 1248, items: 2, products: ['Galaxy Ultra S24', 'NoiseCancel Pro Max'] },
  { id: 'IMO-2024-003', date: '2024-12-10', status: 'processing', total: 499, items: 1, products: ['GameStation 5 Pro'] },
  { id: 'IMO-2024-004', date: '2024-11-28', status: 'delivered', total: 179, items: 1, products: ['Mesh Router AX6000'] }
];

// ============================================
// AUTHENTICATION
// ============================================
const AUTH_KEY = 'imo_auth_user';

function getUser() {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

function setUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function clearUser() {
  localStorage.removeItem(AUTH_KEY);
}

function isLoggedIn() {
  return getUser() !== null;
}

function isAdmin() {
  const user = getUser();
  return user && user.role === 'admin';
}

function login(username, password) {
  const accounts = {
    'admin': { username: 'admin', password: 'admin123', email: 'admin@imo-electronics.com', role: 'admin', name: 'Admin User' },
    'customer': { username: 'customer', password: 'customer123', email: 'customer@example.com', role: 'customer', name: 'John Customer' }
  };
  const account = accounts[username.toLowerCase()];
  if (account && account.password === password) {
    const user = { ...account };
    delete user.password;
    setUser(user);
    return { success: true, user };
  }
  return { success: false, message: 'Invalid username or password' };
}

function register(name, email, username, password) {
  const user = { username, email, role: 'customer', name };
  setUser(user);
  return { success: true, user };
}

function logout() {
  // Ask the user to confirm before signing out
  const confirmed = window.confirm('Are you sure you want to sign out?');
  if (confirmed) {
    clearUser();
    window.location.href = 'index.html';
  }
  // If user clicks Cancel, do nothing and stay on the current page
}

function updateHeader() {
  const user = getUser();
  const accountBtn = document.getElementById('accountBtn');
  const userBadge = document.getElementById('userBadge');
  const visitsCounter = document.getElementById('visitsCounter');

  if (accountBtn) {
    accountBtn.innerHTML = user
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> ${user.name.split(' ')[0]}`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Account`;
  }

  if (userBadge) {
    if (user) {
      userBadge.style.display = 'inline-flex';
      userBadge.textContent = user.role === 'admin' ? 'Admin' : user.name.split(' ')[0];
    } else {
      userBadge.style.display = 'none';
    }
  }

  if (visitsCounter) {
    if (isAdmin()) {
      visitsCounter.classList.add('visible');
      document.getElementById('visitCount').textContent = getVisits();
    } else {
      visitsCounter.classList.remove('visible');
    }
  }
}

// ============================================
// VISITS COUNTER (Admin only)
// ============================================
const VISITS_KEY = 'imo_site_visits';

function getVisits() {
  return parseInt(localStorage.getItem(VISITS_KEY) || '0');
}

function trackVisit() {
  // Only count if not already counted this session
  if (!sessionStorage.getItem('imo_visit_tracked')) {
    let visits = getVisits();
    visits++;
    localStorage.setItem(VISITS_KEY, visits.toString());
    sessionStorage.setItem('imo_visit_tracked', 'true');
  }
  updateHeader();
}

// ============================================
// CART
// ============================================
const CART_KEY = 'imo_cart';

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  showToast('Added to cart!', 'success');
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
  showToast('Removed from cart', 'info');
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
    renderCart();
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = count;
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? (product.salePrice || product.price) * item.qty : 0);
  }, 0);
}

function getProductById(id) {
  return products.find(p => p.id === id) || newArrivals.find(p => p.id === id);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// PRODUCT MODAL
// ============================================
function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const modal = document.getElementById('productModal');
  const body = document.getElementById('modalBody');

  const specsRows = Object.entries(product.specs).map(([k, v]) =>
    `<tr><td>${k}</td><td>${v}</td></tr>`
  ).join('');

  const techSpecsRows = Object.entries(product.techSpecs).map(([k, v]) =>
    `<tr><td>${k}</td><td>${v}</td></tr>`
  ).join('');

  const reviewsHtml = product.reviews.map(r => `
    <div class="review-item">
      <div class="review-header">
        <span class="review-author">${r.author}</span>
        <span class="review-date">${r.date}</span>
      </div>
      <div class="stars" style="margin-bottom:6px;">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <div class="review-text">${r.text}</div>
    </div>
  `).join('');

  const relatedHtml = product.relatedIds.map(rid => {
    const rp = getProductById(rid);
    if (!rp) return '';
    return `
      <div class="pm-related-item" onclick="openProductModal(${rp.id}); event.stopPropagation();">
        <div class="pm-related-img" style="background:${rp.color}">${rp.image}</div>
        <div class="pm-related-name">${rp.name}</div>
        <div class="pm-related-price">$${rp.salePrice || rp.price}</div>
      </div>
    `;
  }).join('');

  const availabilityClass = product.availability === 'in-stock' ? 'in-stock' : product.availability === 'low-stock' ? 'low-stock' : 'out-stock';
  const availabilityText = product.availability === 'in-stock' ? 'In Stock' : product.availability === 'low-stock' ? 'Low Stock' : 'Out of Stock';
  const saveAmount = product.salePrice ? product.price - product.salePrice : 0;

  body.innerHTML = `
    <div class="pm-grid">
      <div class="pm-images">
        <div class="pm-main-img" style="background:${product.color}">${product.image}</div>
        <div class="pm-thumbs">
          <div class="pm-thumb active" style="background:${product.color}">Main</div>
          <div class="pm-thumb" style="background:${product.color};opacity:0.7">Angle</div>
          <div class="pm-thumb" style="background:${product.color};opacity:0.5">Detail</div>
          <div class="pm-thumb" style="background:${product.color};opacity:0.3">Box</div>
        </div>
      </div>
      <div class="pm-details">
        <div class="pm-header">
          <div class="pm-brand">${product.brand}</div>
          <h2 class="pm-name">${product.name}</h2>
          <div class="pm-meta">
            <span>Model: ${product.model}</span>
            <span>SKU: ${product.sku}</span>
            <span>Category: ${categories.find(c => c.id === product.category)?.name || product.category}</span>
          </div>
          <div class="pm-rating">
            <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span class="rating-count">${product.rating} (${product.reviewCount} reviews)</span>
          </div>
        </div>
        <div class="pm-price-row">
          <span class="pm-price">$${product.salePrice || product.price}</span>
          ${product.salePrice ? `<span class="pm-old-price">$${product.price}</span>` : ''}
          ${saveAmount > 0 ? `<span class="pm-save">Save $${saveAmount}</span>` : ''}
        </div>
        <div class="pm-availability ${availabilityClass}">
          <span style="width:8px;height:8px;border-radius:50%;background:currentColor;display:inline-block;"></span>
          ${availabilityText}
        </div>
        <div class="pm-actions">
          <div class="qty-selector">
            <button onclick="const el=this.nextElementSibling; if(el.value>1) el.value--; updateModalQty()">-</button>
            <input type="number" id="modalQty" value="1" min="1" max="10" readonly>
            <button onclick="const el=this.previousElementSibling; if(el.value<10) el.value++; updateModalQty()">+</button>
          </div>
          <button class="btn btn-primary btn-lg" style="flex:1;" onclick="addToCartFromModal(${product.id})">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add to cart
          </button>
        </div>
        <div class="pm-tabs">
          <button class="pm-tab active" onclick="switchTab(this, 'desc')">Description</button>
          <button class="pm-tab" onclick="switchTab(this, 'specs')">Specifications</button>
          <button class="pm-tab" onclick="switchTab(this, 'tech')">Tech Specs</button>
          <button class="pm-tab" onclick="switchTab(this, 'reviews')">Reviews (${product.reviews.length})</button>
        </div>
        <div id="tab-desc" class="pm-tab-content active">
          <div class="pm-desc">${product.desc}</div>
          <h4 style="margin-top:16px;font-size:14px;font-weight:700;margin-bottom:8px;">What's in the box</h4>
          <ul style="padding-left:20px;font-size:14px;color:var(--text-muted);line-height:1.8;">
            ${product.inBox.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div id="tab-specs" class="pm-tab-content">
          <table class="pm-specs-table">${specsRows}</table>
        </div>
        <div id="tab-tech" class="pm-tab-content">
          <table class="pm-specs-table">${techSpecsRows}</table>
        </div>
        <div id="tab-reviews" class="pm-tab-content">
          ${reviewsHtml}
        </div>
      </div>
    </div>
    <div class="pm-related">
      <h4>Related products</h4>
      <div class="pm-related-grid">${relatedHtml}</div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function switchTab(btn, tabId) {
  document.querySelectorAll('.pm-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pm-tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + tabId).classList.add('active');
}

function updateModalQty() {}

function addToCartFromModal(productId) {
  const qty = parseInt(document.getElementById('modalQty')?.value || '1');
  addToCart(productId, qty);
  closeProductModal();
}

// ============================================
// RENDER FUNCTIONS
// ============================================
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = categories.map(c => `
    <div class="cat-card" onclick="filterByCategory('${c.id}')">
      <div class="cat-icon" style="background:${c.color}">${c.icon}</div>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </div>
  `).join('');
}

function renderProductCard(p) {
  const badge = p.salePrice
    ? `<span class="product-badge badge-sale">Sale</span>`
    : p.availability === 'new'
    ? `<span class="product-badge badge-new">New</span>`
    : '';
  const oldPrice = p.salePrice ? `<span class="product-old-price">$${p.price}</span>` : '';
  const saveBadge = p.salePrice ? `<span class="product-save">Save $${p.price - p.salePrice}</span>` : '';
  return `
    <div class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-img" style="background:${p.color}">
        ${badge}
        <span class="placeholder-text">${p.image}</span>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
          <span class="rating-count">(${p.reviewCount})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">$${p.salePrice || p.price}</span>
          ${oldPrice}
          ${saveBadge}
        </div>
      </div>
    </div>
  `;
}

function renderProducts(list, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = list.map(renderProductCard).join('');
}

function renderFeatures() {
  const grid = document.getElementById('featuresGrid');
  if (!grid) return;
  const features = [
    { icon: '🔒', title: 'Secure payments', desc: '256-bit SSL encryption on every transaction. Your data is always protected.' },
    { icon: '🛡️', title: '2-year warranty', desc: 'Full coverage on all electronics and parts. Shop with complete confidence.' },
    { icon: '🚚', title: 'Fast delivery', desc: 'Free express shipping on orders over $500. Track your order in real-time.' },
    { icon: '💬', title: '24/7 support', desc: 'Expert help via live chat, email, or phone. We are here whenever you need us.' }
  ];
  grid.innerHTML = features.map(f => `
    <div class="feature-card">
      <div class="feature-icon">${f.icon}</div>
      <h4>${f.title}</h4>
      <p>${f.desc}</p>
    </div>
  `).join('');
}

function filterByCategory(catId) {
  window.location.href = 'index.html#featured';
  // In a real app, this would filter the products
  showToast(`Showing ${categories.find(c => c.id === catId)?.name || catId}`, 'info');
}

// ============================================
// CART PAGE RENDERING
// ============================================
function renderCart() {
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  const empty = document.getElementById('emptyCart');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (container) container.style.display = 'none';
    if (summary) summary.style.display = 'none';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (container) container.style.display = 'flex';
  if (summary) summary.style.display = 'block';
  if (empty) empty.style.display = 'none';

  let subtotal = 0;
  let discount = 0;

  container.innerHTML = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return '';
    const price = product.salePrice || product.price;
    const itemTotal = price * item.qty;
    subtotal += itemTotal;
    if (product.salePrice) discount += (product.price - product.salePrice) * item.qty;

    return `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${product.color}">${product.image}</div>
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <p>${product.brand} &middot; ${categories.find(c => c.id === product.category)?.name}</p>
          <div class="qty-selector" style="margin-top:10px;width:fit-content;">
            <button onclick="updateCartQty(${item.id}, ${item.qty - 1})">-</button>
            <input type="text" value="${item.qty}" readonly style="width:40px;">
            <button onclick="updateCartQty(${item.id}, ${item.qty + 1})">+</button>
          </div>
        </div>
        <div class="cart-item-price">
          <div class="price">$${itemTotal.toFixed(2)}</div>
          ${product.salePrice ? `<div style="font-size:12px;color:var(--danger);font-weight:600;">Save $${((product.price - product.salePrice) * item.qty).toFixed(2)}</div>` : ''}
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  const shipping = subtotal > 500 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (summary) {
    summary.innerHTML = `
      <h3>Order summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      ${discount > 0 ? `<div class="summary-row" style="color:var(--danger);"><span>Discount</span><span>-$${discount.toFixed(2)}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
      <div class="summary-row"><span>Tax (8%)</span><span>$${tax.toFixed(2)}</span></div>
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <div class="coupon-input">
        <input type="text" placeholder="Enter coupon code">
        <button class="btn btn-secondary btn-sm">Apply</button>
      </div>
      <button class="btn btn-primary btn-block btn-lg" onclick="proceedToCheckout()" style="margin-top:8px;">
        Proceed to checkout
      </button>
      <p style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:12px;">
        ${shipping === 0 ? 'You qualify for free shipping!' : `Add $${(500 - subtotal).toFixed(2)} more for free shipping`}
      </p>
    `;
  }
}

function proceedToCheckout() {
  if (!isLoggedIn()) {
    sessionStorage.setItem('imo_checkout_redirect', 'true');
    window.location.href = 'login.html?redirect=checkout.html';
  } else {
    window.location.href = 'checkout.html';
  }
}

// ============================================
// CHECKOUT PAGE RENDERING
// ============================================
function renderCheckout() {
  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const itemsContainer = document.getElementById('checkoutItems');
  const summaryContainer = document.getElementById('checkoutSummary');
  if (!itemsContainer) return;

  let subtotal = 0;
  let discount = 0;

  itemsContainer.innerHTML = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return '';
    const price = product.salePrice || product.price;
    const itemTotal = price * item.qty;
    subtotal += itemTotal;
    if (product.salePrice) discount += (product.price - product.salePrice) * item.qty;

    return `
      <div class="checkout-item">
        <div class="checkout-item-img" style="background:${product.color}">${product.image}</div>
        <div class="checkout-item-info">
          <h5>${product.name}</h5>
          <p>Qty: ${item.qty}</p>
        </div>
        <div class="checkout-item-price">$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  }).join('');

  const shipping = subtotal > 500 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <h3>Order summary</h3>
      <div class="summary-row"><span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)</span><span>$${subtotal.toFixed(2)}</span></div>
      ${discount > 0 ? `<div class="summary-row" style="color:var(--danger);"><span>Discount</span><span>-$${discount.toFixed(2)}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
      <div class="summary-row"><span>Tax</span><span>$${tax.toFixed(2)}</span></div>
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    `;
  }
}

function submitCheckout(e) {
  e.preventDefault();
  showToast('Order placed successfully! Thank you for shopping with IMO Electronics.', 'success');
  clearCart();
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 2000);
}

// ============================================
// ACCOUNT PAGE RENDERING
// ============================================
function renderAccount() {
  const user = getUser();
  if (!user) {
    window.location.href = 'login.html?redirect=account.html';
    return;
  }

  const nameEl = document.getElementById('accountName');
  const emailEl = document.getElementById('accountEmail');
  if (nameEl) nameEl.textContent = user.name;
  if (emailEl) emailEl.textContent = user.email;
}

function renderOrders() {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;

  const user = getUser();
  if (!user) {
    window.location.href = 'login.html?redirect=orders.html';
    return;
  }

  tbody.innerHTML = demoOrders.map(o => {
    const statusClass = `status-${o.status}`;
    const statusText = o.status.charAt(0).toUpperCase() + o.status.slice(1);
    return `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        <td>${o.products.join(', ')}</td>
        <td>$${o.total.toFixed(2)}</td>
      </tr>
    `;
  }).join('');
}

// ============================================
// SEARCH
// ============================================
function setupSearch() {
  const searchInput = document.querySelector('.search-bar input');
  if (!searchInput) return;
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) {
      renderProducts(products, 'featuredGrid');
      return;
    }
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
    renderProducts(filtered, 'featuredGrid');
  });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  updateHeader();
  updateCartCount();
  trackVisit();

  // Close modal on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      const loginModal = document.getElementById('loginModal');
      if (loginModal) loginModal.classList.remove('active');
    }
  });

  // Close modal on overlay click
  const overlay = document.getElementById('productModal');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeProductModal();
    });
  }
});


// ============================================
// ADMIN PANEL FUNCTIONS
// ============================================
const ADMIN_PRODUCTS_KEY = 'imo_admin_products';
const BARCODE_PRODUCTS_KEY = 'imo_barcode_products';

// Barcode product database (pre-populated demo data + future scanned items)
function getBarcodeDatabase() {
  let db = JSON.parse(localStorage.getItem(BARCODE_PRODUCTS_KEY) || 'null');
  if (!db) {
    // Pre-populate with demo products mapped to barcodes
    db = {
      '123456789012': { id: 1, name: 'ProBook X1 Ultra', brand: 'TechPro', price: 1299, salePrice: 1099, category: 'laptops' },
      '123456789013': { id: 2, name: 'Galaxy Ultra S24', brand: 'Samsung', price: 1199, salePrice: 999, category: 'smartphones' },
      '123456789014': { id: 3, name: 'GameStation 5 Pro', brand: 'Sony', price: 549, salePrice: 499, category: 'gaming' },
      '123456789015': { id: 4, name: 'TabPro 12 Studio', brand: 'TechPro', price: 799, salePrice: null, category: 'tablets' },
      '123456789016': { id: 5, name: 'RTX 4080 Super', brand: 'NVIDIA', price: 1199, salePrice: 899, category: 'pc-components' },
      '123456789017': { id: 6, name: 'NoiseCancel Pro Max', brand: 'AudioTech', price: 349, salePrice: 249, category: 'accessories' },
      '123456789018': { id: 7, name: 'Mesh Router AX6000', brand: 'NetLink', price: 229, salePrice: 179, category: 'networking' },
      '123456789019': { id: 8, name: 'MechKey RGB Pro', brand: 'KeyCraft', price: 159, salePrice: 129, category: 'accessories' },
      '123456789020': { id: 9, name: 'SmartWatch Ultra 2', brand: 'TechPro', price: 799, salePrice: null, category: 'accessories' },
      '123456789021': { id: 10, name: '4K Webcam Pro', brand: 'VisionCam', price: 199, salePrice: 149, category: 'accessories' },
      '123456789022': { id: 11, name: 'NVMe SSD 2TB Pro', brand: 'SpeedStore', price: 199, salePrice: 159, category: 'pc-components' },
      '123456789023': { id: 12, name: 'Gaming Monitor 27" Pro', brand: 'ViewMax', price: 449, salePrice: 349, category: 'gaming' }
    };
    localStorage.setItem(BARCODE_PRODUCTS_KEY, JSON.stringify(db));
  }
  return db;
}

function saveBarcodeDatabase(db) {
  localStorage.setItem(BARCODE_PRODUCTS_KEY, JSON.stringify(db));
}

function scanBarcode(barcode) {
  const db = getBarcodeDatabase();
  const product = db[barcode];
  return product || null;
}

function addBarcodeProduct(barcode, productData) {
  const db = getBarcodeDatabase();
  db[barcode] = productData;
  saveBarcodeDatabase(db);
}

// Admin: Get all products (merged from demo + admin-added)
function getAdminProducts() {
  const adminProducts = JSON.parse(localStorage.getItem(ADMIN_PRODUCTS_KEY) || '[]');
  // Merge with demo products, admin products take precedence
  const allProducts = [...products];
  adminProducts.forEach(ap => {
    const idx = allProducts.findIndex(p => p.id === ap.id);
    if (idx >= 0) {
      allProducts[idx] = ap;
    } else {
      allProducts.push(ap);
    }
  });
  return allProducts;
}

function saveAdminProducts(adminProducts) {
  localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(adminProducts));
}

function addAdminProduct(product) {
  const adminProducts = JSON.parse(localStorage.getItem(ADMIN_PRODUCTS_KEY) || '[]');
  // Generate new ID
  const allProducts = getAdminProducts();
  const maxId = Math.max(...allProducts.map(p => p.id), 0);
  product.id = maxId + 1;
  product.rating = 0;
  product.reviewCount = 0;
  product.reviews = [];
  product.relatedIds = [];
  adminProducts.push(product);
  saveAdminProducts(adminProducts);

  // Also add to barcode DB with a generated barcode
  const barcode = '98765432' + String(product.id).padStart(4, '0');
  addBarcodeProduct(barcode, {
    id: product.id,
    name: product.name,
    brand: product.brand,
    price: product.price,
    salePrice: product.salePrice,
    category: product.category
  });

  return product;
}

function updateAdminProduct(updatedProduct) {
  const adminProducts = JSON.parse(localStorage.getItem(ADMIN_PRODUCTS_KEY) || '[]');
  const idx = adminProducts.findIndex(p => p.id === updatedProduct.id);
  if (idx >= 0) {
    adminProducts[idx] = updatedProduct;
  } else {
    // It's a demo product being modified - add to admin overrides
    adminProducts.push(updatedProduct);
  }
  saveAdminProducts(adminProducts);
}

function deleteAdminProduct(productId) {
  const adminProducts = JSON.parse(localStorage.getItem(ADMIN_PRODUCTS_KEY) || '[]');
  const filtered = adminProducts.filter(p => p.id !== productId);
  saveAdminProducts(filtered);

  // Also remove from barcode DB
  const db = getBarcodeDatabase();
  const barcodeKey = Object.keys(db).find(k => db[k].id === productId);
  if (barcodeKey) {
    delete db[barcodeKey];
    saveBarcodeDatabase(db);
  }
}

// Admin: Render product table
function renderAdminProducts() {
  const tbody = document.getElementById('adminProductsTable');
  if (!tbody) return;

  const allProducts = getAdminProducts();
  const searchTerm = (document.getElementById('adminSearch')?.value || '').toLowerCase();
  const filtered = searchTerm 
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchTerm) || p.sku.toLowerCase().includes(searchTerm))
    : allProducts;

  tbody.innerHTML = filtered.map(p => {
    const isAdminAdded = !products.find(dp => dp.id === p.id);
    return `
      <tr>
        <td>
          <div class="product-cell">
            <div class="product-thumb" style="background:${p.color || '#f0f0f0'}">${p.image || 'Product'}</div>
            <div>
              <div class="product-name-cell">${p.name}</div>
              <div class="product-sku">${p.sku} ${isAdminAdded ? '<span style="color:var(--accent);font-weight:600;">(Admin)</span>' : ''}</div>
            </div>
          </div>
        </td>
        <td>${categories.find(c => c.id === p.category)?.name || p.category}</td>
        <td class="price-cell">
          $${p.salePrice || p.price}
          ${p.salePrice ? `<span class="old">$${p.price}</span>` : ''}
        </td>
        <td>${p.availability === 'in-stock' ? '<span style="color:var(--success);font-weight:600;">In Stock</span>' : p.availability === 'low-stock' ? '<span style="color:var(--warning);font-weight:600;">Low Stock</span>' : '<span style="color:var(--danger);font-weight:600;">Out of Stock</span>'}</td>
        <td class="actions-cell">
          <button class="btn-edit" onclick="openEditProduct(${p.id})">Edit</button>
          <button class="btn-delete" onclick="confirmDeleteProduct(${p.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  // Update stats
  const statsEl = document.getElementById('adminStats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="admin-stat-card"><h3>${allProducts.length}</h3><p>Total products</p></div>
      <div class="admin-stat-card"><h3>${allProducts.filter(p => p.salePrice).length}</h3><p>On sale</p></div>
      <div class="admin-stat-card"><h3>${allProducts.filter(p => p.availability === 'in-stock').length}</h3><p>In stock</p></div>
      <div class="admin-stat-card"><h3>${allProducts.filter(p => !products.find(dp => dp.id === p.id)).length}</h3><p>Admin added</p></div>
    `;
  }
}

// Admin: Open add product modal
function openAddProduct() {
  document.getElementById('productModalTitle').textContent = 'Add New Product';
  document.getElementById('productForm').reset();
  document.getElementById('productId').value = '';
  document.getElementById('specsContainer').innerHTML = `
    <div class="spec-row">
      <input type="text" placeholder="Attribute (e.g. CPU)" class="spec-key">
      <input type="text" placeholder="Value (e.g. Intel i7)" class="spec-value">
      <button type="button" onclick="this.parentElement.remove()">Remove</button>
    </div>
  `;
  document.getElementById('techSpecsContainer').innerHTML = `
    <div class="spec-row">
      <input type="text" placeholder="Attribute (e.g. RAM)" class="tech-spec-key">
      <input type="text" placeholder="Value (e.g. 16GB)" class="tech-spec-value">
      <button type="button" onclick="this.parentElement.remove()">Remove</button>
    </div>
  `;
  document.getElementById('barcodeStatus').textContent = '';
  document.getElementById('barcodeStatus').className = 'barcode-status';
  document.getElementById('productModal').classList.add('active');
}

// Admin: Open edit product modal
function openEditProduct(productId) {
  const allProducts = getAdminProducts();
  const p = allProducts.find(prod => prod.id === productId);
  if (!p) return;

  document.getElementById('productModalTitle').textContent = 'Edit Product';
  document.getElementById('productId').value = p.id;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodBrand').value = p.brand;
  document.getElementById('prodModel').value = p.model || '';
  document.getElementById('prodSku').value = p.sku;
  document.getElementById('prodCategory').value = p.category;
  document.getElementById('prodPrice').value = p.price;
  document.getElementById('prodSalePrice').value = p.salePrice || '';
  document.getElementById('prodDesc').value = p.desc || '';
  document.getElementById('prodAvailability').value = p.availability || 'in-stock';
  document.getElementById('prodColor').value = p.color || '#f0f0f0';
  document.getElementById('prodImage').value = p.image || 'Product';

  // Specs
  const specsContainer = document.getElementById('specsContainer');
  specsContainer.innerHTML = Object.entries(p.specs || {}).map(([k, v]) => `
    <div class="spec-row">
      <input type="text" value="${k}" class="spec-key">
      <input type="text" value="${v}" class="spec-value">
      <button type="button" onclick="this.parentElement.remove()">Remove</button>
    </div>
  `).join('');

  // Tech specs
  const techContainer = document.getElementById('techSpecsContainer');
  techContainer.innerHTML = Object.entries(p.techSpecs || {}).map(([k, v]) => `
    <div class="spec-row">
      <input type="text" value="${k}" class="tech-spec-key">
      <input type="text" value="${v}" class="tech-spec-value">
      <button type="button" onclick="this.parentElement.remove()">Remove</button>
    </div>
  `).join('');

  document.getElementById('barcodeStatus').textContent = '';
  document.getElementById('barcodeStatus').className = 'barcode-status';
  document.getElementById('productModal').classList.add('active');
}

// Admin: Save product (add or update)
function saveProductForm(e) {
  e.preventDefault();

  const productId = document.getElementById('productId').value;
  const specs = {};
  document.querySelectorAll('#specsContainer .spec-row').forEach(row => {
    const key = row.querySelector('.spec-key').value.trim();
    const val = row.querySelector('.spec-value').value.trim();
    if (key && val) specs[key] = val;
  });

  const techSpecs = {};
  document.querySelectorAll('#techSpecsContainer .spec-row').forEach(row => {
    const key = row.querySelector('.tech-spec-key').value.trim();
    const val = row.querySelector('.tech-spec-value').value.trim();
    if (key && val) techSpecs[key] = val;
  });

  const productData = {
    name: document.getElementById('prodName').value.trim(),
    brand: document.getElementById('prodBrand').value.trim(),
    model: document.getElementById('prodModel').value.trim(),
    sku: document.getElementById('prodSku').value.trim(),
    category: document.getElementById('prodCategory').value,
    price: parseFloat(document.getElementById('prodPrice').value),
    salePrice: parseFloat(document.getElementById('prodSalePrice').value) || null,
    availability: document.getElementById('prodAvailability').value,
    desc: document.getElementById('prodDesc').value.trim(),
    color: document.getElementById('prodColor').value,
    image: document.getElementById('prodImage').value.trim() || 'Product',
    specs: specs,
    techSpecs: techSpecs,
    inBox: ['Product unit', 'Charging cable', 'User manual'],
    shipping: 'Free shipping. 2-5 business days.',
    returns: '30-day hassle-free returns.',
    reviews: []
  };

  if (productId) {
    productData.id = parseInt(productId);
    // Preserve existing reviews if editing
    const existing = getAdminProducts().find(p => p.id === productData.id);
    if (existing && existing.reviews) productData.reviews = existing.reviews;
    if (existing && existing.relatedIds) productData.relatedIds = existing.relatedIds;
    updateAdminProduct(productData);
    showToast('Product updated successfully!', 'success');
  } else {
    addAdminProduct(productData);
    showToast('Product added successfully!', 'success');
  }

  closeAdminModal();
  renderAdminProducts();
}

// Admin: Delete confirmation
function confirmDeleteProduct(productId) {
  const allProducts = getAdminProducts();
  const p = allProducts.find(prod => prod.id === productId);
  if (!p) return;

  document.getElementById('deleteProductName').textContent = p.name;
  document.getElementById('confirmDeleteBtn').onclick = function() {
    deleteAdminProduct(productId);
    closeDeleteModal();
    renderAdminProducts();
    showToast('Product deleted successfully!', 'info');
  };
  document.getElementById('deleteModal').classList.add('active');
}

function closeDeleteModal() {
  document.getElementById('deleteModal').classList.remove('active');
}

function closeAdminModal() {
  document.getElementById('productModal').classList.remove('active');
}

// Admin: Add spec row
function addSpecRow(containerId, keyClass, valueClass) {
  const container = document.getElementById(containerId);
  const row = document.createElement('div');
  row.className = 'spec-row';
  row.innerHTML = `
    <input type="text" placeholder="Attribute" class="${keyClass}">
    <input type="text" placeholder="Value" class="${valueClass}">
    <button type="button" onclick="this.parentElement.remove()">Remove</button>
  `;
  container.appendChild(row);
}

// Admin: Barcode scan handler
function handleBarcodeScan() {
  const barcode = document.getElementById('barcodeInput').value.trim();
  const statusEl = document.getElementById('barcodeStatus');

  if (!barcode) {
    statusEl.textContent = 'Please enter a barcode';
    statusEl.className = 'barcode-status not-found';
    return;
  }

  const product = scanBarcode(barcode);

  if (product) {
    statusEl.textContent = `Found: ${product.name} by ${product.brand} - $${product.salePrice || product.price}`;
    statusEl.className = 'barcode-status found';

    // Pre-fill the form
    document.getElementById('prodName').value = product.name;
    document.getElementById('prodBrand').value = product.brand;
    document.getElementById('prodPrice').value = product.price;
    document.getElementById('prodSalePrice').value = product.salePrice || '';
    document.getElementById('prodCategory').value = product.category;
    document.getElementById('prodSku').value = 'BC-' + barcode;

    // Check if product exists in admin DB
    const allProducts = getAdminProducts();
    const existing = allProducts.find(p => p.name === product.name);
    if (existing) {
      statusEl.textContent += ' (Product already exists - you can update it)';
      document.getElementById('productId').value = existing.id;
      document.getElementById('productModalTitle').textContent = 'Update Product (from Barcode)';
    } else {
      document.getElementById('productId').value = '';
      document.getElementById('productModalTitle').textContent = 'Add Product (from Barcode)';
    }
  } else {
    statusEl.textContent = 'Product not found in barcode database. You can add it manually below.';
    statusEl.className = 'barcode-status not-found';
  }
}

// Admin: Check access
function checkAdminAccess() {
  if (!isAdmin()) {
    showToast('Access denied. Admin privileges required.', 'error');
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// ============================================
// PAYFAST INTEGRATION
// ============================================
const PAYFAST_CONFIG = {
  merchantId: '10000100',        // Sandbox merchant ID
  merchantKey: '46f0cd694581a',  // Sandbox merchant key
  passphrase: 'jt7NOE43FZPn',   // Sandbox passphrase
  sandbox: true,
  returnUrl: window.location.origin + '/success.html',
  cancelUrl: window.location.origin + '/cancel.html',
  notifyUrl: window.location.origin + '/notify.html'
};

function generatePayFastSignature(data, passphrase) {
  // Build parameter string (keys in alphabetical order)
  const keys = Object.keys(data).sort();
  let paramString = '';
  keys.forEach(key => {
    if (data[key] !== '' && data[key] !== null && data[key] !== undefined) {
      paramString += key + '=' + encodeURIComponent(String(data[key]).trim()) + '&';
    }
  });
  paramString = paramString.slice(0, -1);

  if (passphrase) {
    paramString += '&passphrase=' + encodeURIComponent(passphrase);
  }

  // MD5 hash
  return md5(paramString);
}

// Simple MD5 implementation for demo
function md5(string) {
  // For demo purposes, return a placeholder signature
  // In production, use a proper MD5 library or server-side generation
  return btoa(string).replace(/[^a-zA-Z0-9]/g, '').substring(0, 32).toLowerCase();
}

function buildPayFastForm() {
  const cart = getCart();
  if (cart.length === 0) return null;

  const user = getUser();
  let subtotal = 0;
  let itemNames = [];

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (product) {
      const price = product.salePrice || product.price;
      subtotal += price * item.qty;
      itemNames.push(product.name + ' x' + item.qty);
    }
  });

  const shipping = subtotal > 500 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const orderId = 'IMO-' + Date.now();

  const pfData = {
    merchant_id: PAYFAST_CONFIG.merchantId,
    merchant_key: PAYFAST_CONFIG.merchantKey,
    return_url: PAYFAST_CONFIG.returnUrl,
    cancel_url: PAYFAST_CONFIG.cancelUrl,
    notify_url: PAYFAST_CONFIG.notifyUrl,
    name_first: user ? user.name.split(' ')[0] : 'Guest',
    name_last: user ? (user.name.split(' ')[1] || '') : 'Customer',
    email_address: user ? user.email : 'guest@imo-electronics.com',
    m_payment_id: orderId,
    amount: total.toFixed(2),
    item_name: 'IMO Electronics Order',
    item_description: itemNames.join(', ').substring(0, 255),
    custom_int1: cart.length,
    custom_str1: user ? user.username : 'guest'
  };

  const signature = generatePayFastSignature(pfData, PAYFAST_CONFIG.passphrase);
  pfData.signature = signature;

  const pfHost = PAYFAST_CONFIG.sandbox ? 'sandbox.payfast.co.za' : 'www.payfast.co.za';

  let formHtml = `<form action="https://${pfHost}/eng/process" method="post" id="payfastForm">`;
  Object.entries(pfData).forEach(([key, value]) => {
    formHtml += `<input type="hidden" name="${key}" value="${value}">`;
  });
  formHtml += '</form>';

  return formHtml;
}

function submitPayFastPayment() {
  const formHtml = buildPayFastForm();
  if (!formHtml) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  // Insert form and submit
  const container = document.getElementById('payfastFormContainer');
  if (container) {
    container.innerHTML = formHtml;
    document.getElementById('payfastForm').submit();
  }
}

function renderPayFastSection() {
  const container = document.getElementById('payfastSection');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.style.display = 'none';
    return;
  }

  let subtotal = 0;
  cart.forEach(item => {
    const product = getProductById(item.id);
    if (product) {
      subtotal += (product.salePrice || product.price) * item.qty;
    }
  });
  const shipping = subtotal > 500 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  container.innerHTML = `
    <div class="payfast-section">
      <h4>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
        Pay with PayFast
      </h4>
      <p>Secure online payment via PayFast (South Africa's trusted payment gateway). Accepts credit cards, instant EFT, and more.</p>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <span class="payfast-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          ${PAYFAST_CONFIG.sandbox ? 'Sandbox Mode' : 'Live Mode'}
        </span>
        <span style="font-size:14px;font-weight:700;">Total: $${total.toFixed(2)}</span>
      </div>
      <button class="payfast-checkout-btn" onclick="submitPayFastPayment()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
        Pay $${total.toFixed(2)} with PayFast
      </button>
      <div id="payfastFormContainer" style="display:none;"></div>
      <div class="payfast-test-note">
        <strong>Sandbox mode active.</strong> Use test credentials: Card number <code>4111111111111111</code>, any future expiry, any CVV. 
        Or use sandbox login: <code>sbtu01@payfast.co.za</code> / <code>clientpass</code>
      </div>
    </div>
  `;
}

// ============================================
// REDIRECT HANDLING
// ============================================
function handleRedirects() {
  const params = new URLSearchParams(window.location.search);

  // Checkout redirect after login
  if (params.get('redirect') === 'checkout.html' && isLoggedIn()) {
    if (getCart().length > 0) {
      window.location.href = 'checkout.html';
    }
  }

  // Admin redirect - no landing page access for admin
  if (isAdmin() && window.location.pathname.includes('index.html')) {
    // Allow admin to see landing page but show admin badge
    const hero = document.querySelector('.hero');
    if (hero) {
      const banner = document.createElement('div');
      banner.style.cssText = 'background:var(--accent);color:#fff;padding:10px;text-align:center;font-size:13px;font-weight:600;';
      banner.innerHTML = 'Admin Mode: <a href="admin.html" style="color:#fff;text-decoration:underline;">Go to Admin Panel</a> | <button onclick="logout()" style="background:none;color:#fff;text-decoration:underline;border:none;cursor:pointer;font-weight:600;">Sign out</button>';
      document.body.insertBefore(banner, document.body.firstChild);
    }
  }
}
