// Product data generator - creates 150+ realistic electronics products

const IMG = {
  laptops: [
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
    "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400",
    "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400",
  ],
  smartphones: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
    "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",
    "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400",
    "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400",
    "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400",
    "https://images.unsplash.com/photo-1580910051074-3eb694886f50?w=400",
  ],
  headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400",
    "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400",
    "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400",
    "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400",
  ],
  tablets: [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400",
    "https://images.unsplash.com/photo-1561154464-82e9aeb73b87?w=400",
    "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=400",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9dd847?w=400",
  ],
  watches: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400",
    "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400",
  ],
  accessories: [
    "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
    "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
    "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400",
    "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400",
    "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
    "https://images.unsplash.com/photo-1618478594486-c65b899c4936?w=400",
  ],
};

const NAMES = ["Alex","Jordan","Sam","Riley","Morgan","Casey","Taylor","Drew","Jamie","Avery","Quinn","Reese","Dakota","Skyler","Charlie"];
const COMMENTS_GOOD = ["Excellent quality!","Highly recommended!","Great value for money!","Very satisfied!","Amazing product!","Works perfectly!","Love it!","Best purchase ever!","Outstanding quality!","Superb performance!"];
const COMMENTS_MID = ["Decent product","Good but could be better","Okay for the price","Average quality","Not bad overall"];
const COMMENTS_BAD = ["Not as described","Could be better","Disappointing","Average at best"];
const WARRANTIES = ["1 year warranty","2 year warranty","6 months warranty","Lifetime warranty","1 month warranty","3 months warranty"];
const SHIPPING = ["Ships in 1-2 days","Ships overnight","Ships in 3-5 days","Ships in 1 week","Free 2-day shipping"];
const RETURNS = ["30 days return policy","60 days return policy","7 days return policy","14 days return policy","No return policy"];

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randF(min, max, dec = 2) { return parseFloat((Math.random() * (max - min) + min).toFixed(dec)); }
function pick(arr) { return arr[rand(0, arr.length - 1)]; }

function makeReviews(count = 3) {
  return Array.from({ length: count }, () => {
    const r = rand(1, 5);
    return {
      rating: r,
      comment: r >= 4 ? pick(COMMENTS_GOOD) : r >= 3 ? pick(COMMENTS_MID) : pick(COMMENTS_BAD),
      date: new Date(2024, rand(0, 11), rand(1, 28)).toISOString(),
      reviewerName: pick(NAMES) + " " + pick(NAMES),
      reviewerEmail: pick(NAMES).toLowerCase() + "@email.com",
    };
  });
}

function makeProduct(id, title, brand, category, price, imgPool) {
  const img = imgPool[id % imgPool.length];
  const img2 = imgPool[(id + 1) % imgPool.length];
  const discount = randF(2, 25);
  const rating = randF(3.2, 4.9);
  return {
    id,
    title,
    description: `The ${title} by ${brand} delivers exceptional performance and premium build quality. Featuring cutting-edge technology and sleek design, this product is perfect for tech enthusiasts and professionals alike. Experience innovation at its finest with advanced features and reliable durability.`,
    category,
    price,
    discountPercentage: discount,
    rating,
    stock: rand(5, 150),
    tags: [category, brand.toLowerCase()],
    brand,
    sku: `${category.substring(0, 3).toUpperCase()}-${id}`,
    weight: rand(1, 10),
    dimensions: { width: randF(5, 40), height: randF(5, 30), depth: randF(1, 15) },
    warrantyInformation: pick(WARRANTIES),
    shippingInformation: pick(SHIPPING),
    availabilityStatus: "In Stock",
    reviews: makeReviews(rand(2, 5)),
    returnPolicy: pick(RETURNS),
    minimumOrderQuantity: 1,
    images: [img, img2],
    thumbnail: img,
  };
}

