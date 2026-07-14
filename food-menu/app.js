// console.log("js is running -->");

let resturantMenu = [
  {
    title: "Biryani",
    category: "lunch",
    price: 250,
    description: "bohat achi biryaani hai....",
    image:
      "https://t3.ftcdn.net/jpg/01/96/80/24/360_F_196802485_VQxk0qmyPGTq56rKYXGikVGApD3A7v5T.jpg",
  },
  {
    title: "Beef Biryani",
    category: "lunch",
    price: 250,
    description: "bohat achi biryaani hai....",
    image:
      "https://t3.ftcdn.net/jpg/01/96/80/24/360_F_196802485_VQxk0qmyPGTq56rKYXGikVGApD3A7v5T.jpg",
  },
  {
    title: "Korma",
    category: "lunch",
    price: 300,
    description: "bohat acha kormaaa hai....",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVOcMye8Emwkv4aPXIUTMC3GXjJwXAmGi-CDbYta7L4_vuWi-tzoD6A5M9&s=10",
  },
  {
    title: "Halwa Puri",
    category: "breakfast",
    price: 100,
    description: "bohat acha nashtaa hai....",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/jnq8-listing.jpg",
  },
  {
    title: "chaii Parathaa",
    category: "breakfast",
    price: 100,
    description: "bohat acha nashtaa hai....",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/jnq8-listing.jpg",
  },
  {
    title: "pakola",
    category: "beverages",
    price: 100,
    description: "bohat acha pakolaa hai....",
    image: "https://www.instagram.com/reel/DWZGVNqFW87/",
  },
  {
    title: "Lassi",
    category: "beverages",
    price: 150,
    description: "bohat achi lassi hai....",
    image: "https://indianfoods.co.in/lassi-recipe/",
  },
];

const input = document.getElementById("input");
const cardParent = document.getElementById("cards");
const searchMessage = document.getElementById("searchMessage");

// buttons
const searchBtn = document.getElementById("searchBtn");
const all = document.getElementById("all");
const lunch = document.getElementById("lunch");
const breakfast = document.getElementById("breakfast");
const beverages = document.getElementById("beverages");

const categoryButtons = [all, lunch, breakfast, beverages];


// const allHandler = () => {
// loadApp()
// }

// const lunchHandler = (category) => {

// let filteredItems= resturantMenu.filter((item) => {
//         if(item.category.toLowerCase() == category.toLowerCase()){
//             return item
//         }

//     })

//      let cardsHTML =  filteredItems.map((item) => {
//       return ` <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">
//                <div class="imageParent  h-[200px] w-full rounded">
//                  <img src=${item.image} alt="" class="h-full  w-full object-contain ">
//                </div>
//                 <h3 class="font-bold text-2xl">${item.title}</h3>
//                 <p class="font-semibold text-gray-500">${item.description}</p>
//                 <button class="py-2 px-6 bg-yellow-400 rounded font-bold cursor-pointer">${item.price}</button>
//             </div>`

//     })

//     // console.log(cardsHTML);
//     cardParent.innerHTML = cardsHTML.join(" ")

// // console.log("lunchHandler --> chlaa");

// }

// const breakfastHandler = (category) => {
// // console.log("breakfastHandler --> chlaa");

// let filteredItems = resturantMenu.filter((item) => item.category.toLowerCase() == category)

// // console.log(filteredItems);

// let cardsHTML = filteredItems.map((item) => {
//     return ` <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">
//                <div class="imageParent  h-[200px] w-full rounded">
//                  <img src=${item.image} alt="" class="h-full  w-full object-contain ">
//                </div>
//                 <h3 class="font-bold text-2xl">${item.title}</h3>
//                 <p class="font-semibold text-gray-500">${item.description}</p>
//                 <button class="py-2 px-6 bg-yellow-400 rounded font-bold cursor-pointer">${item.price}</button>
//             </div>`
// })

// cardParent.innerHTML = cardsHTML.join(" ")

// }

// const beveragesHandler = (category) => {
// // console.log("beveragesHandler --> chlaa");

// let filteredItemsorCardsHTML = resturantMenu.filter((item) => item.category.toLowerCase() == category.toLowerCase()).map((item) => {

//       return ` <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">
//                <div class="imageParent  h-[200px] w-full rounded">
//                  <img src=${item.image} alt="" class="h-full  w-full object-contain ">
//                </div>
//                 <h3 class="font-bold text-2xl">${item.title}</h3>
//                 <p class="font-semibold text-gray-500">${item.description}</p>
//                 <button class="py-2 px-6 bg-yellow-400 rounded font-bold cursor-pointer">${item.price}</button>
//             </div>`

