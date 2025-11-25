//DOM elements
const container = document.querySelector(".grid-container");
const button = document.querySelector(".start-btn");

//8 pairs of cards
let cards = [0, 1, 2, 3, 4, 5, 6, 7];
cards = cards.concat(cards);
cards.sort(() => 0.5 - Math.random());



let firstPair = null;
let secondPair = null;
let lockBoard = false;
const allImages = [];



cards.forEach((index) => {
  //generating card and images 
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.card = index;

  const img = document.createElement("img");
  allImages.push(img);
  img.classList.add("card-img");

  const back = "../assets/images/cover.jpg";
  const front = `../assets/images/joker-${index + 1}.jpg`;

  //initial state
  img.src = back;
  img.dataset.back = back;
  img.isFront = false;

  img.addEventListener("click", () => {

  //check for 3 main conditions for the logic of the game
    if (lockBoard) 
      return;
    if (img === firstPair)
       return;
    if (img.classList.contains("matched")) 
      return;


    //here where the click statrs, when clicked show the front side of the card
    img.src = front;
    img.isFront = true;

//if no image is clicked yet
    if (!firstPair) {
      // if no clicked image yet, assign the clicked image to the firstPair var
      firstPair = img;
      return;
    }
//else if clicked then it's the second pair
    secondPair = img;
    //lock the board till the comarison ends
    lockBoard = true;


     //vars to reads-and save- the <div> dataset value, compaire them
    const firstValue = firstPair.parentElement.dataset.card;
    const secondValue = secondPair.parentElement.dataset.card;


//campair and add "matched" to images classes that matches 
    if (firstValue === secondValue) {
      firstPair.classList.add("matched");
      secondPair.classList.add("matched");
//empty the clicked paires, and unlock the board again
      firstPair = null;
      secondPair = null;
      lockBoard = false;
    } 
    //if not matched set time before flipping them back 
    //clicked paire are empty, and boared is locked again
    
    else {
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

  //appending to the DOM elements to become visiable
  card.appendChild(img);
  container.appendChild(card);
});



//the start button logic
button.addEventListener("click", () => {
  //referance to all the images in allImages array 
  allImages.forEach((img) => {
    //when clicked flip all the images to the front
    const front = `../assets/images/joker-${
      img.parentElement.dataset.card * 1 + 1}.jpg`;
    img.src = front;
  });
  //flip them back after one second 
  setTimeout(() => {
    allImages.forEach((img) => {
      img.src = img.dataset.back;
    });
  }, 1000);
});