export function generateExtendedProducts() {
  const products = [];
  let id = 2000;

  // LAPTOPS (45 products)
  const laptops = [
    ["MacBook Air M3 13-inch", "Apple", 1099], ["MacBook Air M3 15-inch", "Apple", 1299],
    ["MacBook Pro 14 M3", "Apple", 1599], ["MacBook Pro 14 M3 Pro", "Apple", 1999],
    ["MacBook Pro 16 M3 Max", "Apple", 2499], ["MacBook Pro 16 M3 Pro", "Apple", 2199],
    ["Dell XPS 13 Plus", "Dell", 1199], ["Dell XPS 15 OLED", "Dell", 1499],
    ["Dell XPS 17", "Dell", 1799], ["Dell Inspiron 15", "Dell", 649],
    ["Dell Inspiron 16 Plus", "Dell", 899], ["Dell Latitude 5540", "Dell", 1299],
    ["Dell G16 Gaming", "Dell", 1349], ["HP Spectre x360 14", "HP", 1399],
    ["HP Envy 16", "HP", 1199], ["HP Pavilion 15", "HP", 699],
    ["HP EliteBook 840 G10", "HP", 1549], ["HP Omen 16 Gaming", "HP", 1499],
    ["HP Victus 15", "HP", 799], ["Lenovo ThinkPad X1 Carbon Gen 11", "Lenovo", 1449],
    ["Lenovo ThinkPad T14 Gen 4", "Lenovo", 1199], ["Lenovo IdeaPad Slim 5", "Lenovo", 649],
    ["Lenovo Yoga 9i 14", "Lenovo", 1399], ["Lenovo Legion 5 Pro", "Lenovo", 1599],
    ["Lenovo Legion 5i", "Lenovo", 1099], ["ASUS ZenBook 14 OLED", "ASUS", 999],
    ["ASUS ROG Zephyrus G14", "ASUS", 1599], ["ASUS ROG Strix G16", "ASUS", 1449],
    ["ASUS VivoBook 15", "ASUS", 549], ["ASUS ProArt StudioBook 16", "ASUS", 2299],
    ["ASUS TUF Gaming A15", "ASUS", 899], ["Acer Swift Go 14", "Acer", 849],
    ["Acer Predator Helios 16", "Acer", 1699], ["Acer Aspire 5", "Acer", 549],
    ["Acer Nitro 5", "Acer", 899], ["Acer Chromebook Spin 714", "Acer", 729],
    ["MSI Stealth 16 Studio", "MSI", 1999], ["MSI Creator Z17", "MSI", 2499],
    ["MSI Katana 15", "MSI", 1099], ["Razer Blade 14", "Razer", 2199],
    ["Razer Blade 16", "Razer", 2799], ["Samsung Galaxy Book 3 Pro", "Samsung", 1249],
    ["Samsung Galaxy Book 3 Ultra", "Samsung", 2199], ["Microsoft Surface Laptop 5", "Microsoft", 999],
    ["Microsoft Surface Laptop Studio 2", "Microsoft", 1599],
  ];
  laptops.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "laptops", p, IMG.laptops)));

  // SMARTPHONES (35 products)
  const phones = [
    ["iPhone 15 Pro Max 256GB", "Apple", 1199], ["iPhone 15 Pro 128GB", "Apple", 999],
    ["iPhone 15 256GB", "Apple", 899], ["iPhone 15 Plus 128GB", "Apple", 799],
    ["iPhone 14 128GB", "Apple", 699], ["iPhone SE 3rd Gen", "Apple", 429],
    ["Galaxy S24 Ultra 256GB", "Samsung", 1299], ["Galaxy S24+ 256GB", "Samsung", 999],
    ["Galaxy S24 128GB", "Samsung", 799], ["Galaxy S23 FE", "Samsung", 599],
    ["Galaxy A54 5G", "Samsung", 449], ["Galaxy A34 5G", "Samsung", 349],
    ["Galaxy A14", "Samsung", 199], ["Galaxy Z Fold 5", "Samsung", 1799],
    ["Galaxy Z Flip 5", "Samsung", 999], ["Pixel 8 Pro 128GB", "Google", 999],
    ["Pixel 8 128GB", "Google", 699], ["Pixel 7a", "Google", 499],
    ["Pixel 8a", "Google", 549], ["OnePlus 12 256GB", "OnePlus", 799],
    ["OnePlus 12R", "OnePlus", 499], ["OnePlus Nord CE 3", "OnePlus", 299],
    ["Xiaomi 14 Ultra", "Xiaomi", 899], ["Xiaomi 14 Pro", "Xiaomi", 699],
    ["Redmi Note 13 Pro+", "Xiaomi", 349], ["Redmi Note 13", "Xiaomi", 199],
    ["POCO F6 Pro", "Xiaomi", 449], ["Sony Xperia 1 V", "Sony", 1399],
    ["Sony Xperia 5 V", "Sony", 999], ["Nothing Phone 2", "Nothing", 599],
    ["Nothing Phone 2a", "Nothing", 349], ["Motorola Edge 40 Pro", "Motorola", 799],
    ["Motorola Razr 40 Ultra", "Motorola", 1099], ["Oppo Find X6 Pro", "Oppo", 899],
    ["Vivo X100 Pro", "Vivo", 799],
  ];
  phones.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "smartphones", p, IMG.smartphones)));

  // HEADPHONES (25 products)
  const headphones = [
    ["WH-1000XM5 Wireless", "Sony", 349], ["WH-1000XM4", "Sony", 279],
    ["WF-1000XM5 Earbuds", "Sony", 299], ["MDR-7506 Studio", "Sony", 99],
    ["LinkBuds S", "Sony", 179], ["QuietComfort Ultra", "Bose", 429],
    ["QuietComfort 45", "Bose", 329], ["NC Headphones 700", "Bose", 379],
    ["Sport Earbuds", "Bose", 179], ["AirPods Pro 2nd Gen", "Apple", 249],
    ["AirPods Max", "Apple", 549], ["AirPods 3rd Gen", "Apple", 169],
    ["Galaxy Buds2 Pro", "Samsung", 229], ["Galaxy Buds FE", "Samsung", 99],
    ["Tune 770NC", "JBL", 99], ["Live Pro 2 TWS", "JBL", 149],
    ["Tour One M2", "JBL", 299], ["Momentum 4 Wireless", "Sennheiser", 349],
    ["HD 660S2", "Sennheiser", 499], ["IE 300", "Sennheiser", 279],
    ["Studio Pro", "Beats", 349], ["Fit Pro", "Beats", 199],
    ["Solo 4", "Beats", 199], ["Elite 10 Gen 2", "Jabra", 279],
    ["Arctis Nova Pro Wireless", "SteelSeries", 349],
  ];
  headphones.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "headphones", p, IMG.headphones)));

  // TABLETS (18 products)
  const tablets = [
    ["iPad Pro 12.9 M2", "Apple", 1099], ["iPad Pro 11 M2", "Apple", 799],
    ["iPad Air M2", "Apple", 599], ["iPad 10th Gen", "Apple", 449],
    ["iPad Mini 6th Gen", "Apple", 499], ["Galaxy Tab S9 Ultra", "Samsung", 1199],
    ["Galaxy Tab S9+", "Samsung", 999], ["Galaxy Tab S9", "Samsung", 799],
    ["Galaxy Tab S9 FE", "Samsung", 449], ["Galaxy Tab A9+", "Samsung", 269],
    ["Surface Pro 9", "Microsoft", 999], ["Surface Go 3", "Microsoft", 399],
    ["Pixel Tablet", "Google", 499], ["Tab P12 Pro", "Lenovo", 699],
    ["Tab M10 Plus Gen 3", "Lenovo", 229], ["MatePad Pro 13.2", "Huawei", 799],
    ["Redmi Pad Pro", "Xiaomi", 299], ["Fire HD 10 Plus", "Amazon", 179],
  ];
  tablets.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "tablets", p, IMG.tablets)));

  // WATCHES (20 products)
  const watches = [
    ["Apple Watch Series 9 45mm", "Apple", 429], ["Apple Watch Ultra 2", "Apple", 799],
    ["Apple Watch SE 2nd Gen", "Apple", 249], ["Galaxy Watch 6 Classic", "Samsung", 399],
    ["Galaxy Watch 6 44mm", "Samsung", 329], ["Galaxy Watch FE", "Samsung", 199],
    ["Pixel Watch 2", "Google", 349], ["Pixel Watch", "Google", 249],
    ["Venu 3", "Garmin", 449], ["Forerunner 265", "Garmin", 399],
    ["Fenix 7 Pro", "Garmin", 799], ["Instinct 2X Solar", "Garmin", 399],
    ["Charge 6", "Fitbit", 159], ["Versa 4", "Fitbit", 229],
    ["Sense 2", "Fitbit", 299], ["GTR 4", "Amazfit", 199],
    ["T-Rex Ultra", "Amazfit", 399], ["GT 4 46mm", "Huawei", 249],
    ["Band 9", "Huawei", 59], ["Galaxy Fit 3", "Samsung", 59],
  ];
  watches.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "watches", p, IMG.watches)));

  // ACCESSORIES (20 products)
  const accessories = [
    ["65W GaN USB-C Charger", "Anker", 45], ["PowerCore 26800mAh", "Anker", 65],
    ["USB-C to Lightning Cable 2m", "Anker", 19], ["Nano Power Bank 10000", "Anker", 35],
    ["MagSafe Charger", "Apple", 39], ["Apple Pencil 2nd Gen", "Apple", 129],
    ["Magic Keyboard for iPad", "Apple", 299], ["20W USB-C Power Adapter", "Apple", 19],
    ["Galaxy Buds Case Cover", "Samsung", 15], ["45W Super Fast Charger", "Samsung", 49],
    ["S Pen Pro", "Samsung", 99], ["Wireless Charging Pad Trio", "Samsung", 89],
    ["iPhone 15 Pro Clear Case", "Spigen", 29], ["Laptop Stand Aluminum", "Twelve South", 69],
    ["USB-C Hub 7-in-1", "Anker", 39], ["Screen Protector Pack 3x", "Belkin", 24],
    ["AirTag 4 Pack", "Apple", 99], ["Portable SSD 1TB", "Samsung", 109],
    ["Webcam C920s Pro HD", "Logitech", 69], ["MX Master 3S Mouse", "Logitech", 99],
  ];
  accessories.forEach(([t, b, p]) => products.push(makeProduct(id++, t, b, "accessories", p, IMG.accessories)));

  return products;
}

// Category definitions for UI
export const CATEGORIES = [
  { slug: "smartphones", name: "Smartphones", icon: "📱", desc: "Latest flagship & budget phones" },
  { slug: "laptops", name: "Laptops", icon: "💻", desc: "Powerful laptops for work & gaming" },
  { slug: "headphones", name: "Headphones", icon: "🎧", desc: "Premium audio experience" },
  { slug: "tablets", name: "Tablets", icon: "📋", desc: "Tablets for creativity & entertainment" },
  { slug: "watches", name: "Watches", icon: "⌚", desc: "Smart watches & fitness trackers" },
  { slug: "accessories", name: "Accessories", icon: "🔌", desc: "Essential tech accessories" },
];
