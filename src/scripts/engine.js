const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById("score-points"),
    },

    cardSprites: {
        avatar: document.getElementById("card-image"),
        name: document.getElementById("card-name"),
        type: document.getElementById("card-type"),
    },

    fieldCards: {
        player: document.getElementById("player-field-card"),
        computer: document.getElementById("computer-field-card"),
    },

    playerSides: {
        player1: "player-cards",
        computer: "computer-cards",
        player1BOX: document.querySelector("#player-cards"),
        computerBOX: document.querySelector("#computer-cards"),
    },

    ations: {    
        button: document.getElementById("next-duel"),
    },
};

const pathImages = {
    cardBack: "./src/assets/icons/",
};

const cardData = [
    {
        id: 0,
        name: "Dark Magician",
        type: "rock",
        image: `${pathImages.cardBack}cardmagician.png`,
        WinOf: [2],
        LoseOf: [1],
    },
    {
        id: 1,
        name: "Dragonic White",
        type: "paper",
        image: `${pathImages.cardBack}carddragon.png`,
        WinOf: [0],
        LoseOf: [2],
    },
    {
        id: 2,
        name: "Fada",
        type: "Scissors",
        image: `${pathImages.cardBack}card2.png`,
        WinOf: [1],
        LoseOf: [0],
    },
];

async function getRandomCardId() {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData[randomIndex].id;
};

function createCardImage(idCard, fieldSide) {
    const cardImage = document.createElement("img");
    cardImage.setAttribute("height", "100px");
    cardImage.setAttribute("src", "./src/assets/icons/card-back.png");
    cardImage.setAttribute("data-id", idCard);
    cardImage.classList.add("card");

    if (fieldSide === state.playerSides.player1) {
        
        cardImage.addEventListener("mouseover", () => {
            drawSelectCard(idCard);
        });

        cardImage.addEventListener("click", () => {
            setCardsField(cardImage.getAttribute("data-id"));
        });
        
    };
    return cardImage;
};

async function setCardsField(cardId) {

    await removeAllCardsImages();

    let computerCardId = await getRandomCardId();

    state.fieldCards.player.style.display = "block";
    state.fieldCards.computer.style.display = "block";

    state.fieldCards.player.src = cardData[cardId].image;
    state.fieldCards.computer.src = cardData[computerCardId].image;

    let duelResult = checkDuelResults(cardId, computerCardId);
    
    await updateScore();
    await drawButton(duelResult);
};

async function removeAllCardsImages() {
    let { computerBOX, player1BOX } = state.playerSides;
    let imageElements = computerBOX.querySelectorAll("img");
    imageElements.forEach((image) => image.remove());

    cards = document.querySelector("#player-cards");
    imageElements = player1BOX.querySelectorAll("img");
    imageElements.forEach((image) => image.remove());
};

async function drawCards(cardNumber, fieldSide) {
    for (let i = 0; i < cardNumber; i++) {
        const randomIdCard = await getRandomCardId();
        const cardImage = await createCardImage(randomIdCard, fieldSide);

        document.getElementById(fieldSide).appendChild(cardImage);
    }
};

async function drawSelectCard(index) {
    state.cardSprites.avatar.src = cardData[index].image;
    state.cardSprites.name.innerText = cardData[index].name;
    state.cardSprites.type.innerText = "Attribute:" + cardData[index].type;

};

(() => {
    drawCards(5, state.playerSides.player1);
    drawCards(5, state.playerSides.computer);
})();
