const fortunes = [
  "A pleasant surprise is on its way..through the doggy door.",
  "Today is a good day to try something new..like kibble with salmon.",
  "There are still shoes left unchewed.",
  "Bark bark..you might not understand but I just gave you the best advice ever.",
  "If you shake someone's hand they might give you food.",
  "If you sleep right now and ignore your work, life will probably reward you.",
  "You might find a missing sock today.",
  "Your next idea should involve head scratches.",
  "Shy away from any vacuum cleaners..",
  "The skies tell me giving me a treat will give you +10 luck",
  "Zzzzz..!! bark bark try again next time..",
  "Whatever it is, the right answer is yes..bark",
  "Whatever you do, don't open the door..i mean bark bark",
  "Refrain from getting pizza from a pizzeria owned by a mechanical bear today.",
  "Watch out for giant robots battling angels, I suggest staying indoors today.",
  "A wooden cow will greet you on the head.",
  "It's dangerous to go alone, take this fortune with you.",
  "Cowboys make good inspiration.",
  "Do you ever wonder if this is all we're meant for?",
  "Everything that lives is designed to end.",
  "I often think about the god who blessed us with this cryptic puzzle.",
  "Your lucky number is 5327e128"
];

const bubbleImages = [
  "assets/textbubble1.png",
  "assets/textbubble2.png",
  "assets/textbubble3.png",
];

const BUBBLE_DURATION = 5000;
const POP_DURATION = 250;

const diceBtn = document.getElementById("dice-btn");
const fortuneBtn = document.getElementById("fortune-btn");
const bubble = document.getElementById("bubble");
const bubbleImg = document.getElementById("bubble-img");
const bubbleText = document.getElementById("bubble-text");

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

let lastBubble = null;
function pickDifferent(list) {
  let choice;
  do {
    choice = pickRandom(list);
  } while (choice === lastBubble && list.length > 1);
  lastBubble = choice;
  return choice;
}

function rollDice() {
  return Math.floor(Math.random() * 6) + 1; // 1 to 6
}

bubbleImages.forEach((src) => {
  new Image().src = src;
});

function setButtonsDisabled(disabled) {
  diceBtn.disabled = disabled;
  fortuneBtn.disabled = disabled;
}

function showBubble(text) {
  bubbleImg.src = pickDifferent(bubbleImages);
  bubbleText.textContent = text;
  bubble.classList.remove("hidden");
  bubble.classList.add("show");

  setTimeout(hideBubble, BUBBLE_DURATION);
}

function hideBubble() {
  bubble.classList.remove("show");
  bubble.classList.add("hidden");

  diceBtn.classList.remove("popping");
  fortuneBtn.classList.remove("popping");
  setButtonsDisabled(false);

  diceBtn.classList.add("returning");
  fortuneBtn.classList.add("returning");
  setTimeout(() => {
    diceBtn.classList.remove("returning");
    fortuneBtn.classList.remove("returning");
  }, 300);
}

function handleClick(getText) {
  setButtonsDisabled(true);
  diceBtn.classList.add("popping");
  fortuneBtn.classList.add("popping");

  setTimeout(() => showBubble(getText()), POP_DURATION);
}

diceBtn.addEventListener("click", () => {
  handleClick(() => `You rolled a ${rollDice()}! Bark bark`);
});

fortuneBtn.addEventListener("click", () => {
  handleClick(() => pickRandom(fortunes));
});