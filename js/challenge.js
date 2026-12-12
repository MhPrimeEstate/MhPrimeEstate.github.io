(() => {
  const tasks = [
    {
      prompt: "M&H Estate · A client can spend 900 AZN a month including fees. Which flat fits?",
      options: ["850 + 80 in fees", "830 + 70 in fees", "890 + 20 in fees"],
      answer: 1,
      explanation: "830 + 70 comes to exactly 900 AZN. The other two go over budget."
    },
    {
      prompt: "Car resale · I pay 7,500 AZN for a car and 600 for repairs. I sell it for 8,500. What’s left after those costs?",
      options: ["400 AZN", "600 AZN", "1,000 AZN"],
      answer: 0,
      explanation: "The car and repairs cost 8,100 AZN together. That leaves 400 AZN."
    },
    {
      prompt: "SITE 1101 · I need a 1 at the output of my NOT gate. What should I set the input to?",
      options: ["1", "Either value", "0"],
      answer: 2,
      explanation: "A NOT gate inverts the input, so 0 gives me 1."
    }
  ];

  const panel = document.querySelector("#challenge");
  const progress = panel.querySelector("progress");
  const score = panel.querySelector("#score");
  const task = panel.querySelector("#task");
  const choices = panel.querySelector("#choices");
  const feedback = panel.querySelector("#feedback");
  const advance = panel.querySelector("#advance");
  let completed = 0;
  let points = 0;

  function updateScore() {
    progress.max = tasks.length;
    progress.value = completed;
    score.textContent = `${completed} of ${tasks.length} complete · Score ${points}/${tasks.length}`;
  }

  function showTask() {
    const current = tasks[completed];
    updateScore();
    feedback.textContent = "";
    advance.hidden = true;
    task.textContent = current.prompt;
    choices.replaceChildren();
    current.options.forEach((label, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        const correct = index === current.answer;
        if (correct) points++;
        completed++;
        updateScore();
        for (const option of choices.children) option.disabled = true;
        choices.children[current.answer].classList.add("correct");
        feedback.textContent = (correct ? "Correct! " : "Missed this one. ") + current.explanation;
        advance.textContent = completed === tasks.length ? "Play again" : "Next task";
        advance.hidden = false;
        advance.focus();
      });
      choices.append(button);
    });
  }

  advance.addEventListener("click", () => {
    if (completed === tasks.length) {
      completed = 0;
      points = 0;
    }
    showTask();
    task.focus();
  });

  showTask();
  panel.hidden = false;
})();