// })

// cardParent.innerHTML = filteredItemsorCardsHTML.join("")
// console.log(filteredItemsorCardsHTML);

// }

// const loadApp = () => {
//   let cardsHTML =  resturantMenu.map((item) => {
//       return ` <div class="card  w-[300px] shadow rounded p-4 mt-3 mb-3">
//                <div class="imageParent  h-[200px] w-full rounded">
//                  <img src=${item.image} alt="" class="h-full  w-full object-contain ">
//                </div>
//                 <h3 class="font-bold text-2xl">${item.title}</h3>
//                 <p class="font-semibold text-gray-500">${item.description}</p>
//                 <button class="py-2 px-6 bg-yellow-400 rounded font-bold cursor-pointer">${item.price}</button>
//             </div>`

//     })

//     // console.log(cardsHTML);
//     cardParent.innerHTML = cardsHTML.join(" ")

// }

const cardHTML = (data) => {
  return `
    <div class="group rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4 shadow-sm transition hover:border-[color:var(--brand-2)]/60 hover:shadow-md">
      <div class="h-[180px] overflow-hidden rounded-xl bg-zinc-900">
        <img
          src="${data.image}"
          alt="${data.title}"
          class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <div class="mt-3">
        <h3 class="text-lg font-extrabold tracking-tight">${data.title}</h3>
        <p class="mt-1 text-sm text-zinc-400">${data.description}</p>
      </div>

      <div class="mt-4 flex items-center justify-between">
        <span class="rounded-xl bg-[color:var(--brand-2)]/90 px-3 py-1 text-sm font-bold text-zinc-900">Rs. ${data.price}</span>
        <button
          type="button"
          class="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1 text-sm font-semibold text-zinc-100 transition hover:border-[color:var(--brand-2)]/60 hover:text-zinc-50"
          aria-label="View price"
        >
          Details
        </button>
      </div>
    </div>
  `;
};

const setActiveCategory = (category) => {
  const activeBg = "bg-[color:var(--brand-2)]/95";
  const inactiveBg = "bg-[color:var(--brand-2)]/30";

  categoryButtons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle("text-zinc-900", isActive);
    btn.classList.toggle(activeBg, isActive);
    btn.classList.toggle(inactiveBg, !isActive);
    btn.classList.toggle("hover:bg-[color:var(--brand-2)]", isActive);
    btn.classList.toggle("opacity-80", !isActive);
  });
};

const normalize = (str) => str.toLowerCase().trim();

const searchHandler = () => {
  const query = input.value.trim();

  if (!query) {
    searchMessage.textContent = "Type something to search.";
    return;
  }

  searchMessage.textContent = "";

  const searchValue = normalize(query);

  const filteredItems = resturantMenu.filter((item) =>
    normalize(item.title).includes(searchValue)
  );

  cardParent.innerHTML = filteredItems.map(cardHTML).join("");

  if (filteredItems.length === 0) {
    searchMessage.textContent = "No results found.";
  } else {
    searchMessage.textContent = `${filteredItems.length} result${filteredItems.length > 1 ? "s" : ""} found.`;
  }
};


// attach dataset for active state
all.dataset.category = "all";
lunch.dataset.category = "lunch";
breakfast.dataset.category = "breakfast";
beverages.dataset.category = "beverages";

// event listeners
searchBtn.addEventListener("click", searchHandler);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchHandler();
});

const menu = (category) => {
  const normalizedCategory = category ? category.toLowerCase() : null;

  const filteredItems = resturantMenu.filter((item) => {
    if (!normalizedCategory) return true;
    return item.category.toLowerCase() === normalizedCategory;
  });

  cardParent.innerHTML = filteredItems.map(cardHTML).join("");

  searchMessage.textContent = "";
  input.value = "";
};

all.addEventListener("click", () => {
  setActiveCategory("all");
  menu();
});

lunch.addEventListener("click", () => {
  setActiveCategory("lunch");
  menu("lunch");
});

breakfast.addEventListener("click", () => {
  setActiveCategory("breakfast");
  menu("breakfast");
});

beverages.addEventListener("click", () => {
  setActiveCategory("beverages");
  menu("beverages");
});

// initial render
setActiveCategory("all");
menu();

