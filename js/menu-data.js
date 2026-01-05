// Centralized Menu Data - Single source of truth for all menu displays
const MENU_DATA = {
  riceDishes: [
    {
      name: "Nasi Lemak",
      description: "Fragrant coconut rice with sambal, anchovies, peanuts, boiled egg, and cucumber",
      price: 12.0,
      image: "nasi-20lemak.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Goreng Kampung",
      description: "Village-style fried rice with anchovies, egg, and vegetables",
      price: 13.0,
      image: "nasi-20goreng-20kampung.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Ayam",
      description: "Fragrant chicken rice with sliced poached chicken, fried drumstick, and soup",
      price: 11.0,
      image: "nasi-20ayam.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Rendang Daging",
      description: "Fragrant rice served with slow-cooked beef in rich coconut curry with aromatic spices",
      price: 18.0,
      image: "nasi-20rendang-20daging.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Ayam Percik",
      description: "Fragrant rice with grilled chicken in spicy coconut sauce",
      price: 16.0,
      image: "nasi-20ayam-20percik.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Sambal Udang",
      description: "Fragrant rice with prawns cooked in spicy sambal sauce",
      price: 22.0,
      image: "nasi-20sambal-20udang.jpeg",
      category: "rice",
    },
    {
      name: "Nasi Kerabu",
      description: "Blue rice with herbs, kerisik, fish crackers, and solok lada",
      price: 14.0,
      image: "nasi-kerabu.jpg",
      category: "rice",
    },
    {
      name: "Nasi Dagang",
      description: "Aromatic rice cooked in coconut milk served with tuna curry and pickles",
      price: 15.0,
      image: "nasi-dagang.jpg",
      category: "rice",
    },
    {
      name: "Nasi Goreng Pattaya",
      description: "Fried rice wrapped in thin omelette with chicken and vegetables",
      price: 13.5,
      image: "nasi-goreng-pattaya.jpg",
      category: "rice",
    },
    {
      name: "Nasi Tomato",
      description: "Fragrant tomato rice with spices, served with ayam masak merah",
      price: 14.5,
      image: "nasi-tomato.jpg",
      category: "rice",
    },
    {
      name: "Nasi Briyani Gam",
      description: "Aromatic basmati rice layered with spiced chicken, cooked in sealed pot",
      price: 16.0,
      image: "nasi-briyani.jpg",
      category: "rice",
    },
    {
      name: "Nasi Hujan Panas",
      description: "Spicy fried rice with dried anchovies, prawns, and petai",
      price: 14.0,
      image: "nasi-hujan-panas.jpg",
      category: "rice",
    },
    {
      name: "Nasi Goreng USA",
      description: "Fried rice with prawns, squid, anchovies (Udang, Sotong, Ikan Bilis)",
      price: 15.5,
      image: "nasi-goreng-usa.jpg",
      category: "rice",
    },
    {
      name: "Nasi Minyak",
      description: "Ghee rice with aromatic spices, served with dalca and achar",
      price: 13.0,
      image: "nasi-lemak-royale.jpg",
      category: "rice",
    },
    {
      name: "Nasi Goreng Cili Padi",
      description: "Extra spicy fried rice with bird's eye chili, prawns, and vegetables",
      price: 13.5,
      image: "nasi-goreng-cina.jpg",
      category: "rice",
    },
    {
      name: "Nasi Ulam",
      description: "Rice mixed with fresh herbs, vegetables, and sambal belacan",
      price: 12.5,
      image: "nasi-paprik.jpg",
      category: "rice",
    },
    {
      name: "Nasi Masak Merah",
      description: "Fragrant rice with chicken cooked in rich tomato gravy with aromatic spices",
      price: 17.0,
      image: "ayam-masak-merah-rice.jpg",
      category: "rice",
    },
    {
      name: "Nasi Ikan Bakar",
      description: "Fragrant rice with grilled fish marinated with turmeric and sambal",
      price: 19.0,
      image: "ikan-bakar-rice.jpg",
      category: "rice",
    },
    {
      name: "Nasi Gulai Kambing",
      description: "Fragrant rice with tender mutton curry and potatoes in aromatic spiced gravy",
      price: 20.0,
      image: "rendang-daging-rice.jpg",
      category: "rice",
    },
    {
      name: "Nasi Asam Pedas",
      description: "Fragrant rice with fish cooked in spicy and sour tamarind gravy with vegetables",
      price: 18.5,
      image: "sambal-sotong-rice.jpg",
      category: "rice",
    },
  ],

  noodles: [
    {
      name: "Laksa",
      description: "Spicy coconut noodle soup with fresh herbs and seafood",
      price: 15.0,
      image: "laksa.jpeg",
      category: "noodles",
    },
    {
      name: "Mee Goreng Mamak",
      description: "Spicy fried noodles with vegetables and protein",
      price: 12.0,
      image: "mee-20goreng.jpeg",
      category: "noodles",
    },
    {
      name: "Char Kuey Teow",
      description: "Stir-fried flat noodles with prawns, eggs, and bean sprouts",
      price: 14.0,
      image: "char-20kuey-20teow.jpeg",
      category: "noodles",
    },
    {
      name: "Mee Rebus",
      description: "Yellow noodles in thick spicy potato gravy with egg and lime",
      price: 13.0,
      image: "mee-rebus.jpg",
      category: "noodles",
    },
    {
      name: "Mee Bandung",
      description: "Yellow noodles in spicy tomato gravy with prawns and squid",
      price: 14.5,
      image: "mee-bandung.jpg",
      category: "noodles",
    },
    {
      name: "Curry Mee",
      description: "Noodles in rich coconut curry soup with chicken and tofu puffs",
      price: 13.5,
      image: "curry-mee.jpg",
      category: "noodles",
    },
    {
      name: "Mee Hailam",
      description: "Hainanese-style noodles in rich prawn broth with seafood",
      price: 15.5,
      image: "mee-hailam.jpg",
      category: "noodles",
    },
    {
      name: "Kuey Teow Goreng Basah",
      description: "Wet-style fried flat noodles in sweet soy sauce with chicken",
      price: 13.0,
      image: "kuey-teow-goreng-basah.jpg",
      category: "noodles",
    },
    {
      name: "Mee Jawa",
      description: "Yellow noodles in sweet potato gravy with bean sprouts and tofu",
      price: 12.5,
      image: "mee-jawa.jpg",
      category: "noodles",
    },
    {
      name: "Laksa Johor",
      description: "Spaghetti in fish curry gravy with cucumber and onions",
      price: 14.0,
      image: "laksa-johor.jpg",
      category: "noodles",
    },
    {
      name: "Hokkien Mee",
      description: "Thick noodles braised in dark soy with pork, squid, and prawns",
      price: 15.0,
      image: "hokkien-mee.jpg",
      category: "noodles",
    },
    {
      name: "Mee Kari",
      description: "Noodles in coconut curry broth with chicken and vegetables",
      price: 13.5,
      image: "mee-kari.jpg",
      category: "noodles",
    },
    {
      name: "Maggi Goreng",
      description: "Stir-fried instant noodles with egg, vegetables, and sambal",
      price: 11.0,
      image: "maggi-goreng.jpg",
      category: "noodles",
    },
  ],

  beverages: [
    {
      name: "Teh Tarik",
      description: "Pulled milk tea, creamy and sweet",
      price: 3.5,
      image: "teh-20tarik.jpeg",
      category: "beverage",
    },
    {
      name: "Kopi O",
      description: "Traditional black coffee served hot",
      price: 3.0,
      image: "kopi-o.jpg",
      category: "beverage",
    },
    {
      name: "Air Bandung",
      description: "Refreshing rose-flavoured milk drink served cold",
      price: 4.0,
      image: "air-bandung.jpg",
      category: "beverage",
    },
    {
      name: "Teh O Ais Limau",
      description: "Iced lemon tea, refreshing and tangy",
      price: 4.0,
      image: "teh-o-limau.jpg",
      category: "beverage",
    },
    {
      name: "Ais Milo",
      description: "Iced Milo with extra Milo powder on top",
      price: 5.0,
      image: "ais-milo.jpg",
      category: "beverage",
    },
    {
      name: "Air Kelapa",
      description: "Fresh young coconut water served chilled",
      price: 5.5,
      image: "air-kelapa.jpg",
      category: "beverage",
    },
    {
      name: "Teh Halia",
      description: "Hot ginger tea with milk, warming and soothing",
      price: 3.5,
      image: "teh-halia.jpg",
      category: "beverage",
    },
    {
      name: "Kopi Peng",
      description: "Iced coffee with condensed milk, sweet and strong",
      price: 4.0,
      image: "kopi-peng.jpg",
      category: "beverage",
    },
    {
      name: "Limau Ais",
      description: "Fresh lime juice with ice and sugar, refreshing citrus drink",
      price: 4.5,
      image: "limau-ais.jpg",
      category: "beverage",
    },
    {
      name: "Air Mata Kucing",
      description: "Longan drink with dried longan and rock sugar, served cold",
      price: 5.0,
      image: "air-mata-kucing.jpg",
      category: "beverage",
    },
    {
      name: "Barli",
      description: "Barley water with rock sugar, healthy and refreshing",
      price: 4.0,
      image: "barli.jpg",
      category: "beverage",
    },
    {
      name: "Nescafe Tarik",
      description: "Pulled instant coffee with condensed milk, frothy and sweet",
      price: 4.5,
      image: "nescafe-tarik.jpg",
      category: "beverage",
    },
  ],
}

