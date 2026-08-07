const originalCards = [
  {
    level: "🌿 기초",
    topic: "식물의 부분",
    question: "🌿 식물의 잎이 하는 일로 알맞은 것은 무엇인가요?\n① 물 흡수  ② 양분 저장  ③ 광합성  ④ 씨 만들기",
    answer: "💡 정답: ③ 광합성\n잎은 햇빛을 받아 식물이 먹을 양분을 만들어요. 참 멋지죠?",
  },
  {
    level: "🌱 이해",
    topic: "성장 과정",
    question: "🌱 작은 씨앗이 자라 꽃이 피기까지의 과정을 순서대로 말해 보세요.",
    answer: "씨앗 → 싹 → 줄기와 잎 성장 → 꽃 → 열매와 씨앗\n차근차근 자라는 모습이 정말 신기해요!",
  },
  {
    level: "🔎 탐구",
    topic: "햇빛과 성장",
    question: "☀️ 햇빛을 충분히 받은 식물과 받지 못한 식물은 어떤 차이가 날까요?",
    answer: "햇빛을 충분히 받은 식물은 더 튼튼하게 자라요.\n햇빛이 부족하면 줄기가 약해지거나 잎 색이 연해질 수 있어요.",
  },
  {
    level: "🧺 적용",
    topic: "성장 조건",
    question: "🪴 식물이 건강하게 자라기 위해 필요한 조건을 3가지 이상 말해 보세요.",
    answer: "☀️ 햇빛, 💧 물, 🌡️ 적절한 온도, 🌬️ 공기 등이 필요해요.",
  },
  {
    level: "🎨 창의·융합",
    topic: "식물 기르기",
    question: "🏡 내가 식물을 키운다면 어떤 포근한 환경을 만들어 줄까요?",
    answer: "햇빛이 잘 드는 곳에 두고, 알맞게 물을 주며, 너무 덥거나 춥지 않게 돌봐요.\n화분의 흙과 공기도 잘 통하게 해 주면 식물이 더 행복해해요.",
  },
];

let cards = [...originalCards];
let currentIndex = 0;
let showingAnswer = false;

const cardCounter = document.querySelector("#card-counter");
const cardTopic = document.querySelector("#card-topic");
const flashCard = document.querySelector("#flash-card");
const cardLabel = document.querySelector("#card-label");
const cardContent = document.querySelector("#card-content");
const cardHint = document.querySelector(".card-hint");
const prevButton = document.querySelector("#prev-card");
const flipButton = document.querySelector("#flip-card");
const nextButton = document.querySelector("#next-card");
const shuffleButton = document.querySelector("#shuffle-cards");
const resetButton = document.querySelector("#reset-cards");

function renderCard() {
  const card = cards[currentIndex];
  cardCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
  cardTopic.textContent = `${card.level} · ${card.topic}`;
  cardLabel.textContent = showingAnswer ? "🌈 답" : "🌟 문제";
  cardContent.textContent = showingAnswer ? card.answer : card.question;
  cardHint.textContent = showingAnswer ? "🔁 카드를 톡 눌러 문제 보기" : "✨ 카드를 톡 눌러 답 보기";
  flipButton.textContent = showingAnswer ? "🌟 문제 보기" : "💡 답 보기";
  flashCard.classList.toggle("is-answer", showingAnswer);
}

function moveCard(step) {
  currentIndex = (currentIndex + step + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
}

function shuffleCards() {
  cards = [...cards]
    .map((card) => ({ card, sort: Math.random() }))
    .sort((left, right) => left.sort - right.sort)
    .map(({ card }) => card);
  currentIndex = 0;
  showingAnswer = false;
  renderCard();
}

function resetCards() {
  cards = [...originalCards];
  currentIndex = 0;
  showingAnswer = false;
  renderCard();
}

function flipCard() {
  showingAnswer = !showingAnswer;
  renderCard();
}

flashCard.addEventListener("click", flipCard);
flipButton.addEventListener("click", flipCard);
prevButton.addEventListener("click", () => moveCard(-1));
nextButton.addEventListener("click", () => moveCard(1));
shuffleButton.addEventListener("click", shuffleCards);
resetButton.addEventListener("click", resetCards);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    moveCard(-1);
  }

  if (event.key === "ArrowRight") {
    moveCard(1);
  }

  if (event.key === " " || event.key === "Enter") {
    const tagName = document.activeElement?.tagName;
    if (tagName !== "BUTTON") {
      event.preventDefault();
      flipCard();
    }
  }
});

renderCard();
