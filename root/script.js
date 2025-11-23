const container = document.querySelector(".grid-container");
const button = document.querySelector(".start-btn");
let cards = [0, 1, 2, 3, 4, 5, 6, 7];
cards = cards.concat(cards);
cards.sort(() => 0.5 - Math.random());

let firstPair = null;
let secondPair = null;
let lockBoard = false;
const allImages = [];

button.addEventListener("click", () => {
  allImages.forEach((img) => {
    const front = `../assets/images/joker-${
      img.parentElement.dataset.card * 1 + 1
    }.jpg`;
    img.src = front;
  });
  setTimeout(() => {
    allImages.forEach((img) => {
      img.src = img.dataset.back;
    });
  }, 1000);
});

cards.forEach((index) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.card = index;

  const img = document.createElement("img");
  allImages.push(img);
  img.classList.add("card-img");

  const back = "../assets/images/cover.jpg";
  const front = `../assets/images/joker-${index + 1}.jpg`;

  img.src = back;
  img.dataset.back = back;
  img.isFront = false;

  img.addEventListener("click", () => {
    if (lockBoard) return;
    if (img === firstPair) return;
    if (img.classList.contains("matched")) return;

    img.src = front;
    img.isFront = true;

    if (!firstPair) {
      firstPair = img;
      return;
    }

    secondPair = img;
    lockBoard = true;

    const firstValue = firstPair.parentElement.dataset.card;
    const secondValue = secondPair.parentElement.dataset.card;

    if (firstValue === secondValue) {
      firstPair.classList.add("matched");
      secondPair.classList.add("matched");

      firstPair = null;
      secondPair = null;
      lockBoard = false;
    } else {
      setTimeout(() => {
        firstPair.src = back;
        secondPair.src = back;
        firstPair.isFront = false;
        secondPair.isFront = false;

        firstPair = null;
        secondPair = null;
        lockBoard = false;
      }, 600);
    }
  });

  card.appendChild(img);
  container.appendChild(card);
});
