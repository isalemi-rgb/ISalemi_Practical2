const cardDIV = document.getElementById("cards");
//const nameDIV = document.getElementById("name");

const selection = document.getElementById("select");


const list = [
    {
        name: "Emberfox",
        type: "fire",
        rarity: "R"
    },
    {
        name: "Blazehorn",
        type: "fire",
        rarity: "SSR"
    },
    {
        name: "Tidepup",
        type: "water",
        rarity: "R"
    },
    {
        name: "Coralnyx",
        type: "water",
        rarity: "SR"
    }
]

function renderList () {
    cardDIV.innerHTML = ' ';

    list.forEach(card => {
        const ele = document.createElement("div");
        //const nameli = document.createElement("div");
        //nameli.innerHTML = card.name;
        ele.innerHTML = card.name;//, nameli;//, card.rarity;
        //how can all the item's properties be shown at once? I have to put ".something"
        cardDIV.appendChild(ele);
        //nameDIV.appendChild(nameli);
        //I can't use it if I put the name div inside the card div, so I still can make them show up and be separate
    })
}

renderList();

function optionReader () {
    if (selection.value === "nameVal") {
        console.log("yeah");
        //not working, why?
    }
}

optionReader();

//I forget what else