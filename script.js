let card = [];
const categoriesContainer = document.getElementById("categoriesContainer");
// const treesContainer = document.getElementById("allTreesBtn");
const treesContainer = document.getElementById("treesContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const allTreesBtn = document.getElementById("allTreesBtn");
const treeDetailsModal = document.getElementById("tree-details-modal");
const modalImage = document.getElementById("modalImage")
const modalCategory = document.getElementById("modalCategory")
const modelDescription = document.getElementById("modelDescription")
const modalPrice = document.getElementById("modalPrice")
const modalTitle = document.getElementById("modalTitle")
const cardContainer = document.getElementById("cardContainer")
const totalPrice = document.getElementById("totalPrice")


async function loadCategories() {
    // async await
    const res = await fetch(
        "https://openapi.programming-hero.com/api/categories"
    );
    const data = await res.json();
    console.log(data);
    // console.log(categoriesContainer);
    data.categories.forEach(category => {
        // console.log(category);
        const btn = document.createElement("button");
        btn.className = "btn btn-outline w-full";
        btn.textContent = category.category_name;
        btn.onclick = () => selectCategory(category.id, btn);
        categoriesContainer.appendChild(btn);
    });

};

async function selectCategory(categoryId, btn) {
    console.log(categoryId, btn);
    showLoading();

    const allButtons = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
    console.log(allButtons);
    allButtons.forEach((btn) => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });
    btn.classList.add("btn-primary");
    btn.classList.remove("btn-outline");
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    const data = await res.json();
    console.log(data);
    displayTrees(data.plants);

    hideLoading();
}


allTreesBtn.addEventListener("click", () => {
    // update active button style
    const allButtons = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
    console.log(allButtons);
    allButtons.forEach((btn) => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });

    allTreesBtn.classList.add("btn-primary");
    allTreesBtn.classList.remove("btn-outline");

    loadTrees();
})



// {
//     "id": 30,
//     "image": "https://i.ibb.co.com/0jLycYdv/Water-Hyacinth-min.jpg",
//     "name": "Water Hyacinth",
//     "description": "A floating plant with violet flowers that provide shade to aquatic creatures. Known for rapid growth in ponds.",
//     "category": "Aquatic Plant",
//     "price": 250
// }

function showLoading() {
    loadingSpinner.classList.remove("hidden");
    treesContainer.innerHTML = "";
}
function hideLoading() {
    loadingSpinner.classList.add("hidden");
}


async function loadTrees() {
    showLoading();
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json();
    hideLoading();
    displayTrees(data.plants);
}

function displayTrees(trees) {
    console.log(trees);
    trees.forEach((tree) => {
        console.log(tree);
        const card = document.createElement("div");
        card.className = "card bg-white shadow-sm";
        card.innerHTML = `
                            <figure>
                                <img src="${tree.image}"
                                    alt="${tree.name}" 
                                    title= "${tree.name}"
                                    class="h-48 w-full object-cover :cursor-pointer"
                                    onclick="openTreeModal(${tree.id})"
                                    />
                                    
                            </figure>
                            <div class="card-body items-start">
                                <h2 class="card-title cursor-pointer hover:text-[#4ade80]" onclick="openTreeModal(${tree.id})">${tree.name}</h2>
                                <p class=" line-clamp-2">${tree.description}</p>
                                <div class="badge badge-soft badge-outline">${tree.category}</div>
                                <div class="flex justify-between gap-3 items-center">
                                    <h2 class=" font-bold text-xl text-[#4ade80]">$${tree.price}</h2>
                                    <button class="btn btn-primary" onclick="addTocard(${tree.id}, '${tree.name}', ${tree.price})">Card</button>
                                </div>
                            </div>
        `;
        treesContainer.appendChild(card);
    });
};


async function openTreeModal(treeId) {
    console.log(treeId);
    const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`);
    const data = await res.json();
    const plantDetails = data.plants;
    console.log(plantDetails, "data")

    modalTitle.textContent = plantDetails.name;
    modalImage.src = plantDetails.image;
    modalCategory.textContent = plantDetails.category;
    modalPrice.textContent = plantDetails.price;
    treeDetailsModal.showModal();
}

function addTocard(id, name, price) {
    const existingItem = card.find((item) => item.id === id);
    if (existingItem){
        existingItem.quantity +=1;
    }
    else{
        card.push({
            id,
            name,
            price,
            quantity: 1,
        });
    }
    updateCard();
}

function updateCard() {
    cardContainer.innerHTML = "";


    let total = 0;
    card.forEach(item => {
        total += item.price * item.quantity;
        const cardItem = document.createElement("div")
        cardItem.className = "card card-body bg-slate-100"
        cardItem.innerHTML = `
        <div class=" flex justify-between items-center ">
                            <div>
                                <h2>${item.name}</h2>
                                <p>${item.price} * ${item.quantity}</p>
                            </div>                      
                            <button class="btn btn-ghost" onclick="removeFromCard(${item.id})">X</button>
                        </div>
                        <p class=" text-right font-semibold text-xl">$${item.price * item.quantity}</p>
        
        `;
        cardContainer.appendChild(cardItem);
    });
    totalPrice.innerText = `$${total}`;
}


function removeFromCard(treeId){
    const updateCardElements = card.filter((item) => item.id != treeId);
    console.log(updateCardElements, "updateCardElements");
    card = updateCardElements;
    updateCard();
}



loadTrees();
loadCategories();

