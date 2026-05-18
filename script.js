AOS.init({ duration: 800, once: true, offset: 70 });

const LOGO_FALLBACK_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/512px-No_image_available.svg.png";

const fmcgBrands = [
  { name: "K Mart House of Brands", image: "assets/brands/our-product/kmart-wholesale-house.jpeg" },
  { name: "Godrej", image: "assets/brands/our-product/Godrej_Logo.svg.png" },
  { name: "Dabur", image: "assets/brands/our-product/Dabur.png" },
  { name: "Wipro", image: "assets/brands/our-product/Wipro.png" },
  { name: "ITC", image: "assets/brands/our-product/ITC.png" },
  { name: "Tata Gold", image: "assets/brands/our-product/tata.png" },
  { name: "Wagh Bakri", image: "assets/brands/our-product/wagh bakri.png" },
  { name: "Patanjali", image: "assets/brands/our-product/patanjali.png" },
  { name: "Nivea", image: "assets/brands/our-product/nivea.png" },
  { name: "Himalaya", image: "assets/brands/our-product/Himalaya.png" },
  { name: "Adani", image: "assets/brands/our-product/Adani.png" },
  { name: "Vishwas", image: "assets/brands/our-product/vishwas.png" },
  { name: "Nirma", image: "assets/brands/our-product/Nirma.png" },
  { name: "Jyothy Lab", image: "assets/brands/our-product/Jyothy lab.png" },
  { name: "Bajaj", image: "assets/brands/our-product/Bajaj almond oil" },
  { name: "Loreal Professional", image: "assets/brands/our-product/lorealparisprofessional.png" },
  { name: "Marico", image: "assets/brands/our-product/Marico.png" },
  { name: "Cavinkare", image: "assets/brands/our-product/CavinKares-Nyle.png" },
  { name: "Hindustan Unilever", image: "assets/brands/our-product/hindustan uniliver.png" },
  { name: "Duracell", image: "assets/brands/our-product/Duracell.png" },
  { name: "Eveready", image: "assets/brands/our-product/Eveready.png" },
  { name: "Colgate", image: "assets/brands/our-product/Colgate.png" },
  { name: "Nycil", image: "assets/brands/our-product/nycil.png" },
  { name: "Ancor", image: "assets/brands/our-product/anchor.png" },
  { name: "Himgange", image: "assets/brands/our-product/himgange.png" },
  { name: "Emami", image: "assets/brands/our-product/Emami.png" },
  { name: "P&G", image: "assets/brands/our-product/P&G.png" },
  { name: "Parle", image: "assets/brands/our-product/Parle.png" },
  { name: "Unibic", image: "assets/brands/our-product/uibic.png" },
  { name: "Sundar Biscuit", image: "assets/brands/our-product/sundar biscuit" },
  { name: "McVities", image: "assets/brands/our-product/mcvities.png" },
  { name: "Ferrero Rocher", image: "assets/brands/our-product/ferrero rocher.png" },
  { name: "Tru Shine", image: "assets/brands/our-product/tru shine.png" },
  { name: "MDH", image: "assets/brands/our-product/MDH.png" },
  { name: "Hathi Masala", image: "assets/brands/our-product/hathi masala.png" },
  { name: "Chings Masala", image: "assets/brands/our-product/chings masala.png" },
  { name: "Everest", image: "assets/brands/our-product/everest masala.png" },
  { name: "Shan", image: "assets/brands/our-product/shan.png" },
  { name: "Adani Masala", image: "assets/brands/our-product/adani masala.png" },
  { name: "L'Oreal Paris", image: "assets/brands/our-product/loreal paris" },
  { name: "Zydus Wellness", image: "assets/brands/our-product/zydus wellness.png" },
  { name: "Vini", image: "assets/brands/our-product/Vini.png" },
  { name: "Denver", image: "assets/brands/our-product/denver.png" },
  { name: "Park Avenue", image: "assets/brands/our-product/park avenue.png" },
  { name: "Reckitt", image: "assets/brands/our-product/Reckitt-Benckiser.png" },
  { name: "Kinder Joy", image: "assets/brands/our-product/Kinder joy.png" },
  { name: "Britannia", image: "assets/brands/our-product/Britannia.png" },
  { name: "Nestle", image: "assets/brands/our-product/nestle.png" },
  { name: "Cadbury", image: "assets/brands/our-product/Cadbury.png" },
  { name: "Rasna", image: "assets/brands/our-product/rasna.png" },
  { name: "Malas", image: "assets/brands/our-product/malas.png" },
  { name: "Cholayil", image: "assets/brands/our-product/cholayil.png" },
  { name: "Malkist", image: "assets/brands/our-product/malkist.png" },
  { name: "Bikaji", image: "assets/brands/our-product/bikaji.png" },
  { name: "Vadaliya", image: "assets/brands/our-product/vadalia.png" },
  { name: "Diamond Singh", image: "assets/brands/our-product/diamond-sing.png" },
  { name: "Rich Vally", image: "assets/brands/our-product/rich vally.png" },
  { name: "Kohinoor Basmati", image: "assets/brands/our-product/kohinoor.png" },
  { name: "Taj Mahal Basmati", image: "assets/brands/our-product/taj mahal.png" },
  { name: "Lal Quilla", image: "assets/brands/our-product/lal qilla.png" }
];

