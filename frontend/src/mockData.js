// Mock data for Touch.com.ua clone

export const categories = [
  { id: 1, name: "Хай! Заряджай від 499 грн", icon: "⚡", hasSubmenu: false, link: "/chargers" },
  { id: 2, name: "Техніка Apple", icon: "🍎", hasSubmenu: true, link: "/apple" },
  { id: 3, name: "Техніка Xiaomi", icon: "📱", hasSubmenu: true, link: "/xiaomi" },
  { id: 4, name: "Б/У та уцінка", icon: "💰", hasSubmenu: false, link: "/used" },
  { id: 5, name: "Смартфони та телефони", icon: "📱", hasSubmenu: true, link: "/smartphones" },
  { id: 6, name: "Ноутбуки, ПК, планшети", icon: "💻", hasSubmenu: true, link: "/laptops" },
  { id: 7, name: "Смарт-годинники та гаджети", icon: "⌚", hasSubmenu: true, link: "/smartwatch" },
  { id: 8, name: "Фото та відео", icon: "📷", hasSubmenu: true, link: "/photo" },
  { id: 9, name: "Аудіотехніка", icon: "🎵", hasSubmenu: true, link: "/audio" },
  { id: 10, name: "Телевізори та проектори", icon: "📺", hasSubmenu: true, link: "/tv" },
  { id: 11, name: "Ігрові консолі та геймінг", icon: "🎮", hasSubmenu: true, link: "/gaming" },
  { id: 12, name: "Краса та здоров'я", icon: "💅", hasSubmenu: true, link: "/beauty" },
  { id: 13, name: "Техніка для кухні", icon: "🍳", hasSubmenu: true, link: "/kitchen" },
  { id: 14, name: "Техніка для дому", icon: "🏠", hasSubmenu: true, link: "/home" },
  { id: 15, name: "Аксесуари для електроніки", icon: "🔌", hasSubmenu: true, link: "/accessories" }
];

export const popularCategories = [
  { name: "Смартфони", image: "/api/placeholder/80/80", link: "/smartphones" },
  { name: "Смарт-годинники", image: "/api/placeholder/80/80", link: "/smartwatch" },
  { name: "Навушники", image: "/api/placeholder/80/80", link: "/headphones" },
  { name: "Ноутбуки", image: "/api/placeholder/80/80", link: "/laptops" },
  { name: "Планшети", image: "/api/placeholder/80/80", link: "/tablets" },
  { name: "Телевізори", image: "/api/placeholder/80/80", link: "/tv" }
];

export const heroProducts = [
  {
    id: 1,
    title: "Новий рівень від Apple",
    subtitle: "iPhone Air | iPhone 17 | 17 Pro | 17 Pro Max | Watch Series 11 | SE 3 | Ultra 3 | AirPods Pro 3",
    buttonText: "Передзамовлення",
    image: "/api/placeholder/400/300",
    badge: "Новинка"
  }
];

export const products = [
  {
    id: 1,
    name: "Смартфон Apple iPhone 16 Pro Max 256GB Natural Titanium",
    code: "123456",
    price: 51499,
    oldPrice: 56399,
    discount: 4900,
    monthlyPayment: 1511,
    rating: 4.8,
    reviews: 24,
    image: "/api/placeholder/220/200",
    colors: ["Natural Titanium", "Black Titanium", "White Titanium", "Desert Titanium"],
    isNew: false,
    isSale: true,
    isUsed: false
  },
  {
    id: 2,
    name: "Навушники Apple AirPods Pro 2 (USB-C)",
    code: "789012",
    price: 8999,
    oldPrice: null,
    discount: 0,
    monthlyPayment: 264,
    rating: 4.9,
    reviews: 156,
    image: "/api/placeholder/220/200",
    colors: ["White"],
    isNew: true,
    isSale: false,
    isUsed: false
  },
  {
    id: 3,
    name: "Смарт-годинник Apple Watch Ultra 2 49mm Titanium",
    code: "345678",
    price: 29499,
    oldPrice: 32299,
    discount: 2800,
    monthlyPayment: 865,
    rating: 4.7,
    reviews: 89,
    image: "/api/placeholder/220/200",
    colors: ["Titanium"],
    isNew: false,
    isSale: false,
    isUsed: true
  },
  {
    id: 4,
    name: "Ноутбук MacBook Air 13 M3 256GB Space Gray",
    code: "901234",
    price: 42999,
    oldPrice: null,
    discount: 0,
    monthlyPayment: 1261,
    rating: 4.6,
    reviews: 47,
    image: "/api/placeholder/220/200",
    colors: ["Space Gray", "Silver", "Starlight", "Midnight"],
    isNew: false,
    isSale: false,
    isUsed: false
  },
  {
    id: 5,
    name: "Смартфон Samsung Galaxy S25 Ultra 256GB Black",
    code: "567890",
    price: 48999,
    oldPrice: null,
    discount: 0,
    monthlyPayment: 1437,
    rating: 4.5,
    reviews: 32,
    image: "/api/placeholder/220/200",
    colors: ["Black", "Silver", "Green", "Blue"],
    isNew: true,
    isSale: false,
    isUsed: false
  },
  {
    id: 6,
    name: "Планшет iPad Pro 11 M4 256GB Space Black",
    code: "234567",
    price: 35999,
    oldPrice: 39999,
    discount: 4000,
    monthlyPayment: 1056,
    rating: 4.8,
    reviews: 67,
    image: "/api/placeholder/220/200",
    colors: ["Space Black", "Silver"],
    isNew: false,
    isSale: true,
    isUsed: false
  }
];

export const newsItems = [
  {
    id: 1,
    title: "Передзамовлення на Google Pixel 10",
    image: "/api/placeholder/300/200",
    link: "/news/google-pixel-10"
  },
  {
    id: 2, 
    title: "Нові Samsung Galaxy Tab S11",
    image: "/api/placeholder/300/200",
    link: "/news/samsung-tab-s11"
  }
];

export const brandLogos = [
  { name: "Apple", logo: "/api/placeholder/100/50" },
  { name: "Samsung", logo: "/api/placeholder/100/50" },
  { name: "Xiaomi", logo: "/api/placeholder/100/50" },
  { name: "Google", logo: "/api/placeholder/100/50" },
  { name: "OnePlus", logo: "/api/placeholder/100/50" },
  { name: "Sony", logo: "/api/placeholder/100/50" }
];