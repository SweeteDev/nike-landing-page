const titles = document.querySelectorAll(".title");
const answerBoxes = document.querySelectorAll(".answer-box");

titles.forEach((item) => {
  item.addEventListener("click", () => {
    const answerBox = item.querySelector(".answer-box");
    const answerText = item.querySelector(".answer-text");

    const answerHeight = answerText.getBoundingClientRect().height;

    if (item.classList.contains("showAnswer")) {
      showAnswer();
    } else {
      showAnswer();
      item.classList.add("showAnswer");
      answerBox.style.height = `${answerHeight}px`;
    }
  });
});

const showAnswer = () => {
  answerBoxes.forEach((answer) => {
    const questionTitle = answer.parentElement;
    questionTitle.classList.remove("showAnswer");
    answer.style.height = 0;
  });
};
