const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

// ✅ SINGLE PRODUCTS ARRAY (ALL 20 COMBINED)
const products = [
  {
    title: "MacBook Pro M5",
    category: "Laptop",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRwn7e6D-wjGk-jshJu3pgKWWIOGuCjdyYa1glZmnzI0bK8UXrvJQf7QfvT3JyzLa2zU_ficu4CwIqkP4YabSWnu2zXyfuG3LuyLn1YUewxw2LvSa-Oh4U_6to",
    tags: ["Apple", "Laptop"],
    description: "Powerful laptop for developers",
  },
  {
    title: "Dell XPS 15",
    category: "Laptop",
    image: "https://picsum.photos/400/300?random=2",
    tags: ["Dell", "Laptop"],
    description: "Premium Windows laptop",
  },
  {
    title: "HP Spectre x360",
    category: "Laptop",
    image: "https://picsum.photos/400/300?random=3",
    tags: ["HP", "Laptop"],
    description: "Convertible business laptop",
  },
  {
    title: "Samsung Galaxy S30",
    category: "Mobile",
    image: "https://picsum.photos/400/300?random=4",
    tags: ["Samsung", "Android"],
    description: "Flagship Android smartphone",
  },
  {
    title: "iPhone 18 Pro",
    category: "Mobile",
    image: "https://picsum.photos/400/300?random=5",
    tags: ["Apple", "iPhone"],
    description: "Latest Apple smartphone",
  },
  {
    title: "OnePlus 15",
    category: "Mobile",
    image: "https://picsum.photos/400/300?random=6",
    tags: ["OnePlus", "Android"],
    description: "Fast and smooth flagship phone",
  },
  {
    title: "Sony WH-1000XM8",
    category: "Headphones",
    image: "https://picsum.photos/400/300?random=7",
    tags: ["Sony", "Audio"],
    description: "Noise cancelling headphones",
  },
  {
    title: "AirPods Pro 3",
    category: "Headphones",
    image: "https://picsum.photos/400/300?random=8",
    tags: ["Apple", "Audio"],
    description: "Wireless premium earbuds",
  },
  {
    title: "Apple Watch Ultra 3",
    category: "Smartwatch",
    image: "https://picsum.photos/400/300?random=9",
    tags: ["Apple", "Watch"],
    description: "Advanced fitness smartwatch",
  },
  {
    title: "Samsung Galaxy Watch 9",
    category: "Smartwatch",
    image: "https://picsum.photos/400/300?random=10",
    tags: ["Samsung", "Watch"],
    description: "Android smartwatch",
  },
  {
    title: "Canon EOS R8",
    category: "Camera",
    image: "https://picsum.photos/400/300?random=11",
    tags: ["Camera", "Photography"],
    description: "Professional mirrorless camera",
  },
  {
    title: "Nikon Z7",
    category: "Camera",
    image: "https://picsum.photos/400/300?random=12",
    tags: ["Camera", "Photography"],
    description: "High resolution mirrorless camera",
  },
  {
    title: "PlayStation 6",
    category: "Gaming",
    image: "https://picsum.photos/400/300?random=13",
    tags: ["Gaming", "Console"],
    description: "Next generation gaming console",
  },
  {
    title: "Xbox Series Z",
    category: "Gaming",
    image: "https://picsum.photos/400/300?random=14",
    tags: ["Gaming", "Xbox"],
    description: "Powerful gaming console",
  },
  {
    title: "Nintendo Switch 3",
    category: "Gaming",
    image: "https://picsum.photos/400/300?random=15",
    tags: ["Gaming", "Nintendo"],
    description: "Portable gaming console",
  },
  {
    title: "iPad Pro",
    category: "Tablet",
    image: "https://picsum.photos/400/300?random=16",
    tags: ["Apple", "Tablet"],
    description: "Professional creative tablet",
  },
  {
    title: "Samsung Galaxy Tab S12",
    category: "Tablet",
    image: "https://picsum.photos/400/300?random=17",
    tags: ["Samsung", "Tablet"],
    description: "Premium Android tablet",
  },
  {
    title: "Logitech MX Master 4",
    category: "Accessories",
    image: "https://picsum.photos/400/300?random=18",
    tags: ["Mouse", "Accessories"],
    description: "Professional wireless mouse",
  },
  {
    title: "Mechanical RGB Keyboard",
    category: "Accessories",
    image: "https://picsum.photos/400/300?random=19",
    tags: ["Keyboard", "Gaming"],
    description: "RGB mechanical keyboard",
  },
  {
    title: "4K UltraWide Monitor",
    category: "Monitor",
    image: "https://picsum.photos/400/300?random=20",
    tags: ["Monitor", "Display"],
    description: "Ultra wide productivity monitor",
  },
];

async function seedProducts() {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("✅ 20 Products Added Successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedProducts();