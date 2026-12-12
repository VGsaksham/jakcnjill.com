export interface Toy {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  age: string;
  image: string;
  images: string[]; // Array of image variants
  features: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
  showPrice: boolean;
  keywords?: string[];
}

export const toys: Toy[] = [
  {
    id: 1,
    name: "8688 4*4 Jeep",
    description: "Premium 4x4 electric jeep with 6 powerful motors, built-in music system, LED headlights, and remote control. Perfect for outdoor adventures with 100kg weight capacity.",
    price: 25999,
    category: "cars/rideables",
    age: "2-14 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["WEIGHT CAPACITY: 100 Kgs", "SELF DRIVING: Yes", "REMOTE CONTROL: Yes", "6 Motors", "Built-in Music System", "LED Headlights", "4x4 Drive"],
    inStock: true,
    rating: 4.8,
    reviews: 156,
    showPrice: false
  },
  {
    id: 2,
    name: "KP- 906",
    description: "High-performance electric jeep with advanced motor system, music player, and smooth handling. Features LED lighting and long battery life for extended playtime.",
    price: 18999,
    category: "cars/rideables",
    age: "6+ years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["LED headlights", "Rechargeable battery", "Range up to 50 meters", "Music System", "Remote Control", "Safety Seat Belt"],
    inStock: true,
    rating: 4.6,
    reviews: 89,
    showPrice: false
  },
  {
    id: 3,
    name: "Mercedes Jeep",
    description: "Luxury Mercedes-style electric jeep with premium design, music system, and smooth ride. Features authentic Mercedes styling with modern electric technology.",
    price: 22499,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Mercedes Design", "Music System", "LED Lights", "Remote Control", "Safety Features", "Premium Build Quality"],
    inStock: true,
    rating: 4.7,
    reviews: 203,
    showPrice: false
  },
  {
    id: 4,
    name: "1166 Model Jeep Medium",
    description: "Medium-sized electric jeep perfect for younger drivers. Features easy controls, music system, and durable construction for safe outdoor adventures.",
    price: 17999,
    category: "cars/rideables",
    age: "3-14 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Medium Size", "Easy Controls", "Music System", "LED Lights", "Safety Features", "Durable Construction"],
    inStock: true,
    rating: 4.9,
    reviews: 178,
    showPrice: false
  },
  {
    id: 5,
    name: "2188 Model Jeep",
    description: "Advanced electric jeep with enhanced features including GPS tracking, music system, and superior motor performance for the ultimate riding experience.",
    price: 28999,
    category: "cars/rideables",
    age: "8-14 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["GPS Tracking", "Advanced Motor System", "Music Player", "LED Display", "Safety Alerts", "Long Battery Life"],
    inStock: true,
    rating: 4.5,
    reviews: 92,
    showPrice: false
  },
  {
    id: 6,
    name: "New Pobo Jeep",
    description: "Latest Pobo electric jeep with innovative design, superior motor system, and enhanced safety features. Perfect for adventurous kids.",
    price: 19999,
    category: "cars/rideables",
    age: "5-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Innovative Design", "Superior Motors", "Enhanced Safety", "Music System", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.4,
    reviews: 67,
    showPrice: false
  },
  {
    id: 7,
    name: "Mercedes Logo Jeep",
    description: "Premium Mercedes-branded electric jeep with authentic styling, powerful motors, and advanced features. Experience luxury in kids' electric vehicles.",
    price: 32499,
    category: "cars/rideables",
    age: "4-10 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Mercedes Branding", "Powerful Motors", "Advanced Features", "Music System", "LED Display", "Premium Quality"],
    inStock: true,
    rating: 4.6,
    reviews: 134,
    showPrice: false
  },
  {
    id: 8,
    name: "Pobo Jeep 4*4",
    description: "4x4 Pobo electric jeep with advanced motor system, music player, and authentic jeep styling. Features Ford and Mercedes logo variants.",
    price: 24999,
    category: "cars/rideables",
    age: "8-16 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4x4 Drive System", "Advanced Motors", "Music System", "Multiple Logo Options", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.8,
    reviews: 245,
    showPrice: false
  },
  {
    id: 9,
    name: "Model-Dirt Bike",
    description: "Electric dirt bike for adventurous kids with powerful motor, rugged design, and off-road capabilities. Perfect for outdoor excitement.",
    price: 18999,
    category: "cars/rideables",
    age: "4-8 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Off-road Design", "Powerful Motor", "Rugged Construction", "LED Lights", "Safety Features", "Long Battery Life"],
    inStock: true,
    rating: 4.7,
    reviews: 112,
    showPrice: false
  },
  {
    id: 10,
    name: "Model No-KP-906",
    description: "Compact electric vehicle with efficient motor system and modern design. Perfect for younger drivers with easy controls and safety features.",
    price: 15999,
    category: "cars/rideables",
    age: "5+ years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Compact Design", "Efficient Motor", "Easy Controls", "Safety Features", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.3,
    reviews: 88,
    showPrice: false
  },
  {
    id: 11,
    name: "Eord Jeep",
    description: "Ford-style electric jeep with authentic design, powerful motors, and premium features. Experience the Ford legacy in kids' electric vehicles.",
    price: 27499,
    category: "cars/rideables",
    age: "8+ years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Ford Design", "Powerful Motors", "Premium Features", "Music System", "LED Display", "Safety Alerts"],
    inStock: true,
    rating: 4.5,
    reviews: 156,
    showPrice: false
  },
  {
    id: 12,
    name: "Vintage mercedese",
    description: "Classic Mercedes-style electric jeep with vintage design elements and modern electric technology. Perfect blend of classic style and contemporary features.",
    price: 29999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Vintage Design", "Modern Technology", "Music System", "LED Lights", "Remote Control", "Premium Quality"],
    inStock: true,
    rating: 4.4,
    reviews: 298,
    showPrice: false
  },
  {
    id: 13,
    name: "Tractor",
    description: "Electric tractor with removable trolley for farm-style adventures. Features realistic tractor design with working parts and educational value.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Removable Trolley", "Realistic Design", "Educational Value", "LED Lights", "Music System", "Safety Features"],
    inStock: true,
    rating: 4.4,
    reviews: 298,
    showPrice: false
  },
  {
    id: 14,
    name: "Ferrari Style",
    description: "Luxury Ferrari-style electric car with sleek aerodynamic design, powerful motor system, and premium features. Features authentic Ferrari styling with modern electric technology and smooth handling.",
    price: 8999,
    category: "cars/rideables",
    age: "3-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Ferrari Design", "Powerful Motor", "Premium Features", "Music System", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 15,
    name: "Porsche",
    description: "Premium Porsche electric car with iconic design, advanced motor system, and superior performance. Features authentic Porsche styling with cutting-edge electric technology and smooth ride.",
    price: 6499,
    category: "cars/rideables",
    age: "4-10 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Porsche Design", "Advanced Motor", "Superior Performance", "Music System", "LED Display", "Premium Quality"],
    inStock: true,
    rating: 4.7,
    reviews: 189,
    showPrice: false
  },
  {
    id: 16,
    name: "Rolls Royce",
    description: "Luxury Rolls Royce electric car with elegant design, powerful motor system, and premium features. Features authentic Rolls Royce styling with sophisticated electric technology and smooth handling.",
    price: 12499,
    category: "cars/rideables",
    age: "5-14 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Rolls Royce Design", "Powerful Motor", "Premium Features", "Music System", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.8,
    reviews: 156,
    showPrice: false
  },
  {
    id: 17,
    name: "Pagani Hybrid Style",
    description: "Exotic Pagani hybrid-style electric car with unique design, advanced motor system, and cutting-edge features. Features authentic Pagani styling with innovative hybrid technology and exceptional performance.",
    price: 3499,
    category: "cars/rideables",
    age: "6-14 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Pagani Design", "Hybrid Technology", "Advanced Motor", "Music System", "LED Display", "Remote Control"],
    inStock: true,
    rating: 4.5,
    reviews: 98,
    showPrice: false
  },
  {
    id: 18,
    name: "Thar Style Jeep",
    description: "Rugged Thar-style electric jeep with off-road design, powerful motor system, and adventure-ready features. Features authentic Thar styling with robust electric technology and excellent terrain handling.",
    price: 4499,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Thar Design", "Off-road Capability", "Powerful Motor", "Music System", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.6,
    reviews: 112,
    showPrice: false
  },
  {
    id: 19,
    name: "6622 Kids Bike",
    description: "Rechargeable battery operated bike for kids. Features comfortable seating, safe design, and long battery life.",
    price: 3999,
    category: "bikes",
    age: "5-12 years",
    image: "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Rechargeable Battery", "Safe Design", "Comfortable Seat", "Durable Build", "Easy Controls", "Parent Control"],
    inStock: true,
    rating: 4.4,
    reviews: 87,
    showPrice: false
  },
  {
    id: 20,
    name: "RE-17 Kids Bike",
    description: "Battery operated kids bike with vehicle model design. Features realistic styling and safe riding experience for children.",
    price: 8999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "Vehicle Model Design", "Safe Controls", "Sturdy Build", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.7,
    reviews: 345,
    showPrice: false
  },
  {
    id: 21,
    name: "CB005 Mini Bike",
    description: "Indian electric mini bike designed specifically for kids. Features compact size and easy handling for young riders.",
    price: 12999,
    category: "bikes",
    age: "6-14 years",
    image: "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Electric Powered", "Compact Size", "Easy Handling", "Safety Features", "Durable Build", "Long Battery Life"],
    inStock: true,
    rating: 4.8,
    reviews: 267,
    showPrice: false
  },
  {
    id: 22,
    name: "6688 Tricycle",
    description: "3 wheel battery operated ride on bike for kids aged 1 to 2.5 years. Perfect first bike with extra stability and safety features.",
    price: 5999,
    category: "bikes",
    age: "1-2.5 years",
    image: "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["3 Wheels", "Battery Operated", "Extra Stable", "Safe Design", "Parent Handle", "Comfortable Seat"],
    inStock: true,
    rating: 4.5,
    reviews: 178,
    showPrice: false
  },
  {
    id: 23,
    name: "A608 RO Green Bike",
    description: "Battery operated ride on bike in stylish green color. Features modern design and comfortable riding experience.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Modern Design", "Battery Powered", "Comfortable Seat", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 24,
    name: "PR Police Bike",
    description: "Police-themed battery operated bike for kids. Features authentic police styling and fun interactive elements.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Police Theme", "Siren Sounds", "LED Lights", "Safe Design", "Battery Operated", "Comfortable Ride"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 25,
    name: "Vespa Classic",
    description: "Vespa-style battery operated ride on bike with MP3/USB/TF music functionality. Classic scooter design with modern features.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Music System", "USB Support", "Classic Design", "Battery Powered", "LED Lights", "Comfortable Seat"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 26,
    name: "DL16530 Sport Bike",
    description: "Sporty battery operated ride on bike in vibrant red color. Features dynamic design and smooth performance.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Sport Design", "Battery Operated", "Dynamic Look", "Safe Controls", "LED Lights", "Comfortable Ride"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 27,
    name: "PL6644 Lamborg",
    description: "Premium sports bike inspired by Lamborghini design. Features sleek styling and advanced features for young riders.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Sports Design", "Premium Build", "LED Lights", "Music System", "Safe Controls", "Battery Powered"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 28,
    name: "Vespa Gulf",
    description: "12V big size Vespa scooter bike for kids. Features Gulf racing theme and premium build quality.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["12V Power", "Gulf Theme", "Large Size", "Premium Quality", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 29,
    name: "R3 Sport Bike",
    description: "Rechargeable battery operated ride on bike with R3 sports styling. Features dynamic design and excellent performance.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Sports Design", "Rechargeable", "Dynamic Look", "LED Lights", "Safe Controls", "Music System"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 30,
    name: "R15 Electric",
    description: "R15 6666 battery operated kids electric ride on bike. Features racing inspired design and advanced safety features.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Racing Design", "Electric Powered", "Safety Features", "LED Lights", "Music System", "Comfortable Seat"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 31,
    name: "V10 Premium",
    description: "V10 rechargeable battery-powered kids premium ride-on bike. Features high-end build quality and advanced features.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Premium Build", "Rechargeable", "Advanced Features", "LED Lights", "Music System", "Parent Control"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 32,
    name: "HSV6 Electric Scooty",
    description: "Kids electric scooty bike with premium features. Battery-powered ride-on with smooth handling and modern design for young riders.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Electric Powered", "Smooth Handling", "Modern Design", "LED Lights", "Safe Controls", "Parent Remote"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 33,
    name: "Ducati Sport",
    description: "Rechargeable battery operated bike with authentic Ducati styling. Features sporty design and premium build quality for an exciting riding experience.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Ducati Design", "Sports Styling", "Battery Powered", "LED Lights", "Racing Sound", "Safe Controls"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 34,
    name: "V30 Motorbike",
    description: "Battery operated kids motorbike with realistic design. Features advanced ride-on capabilities and premium safety features for young riders.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Realistic Design", "Battery Operated", "Safe Controls", "LED Display", "Music System", "Comfortable Seat"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 35,
    name: "Harley Chopper",
    description: "24V electric scooter bike with Harley-inspired chopper cruiser design. Premium kids' ride-on with authentic styling and powerful performance.",
    price: 7999,
    category: "bikes",
    age: "6-12 years",
    image: "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["24V Power", "Chopper Design", "Cruiser Style", "LED Lights", "Custom Sound", "Premium Build"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 36,
    name: "Adult E-Bike",
    description: "Electric cycle for adults with dual pedal and battery operation. Features high-performance motor and comfortable riding position for daily commute.",
    price: 7999,
    category: "bikes",
    age: "16+ years",
    image: "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Pedal Assist", "Battery Power", "Adult Size", "Comfortable Seat", "High Performance", "Long Range"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 37,
    name: "Monkey Bike",
    description: "Petrol ride-on bike for ages 5+ with impressive 150 kg weight capacity. Features authentic monkey bike design and reliable performance.",
    price: 7999,
    category: "bikes",
    age: "5+ years",
    image: "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["150kg Capacity", "Petrol Powered", "Authentic Design", "Durable Build", "Safe Controls", "High Performance"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 38,
    name: "Adult E-Scooter",
    description: "Battery operated electric scooter designed for adults. Features modern design and efficient performance for urban mobility.",
    price: 7999,
    category: "bikes",
    age: "16+ years",
    image: "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Adult Size", "Battery Powered", "Urban Design", "Foldable", "LED Lights", "Quick Charging"],
    inStock: true,
    rating: 4.6,
    reviews: 234,
    showPrice: false
  },
  {
    id: 39,
    name: "Electric Kids Bike (1)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 40,
    name: "Electric Kids Bike (12)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 41,
    name: "Electric Kids Bike (17)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1735665096798-0249c9c0f194?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 42,
    name: "Electric Kids Bike (20)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1680714794307-f74f962391d9?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 43,
    name: "Electric Kids Bike (25)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1534309396709-4b5a9b59165a?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 44,
    name: "Electric Kids Bike (29)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1624916912082-ba582456d162?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 45,
    name: "Electric Kids Bike (41)",
    description: "Battery operated kids bike. New image upload.",
    price: 7999,
    category: "bikes",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1625863066526-a5c1622277fc?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1590333626353-98887fe31d2c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "LED Lights", "Safe Controls", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 46,
    name: "Electric Jeep (2)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 47,
    name: "Electric Jeep (3)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 48,
    name: "Electric Jeep (4)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 49,
    name: "Electric Jeep (5)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 50,
    name: "Electric Jeep (6)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 51,
    name: "Electric Jeep (7)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 52,
    name: "Electric Jeep (8)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 53,
    name: "Electric Jeep (9)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 54,
    name: "Electric Jeep (10)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 55,
    name: "Electric Jeep (11)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 56,
    name: "Electric Jeep (13)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 57,
    name: "Electric Jeep (14)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 58,
    name: "Electric Jeep (18)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 59,
    name: "Electric Jeep (19)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 60,
    name: "Electric Jeep (21)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 61,
    name: "Electric Jeep (23)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 62,
    name: "Electric Jeep (27)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 63,
    name: "Electric Jeep (28)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 64,
    name: "Electric Jeep (30)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 65,
    name: "Electric Jeep (31)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 66,
    name: "Electric Jeep (32)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 67,
    name: "Electric Jeep (33)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 68,
    name: "Electric Jeep (34)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 69,
    name: "Electric Jeep (35)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 70,
    name: "Electric Jeep (36)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 71,
    name: "Electric Jeep (37)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 72,
    name: "Electric Jeep (38)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 73,
    name: "Electric Jeep (42)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 74,
    name: "Electric Jeep (43)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 75,
    name: "Electric Jeep (44)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 76,
    name: "Electric Jeep (45)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 77,
    name: "Electric Jeep (46)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },

  {
    id: 79,
    name: "Electric Jeep (48)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 80,
    name: "Electric Jeep (49)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 81,
    name: "Electric Jeep (50)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 82,
    name: "Electric Jeep (51)",
    description: "Electric ride-on jeep. New image upload.",
    price: 15999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "LED Lights", "Music System", "Durable Build"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 83,
    name: "3-Stage Baby Tub",
    description: "Comfortable 3-stage baby bath tub designed to grow with your child from newborn to toddler.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["3-stage support", "Non-slip base", "Easy drain"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 84,
    name: "Wind-Up Baby Crib",
    description: "Classic wind-up baby crib with soothing motion to help your little one sleep peacefully.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Gentle rocking", "Sturdy build", "Cozy mattress"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 85,
    name: "Baby Crib",
    description: "Safe and comfortable baby crib with premium finish and breathable sides.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Breathable mesh", "Premium finish", "Easy to clean"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 86,
    name: "Deluxe 4-in-1 Bassinet",
    description: "Multi-functional 4-in-1 bassinet for sleep, play, and travel convenience.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4-in-1 design", "Lightweight", "Travel-friendly"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 87,
    name: "Deluxe Multi-Motion Baby Cradle",
    description: "Soothing multi-motion cradle that mimics natural rocking to calm babies.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Multiple motions", "Quiet motor", "Soft padding"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 88,
    name: "Jellybeanfab Convertible Baby Cradle",
    description: "Convertible baby cradle with gentle rocking and breathable design.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Convertible design", "Breathable mesh", "Easy assembly"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 89,
    name: "Tiny Tots Panda Potty Trainer",
    description: "Cute panda-themed potty trainer to make toilet training easy and fun.",
    price: 0,
    category: "baby",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Comfortable seat", "Anti-slip base", "Easy to clean"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false
  },
  {
    id: 90,
    name: "HilTop Trainer Potty Seat",
    description: "Ergonomic potty training seat designed for comfort and stability.",
    price: 0,
    category: "baby",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Ergonomic design", "Secure fit", "Easy to wash"],
    inStock: true,
    rating: 4.4,
    reviews: 0,
    showPrice: false
  },
  {
    id: 91,
    name: "Toddler Portable Rocker",
    description: "Lightweight portable rocker with soothing vibrations for nap time and playtime.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Portable", "Soothing vibrations", "Washable cover"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 92,
    name: "Rock N Play Rockerz",
    description: "Comfortable rocker with supportive seat and gentle rocking motion.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Gentle rocking", "Supportive seat", "Safety harness"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 93,
    name: "Walk N Ride 3-in-1 Convertible",
    description: "Versatile 3-in-1 walker and ride-on to support your baby's first steps and play.",
    price: 0,
    category: "baby",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["3-in-1 design", "Sturdy wheels", "Interactive panel"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 94,
    name: "Baby Walker",
    description: "Safe and sturdy baby walker to encourage independent movement.",
    price: 0,
    category: "baby",
    age: "1-3 years",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Adjustable height", "Safety stoppers", "Comfort seat"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 95,
    name: "Marshmallow Smart High Chair",
    description: "Smart, easy-to-clean high chair with comfortable cushioning for mealtime.",
    price: 0,
    category: "baby",
    age: "6-36 months",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Easy to clean", "Comfort cushion", "Stable frame"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 96,
    name: "RoyalRise High Chair",
    description: "Premium multi-position high chair with adjustable tray and comfortable seat.",
    price: 0,
    category: "baby",
    age: "6-36 months",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Adjustable tray", "Padded seat", "Easy fold"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false
  },
  {
    id: 97,
    name: "Truffle 4-in-1 High Chair",
    description: "Convertible high chair that grows with your child from infant to toddler.",
    price: 0,
    category: "baby",
    age: "6-36 months",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4-in-1 design", "Comfort padding", "Stable base"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 98,
    name: "Royal Rider Tricycle",
    description: "Stylish tricycle with safety features for fun and secure riding.",
    price: 0,
    category: "baby",
    age: "2-5 years",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Safety belt", "Comfort seat", "Durable wheels"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 99,
    name: "Elite Platinum 6-in-1 Tricycle",
    description: "Premium 6-in-1 tricycle that adapts to your child's growth stages.",
    price: 0,
    category: "baby",
    age: "1-5 years",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["6-in-1 modes", "Parent handle", "All-terrain wheels"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 100,
    name: "LoveBaby Tricycle",
    description: "Comfortable and safe tricycle designed for early riders.",
    price: 0,
    category: "baby",
    age: "2-5 years",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Comfort seat", "Safety harness", "Smooth ride"],
    inStock: true,
    rating: 4.4,
    reviews: 0,
    showPrice: false
  },
  {
    id: 101,
    name: "EVO Tricycle",
    description: "Durable tricycle with ergonomic design for toddlers.",
    price: 0,
    category: "baby",
    age: "2-5 years",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Ergonomic design", "Sturdy frame", "Soft grips"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 102,
    name: "Safari Cruz Baby Ride-On",
    description: "Fun safari-themed ride-on for toddlers to enjoy indoors and outdoors.",
    price: 0,
    category: "baby",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Safari theme", "Wide wheels", "Easy grip"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 103,
    name: "Starlight Ride-On",
    description: "Sparkling ride-on toy with sturdy wheels and comfortable seat for toddlers.",
    price: 0,
    category: "baby",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Sturdy wheels", "Comfort seat", "Bright design"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 104,
    name: "Saffari Rattle Set",
    description: "Engaging safari-themed rattle set to stimulate sensory development.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Soft grip", "Safe materials", "Bright colors"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 105,
    name: "Cute Companion Rattle Set",
    description: "Adorable rattle set designed for early sensory development and play.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Safe materials", "Lightweight", "Bright colors"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 106,
    name: "Baby Paddle Piano",
    description: "Interactive paddle piano to encourage early musical exploration.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Soft keys", "Sensory play", "Portable"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 107,
    name: "Baby Piano Fitness Rack",
    description: "Multi-activity fitness rack with piano to keep babies engaged and active.",
    price: 0,
    category: "baby",
    age: "0-2 years",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Multi-activity", "Detachable toys", "Soft mat"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 108,
    name: "1166 Heavy Duty Jeep",
    description: "Small heavy duty electric ride-on jeep designed for kids with powerful motor and durable construction.",
    price: 18999,
    category: "cars/rideables",
    age: "3-8 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Heavy Duty", "Small Size", "Electric Powered", "Durable Construction", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 109,
    name: "20M 4x4 Big Size Jeep",
    description: "Large 4x4 battery operated jeep with 12V battery system for extended playtime and powerful performance.",
    price: 22999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4x4 Drive", "12V Battery", "Big Size", "Battery Operated", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 110,
    name: "2188 4x4 Big Wheels Jeep",
    description: "Premium 4x4 battery ride-on jeep with big size wheels for superior traction and off-road capability.",
    price: 24999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4x4 Drive", "Big Size Wheels", "Battery Operated", "Premium Build", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false
  },
  {
    id: 111,
    name: "21B Electric Jeep",
    description: "Electric battery operated ride-on jeep with advanced motor system and smooth handling for kids.",
    price: 19999,
    category: "cars/rideables",
    age: "3-10 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Electric Powered", "Battery Operated", "Advanced Motor", "Smooth Handling", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 112,
    name: "6188 Heavy Duty 4x4",
    description: "Heavy duty 4x4 electric ride-on jeep with 12V power system and robust construction for adventurous kids.",
    price: 27999,
    category: "cars/rideables",
    age: "5-14 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4x4 Drive", "Heavy Duty", "12V Power", "Robust Construction", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 113,
    name: "6166 4x4 Jeep",
    description: "Premium 4x4 ride-on jeep with advanced features and authentic jeep styling for young adventurers.",
    price: 23999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["4x4 Drive", "Premium Build", "Authentic Styling", "LED Lights", "Music System", "Remote Control"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 114,
    name: "6700 Four-Wheel Drive",
    description: "Advanced four-wheel drive electric car with superior traction and performance for kids.",
    price: 25999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Four-Wheel Drive", "Electric Powered", "Superior Traction", "Advanced Features", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 115,
    name: "BMW Model Red Jeep",
    description: "Premium BMW model red electric jeep with authentic styling and advanced features for young drivers.",
    price: 29999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["BMW Design", "Electric Powered", "Authentic Styling", "Premium Features", "LED Lights", "Remote Control"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false
  },
  {
    id: 116,
    name: "Construction Tractor",
    description: "Construction-themed electric tractor with front loader for kids aged 2 to 7 years, featuring 12V battery operation.",
    price: 17999,
    category: "cars/rideables",
    age: "2-7 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Construction Theme", "Front Loader", "12V Battery", "Electric Powered", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 117,
    name: "Red Ride-On Car",
    description: "Stylish red battery operated ride-on car with modern design and smooth performance for young drivers.",
    price: 15999,
    category: "cars/rideables",
    age: "3-10 years",
    image: "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Battery Operated", "Modern Design", "Smooth Performance", "LED Lights", "Music System", "Remote Control"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 118,
    name: "Mercedes Jumbo Jeep",
    description: "Jumbo size Mercedes-style kids jeep with premium features and authentic Mercedes branding.",
    price: 32999,
    category: "cars/rideables",
    age: "4-12 years",
    image: "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1638680501837-4e26824291df?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Mercedes Design", "Jumbo Size", "Premium Features", "Authentic Branding", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false
  },
  {
    id: 119,
    name: "MKS-002 Rechargeable",
    description: "Rechargeable battery operated ride-on toy in red color with advanced features and long battery life.",
    price: 19999,
    category: "cars/rideables",
    age: "3-10 years",
    image: "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1758790015863-4f9798bb818f?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Rechargeable Battery", "Long Battery Life", "Advanced Features", "LED Lights", "Music System", "Remote Control"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 120,
    name: "Rubiko Electric Car",
    description: "Premium rechargeable Rubiko electric car with modern design and advanced features for young drivers.",
    price: 21999,
    category: "cars/rideables",
    age: "3-10 years",
    image: "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1773228947482-0a6c64936937?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Rechargeable", "Modern Design", "Advanced Features", "LED Lights", "Music System", "Smooth Ride"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false
  },
  {
    id: 121,
    name: "Remote Control Tractor",
    description: "Remote control electric ride-on tractor for children with construction theme and interactive features.",
    price: 18999,
    category: "cars/rideables",
    age: "2-8 years",
    image: "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760533091892-45a9dd2eb94c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Remote Control", "Electric Powered", "Construction Theme", "Interactive Features", "LED Lights", "Music System"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false
  },
  {
    id: 122,
    name: "YN-908 Toddler Jeep",
    description: "Compact red ride-on jeep designed specifically for children aged 1 to 4 years with safety features.",
    price: 14999,
    category: "cars/rideables",
    age: "1-4 years",
    image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1561584297-91718347e42d?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Compact Size", "Safety Features", "Designed for Toddlers", "LED Lights", "Music System", "Parent Control"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false
  },
  {
    id: 123,
    name: "Roomie Glide Bedside Cradle",
    description: "Bedside sleeper with smooth glide motion for gentle soothing and easy nighttime feeding. Breathable mesh sides and adjustable height for most beds.",
    price: 0,
    category: "baby",
    age: "0-6 months",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Glide motion", "Breathable mesh", "Adjustable height", "Bedside attachment"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false,
    keywords: ["cradle", "bedside sleeper", "bassinet", "newborn bed", "rooming-in", "soothing", "mesh sides"]
  },
  {
    id: 124,
    name: "i-Spin Grow 360 Convertible Car Seat",
    description: "360° rotating convertible car seat that grows from rear-facing infant to forward-facing toddler with advanced side impact protection.",
    price: 0,
    category: "baby",
    age: "0-7 years",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["360° spin", "Side impact protection", "ISOFIX/LATCH", "Newborn insert"],
    inStock: true,
    rating: 4.8,
    reviews: 0,
    showPrice: false,
    keywords: ["car seat", "convertible car seat", "360 spin seat", "isofix", "rear facing", "forward facing", "toddler car seat"]
  },
  {
    id: 125,
    name: "i-Level Recline Infant Car Seat",
    description: "Lie-flat infant carrier with deep recline for healthier spine and airway alignment, travel system compatible.",
    price: 0,
    category: "baby",
    age: "0-15 months",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Lie-flat recline", "Side impact protection", "Travel system ready", "Newborn insert"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false,
    keywords: ["infant car seat", "lie-flat", "newborn carrier", "i-size", "stroller compatible"]
  },
  {
    id: 126,
    name: "i-Snug 2 Infant Car Seat",
    description: "Lightweight i-Size infant carrier with enhanced side impact protection and newborn support for safe first rides.",
    price: 0,
    category: "baby",
    age: "0-12 months",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["i-Size certified", "Lightweight", "Side impact protection", "Newborn insert"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false,
    keywords: ["infant car seat", "i-size", "lightweight", "newborn car seat"]
  },
  {
    id: 127,
    name: "Gemm Infant Car Seat",
    description: "Comfortable, secure infant car seat with side impact protection and easy base installation for everyday travel.",
    price: 0,
    category: "baby",
    age: "0-12 months",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Side impact protection", "Base compatible", "Newborn support", "Sun canopy"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false,
    keywords: ["infant car seat", "newborn carrier", "travel system", "joie gemm"]
  },
  {
    id: 128,
    name: "Mimzy Spin 3in1 Highchair",
    description: "Multi-stage highchair with 360° spin for easy feeding, adjustable height and recline for growing babies and toddlers.",
    price: 0,
    category: "baby",
    age: "6 months+",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["360° rotate", "Adjustable height", "Recline seat", "Dishwasher-safe tray"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false,
    keywords: ["highchair", "feeding chair", "360 high chair", "baby dining", "booster"]
  },
  {
    id: 129,
    name: "Snacker 2in1 Highchair",
    description: "Lightweight foldable highchair that converts to a booster, with wipe-clean surfaces and compact storage.",
    price: 0,
    category: "baby",
    age: "6 months+",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["2-in-1 booster", "Compact fold", "Wipe-clean", "Lightweight"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false,
    keywords: ["high chair", "booster seat", "folding highchair", "feeding"]
  },
  {
    id: 130,
    name: "Steadi R129 Convertible Car Seat",
    description: "R129 i-Size convertible car seat suitable from birth to toddlerhood with side impact protection and multiple recline positions.",
    price: 0,
    category: "baby",
    age: "0-4 years",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["R129 i-Size", "Rear & forward facing", "Recline positions", "Side impact protection"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false,
    keywords: ["car seat", "convertible", "i-size", "r129", "rear facing", "forward facing"]
  },
  {
    id: 131,
    name: "Tilt Group 0+/1 Car Seat",
    description: "Versatile group 0+/1 car seat with rear- and forward-facing modes, cushioned support, and simple belt install.",
    price: 0,
    category: "baby",
    age: "0-4 years",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Group 0+/1", "Rear & forward facing", "Belt install", "Cushioned support"],
    inStock: true,
    rating: 4.4,
    reviews: 0,
    showPrice: false,
    keywords: ["car seat", "group 0+", "group 1", "belt install", "toddler seat"]
  },
  {
    id: 132,
    name: "Roomie Glide Co-Sleeper Bassinet",
    description: "Compact co-sleeper bassinet with smooth glide to comfort newborns, height adjustable to align with parents' bed.",
    price: 0,
    category: "baby",
    age: "0-6 months",
    image: "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Bedside mode", "Glide soothe", "Adjustable height", "Breathable mesh"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false,
    keywords: ["bassinet", "co-sleeper", "cradle", "bedside crib", "newborn"]
  },
  {
    id: 133,
    name: "Dreamer Rocker/Bouncer",
    description: "Lightweight rocker and bouncer combo with soft seat, gentle motion, and soothing features for naps and playtime.",
    price: 0,
    category: "baby",
    age: "0-9 months",
    image: "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Rocker & bouncer", "Soft padding", "Compact fold", "Soothing motion"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false,
    keywords: ["rocker", "bouncer", "soother", "infant seat"]
  },
  {
    id: 134,
    name: "Commuter Change & Snooze Travel Cot",
    description: "All-in-one travel cot with changing unit and napper for convenient travel and stayovers. Quick fold and carry bag included.",
    price: 0,
    category: "baby",
    age: "0-3 years",
    image: "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1496458857386-d2388f1c03e8?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Travel cot", "Changer", "Napper", "Quick fold"],
    inStock: true,
    rating: 4.6,
    reviews: 0,
    showPrice: false,
    keywords: ["travel cot", "playard", "playpen", "changer", "napper"]
  },
  {
    id: 135,
    name: "Pact Lightweight Stroller",
    description: "Compact lightweight stroller with one-hand fold and travel system compatibility for city and travel use.",
    price: 0,
    category: "baby",
    age: "6 months+",
    image: "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1760160639570-e682e4595f86?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Lightweight", "Compact fold", "Travel system ready", "Recline seat"],
    inStock: true,
    rating: 4.5,
    reviews: 0,
    showPrice: false,
    keywords: ["stroller", "pushchair", "buggy", "travel stroller", "compact"]
  },
  {
    id: 136,
    name: "Multiply 6in1 Highchair",
    description: "Versatile 6-in-1 seating system from infant highchair to booster and toddler chair for years of use.",
    price: 0,
    category: "baby",
    age: "6 months+",
    image: "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["6-in-1 seat", "Booster mode", "Toddler chair", "Wipe-clean"],
    inStock: true,
    rating: 4.7,
    reviews: 0,
    showPrice: false,
    keywords: ["highchair", "6 in 1 high chair", "booster", "toddler chair", "feeding"]
  },
  {
    id: 137,
    name: "Wish Bouncer",
    description: "Cozy bouncer with soft fabrics and gentle bouncing motion to comfort newborns during awake time.",
    price: 0,
    category: "baby",
    age: "0-6 months",
    image: "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
    images: [
      "https://images.unsplash.com/photo-1769107294962-df3b0af7e782?auto=format&fit=crop&w=600&q=70",
      "https://images.unsplash.com/photo-1767777230445-3ba39170835c?auto=format&fit=crop&w=600&q=70"
    ],
    features: ["Gentle bounce", "Soft fabrics", "Lightweight", "Compact"],
    inStock: true,
    rating: 4.4,
    reviews: 0,
    showPrice: false,
    keywords: ["bouncer", "infant seat", "soother", "newborn"]
  }
];

export const categories = [
  { id: "cars/rideables", name: "Cars & Rideables", icon: "🚗" },
  { id: "bikes", name: "Bikes & Rideables", icon: "🚲" },
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "baby", name: "Baby Products", icon: "🍼" }
]; 