// Helper function to get all menu items as flat array
function getAllMenuItems() {
  return [...MENU_DATA.riceDishes, ...MENU_DATA.noodles, ...MENU_DATA.beverages]
}

// Helper function to create menu card HTML
function createMenuCard(item, pathPrefix = "") {
  const imagePath = `${pathPrefix}public/images/${item.image}`
  const fallbackImage = `${pathPrefix}public/images/nasi-20lemak.jpeg`

  return `
    <div class="card">
      <img 
        src="${imagePath}" 
        alt="${item.name}" 
        class="card-image"
        onerror="this.onerror=null; this.src='${fallbackImage}';"
      >
      <div class="card-content">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-description">${item.description}</p>
        <p class="card-price">RM ${item.price.toFixed(2)}</p>
      </div>
    </div>
  `
}

// Render menu section with category
function renderMenuCategory(containerId, items, pathPrefix = "") {
  const container = document.getElementById(containerId)
  if (!container) return

  container.innerHTML = items.map((item) => createMenuCard(item, pathPrefix)).join("")
}

// Initialize menu display on page load
function initMenuDisplay() {
  // Check if we're on index.html (home page with hash navigation)
  const isHomePage = document.getElementById("menu") !== null
  const pathPrefix = isHomePage ? "" : "../"

  // Render categories for home page menu section
  if (isHomePage) {
    renderMenuCategory("rice-dishes-grid", MENU_DATA.riceDishes, pathPrefix)
    renderMenuCategory("noodles-grid", MENU_DATA.noodles, pathPrefix)
    renderMenuCategory("beverages-grid", MENU_DATA.beverages, pathPrefix)
  }

  // Render categories for standalone menu page
  const menuPageRice = document.getElementById("menu-page-rice")
  if (menuPageRice) {
    renderMenuCategory("menu-page-rice", MENU_DATA.riceDishes, pathPrefix)
    renderMenuCategory("menu-page-noodles", MENU_DATA.noodles, pathPrefix)
    renderMenuCategory("menu-page-beverages", MENU_DATA.beverages, pathPrefix)
  }
}

// Export for use in other scripts
if (typeof module !== "undefined" && module.exports) {
  module.exports = { MENU_DATA, getAllMenuItems, createMenuCard, renderMenuCategory, initMenuDisplay }
}

// Make MENU_DATA available globally for order form and other scripts
window.MENU_DATA = MENU_DATA
