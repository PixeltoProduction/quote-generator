const quotes = [
  "Discipline is choosing what you want most over what you want now.",
  "You won't rise to the level of your goals. You’ll fall to the level of your systems.",
  "Comfort is the enemy of progress.",
  "Success is built on the back of boredom and repetition.",
  "You don't need motivation. You need a decision.",
  "The work is the shortcut.",
  "You can't build a new life with the habits of your old self.",
  "Small wins compound. So does avoidance.",
  "Your excuses will never build what your discipline can.",
  "Reinvention starts with the first non-negotiable commitment.",
];

const quoteDisplay = document.getElementById("quote-p");
const generateBtn = document.getElementById("generate-quote");

function addQuote() {
  const quoteId = Math.floor(Math.random() * quotes.length);
  quoteDisplay.textContent = quotes[quoteId];
}

generateBtn.addEventListener("click", addQuote);