const trustedBrands = fmcgBrands.map(({ name, image }) => ({ name, image }));

const foodDryfruitBrands = [
  {
    name: "Sample Dryfruit Brand",
    image: "assets/brands/our-product/sample-brand.png",
    desc: "Food & Dryfruit Range"
  }
];

const groceryBrands = [
  {
    name: "Godrej",
    image: "assets/brands/our-product/Godrej_Logo.png",
    desc: "Grocery Products"
  },
  {
    name: "Tata",
    image: "assets/brands/our-product/TATA.jfif",
    desc: "Daily Grocery Essentials"
  },
  {
    name: "Patanjali",
    image: "assets/brands/our-product/Patanjali_Ayurved_Logo.png",
    desc: "Ayurvedic Grocery Range"
  },
  {
    name: "Parle",
    image: "assets/brands/our-product/Parle_Products.svg",
    desc: "Food & Grocery"
  },
  {
    name: "ITC",
    image: "assets/brands/our-product/ITC_Limited_Logo.png",
    desc: "Staples & FMCG"
  },
  {
    name: "Britannia",
    image: "assets/brands/our-product/Britannia logo.webp",
    desc: "Packaged Foods"
  },
  {
    name: "Bikaji",
    image: "assets/brands/our-product/Bikaji.jpg",
    desc: "Snacks & Grocery"
  },
  {
    name: "Unibic",
    image: "assets/brands/our-product/uibic.png",
    desc: "Cookies & Grocery"
  }
];

const PAGE_BRANDS = {
  fmcg: {
    gridId: "brands-container",
    items: fmcgBrands
  },
  "food-dryfruit": {
    gridId: "foodDryfruitBrandsGrid",
    items: foodDryfruitBrands
  },
  grocery: {
    gridId: "groceryBrandsGrid",
    items: groceryBrands
  }
};

const asAssetUrl = (path) => encodeURI(path);

const makeBrandCard = ({ name, image }) => `
  <article class="brand-card">
    <div class="brand-logo">
      <img
        src="${asAssetUrl(image)}"
        alt="${name} Logo"
        loading="lazy"
        decoding="async"
      />
    </div>
    <h3>${name}</h3>
  </article>
`;

const renderTrustedBrands = () => {
  const track = document.getElementById("trustedBrandsTrack");
  if (!track) return;

  const logos = [...trustedBrands, ...trustedBrands]
    .map((brand) => `
      <article class="brand-logo-card">
        <img src="${asAssetUrl(brand.image)}" alt="${brand.name} logo" loading="lazy" decoding="async" />
      </article>
    `)
    .join("");

  track.innerHTML = logos;
};

const renderPageGrid = () => {
  const page = document.body.dataset.page;
  if (!page) return;

  const pageConfig = PAGE_BRANDS[page];
  if (!pageConfig) return;

  const container = document.getElementById(pageConfig.gridId);
  if (!container) return;

  container.innerHTML = pageConfig.items.map(makeBrandCard).join("");
};

const applyLogoFallbacks = () => {
  document.querySelectorAll(".brand-logo img, .brand-logo-card img").forEach((img) => {
    const fallback = () => {
      if (img.dataset.fallbackTried === "1") {
        img.style.display = "none";
        return;
      }
      img.dataset.fallbackTried = "1";
      img.src = LOGO_FALLBACK_IMAGE;
    };

    img.addEventListener("error", fallback);
    if (img.complete && img.naturalWidth === 0) fallback();
  });
};

const bindNav = () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
};

renderTrustedBrands();
renderPageGrid();
bindNav();
applyLogoFallbacks();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

