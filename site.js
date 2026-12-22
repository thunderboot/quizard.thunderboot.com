// The entrance test on the front page. The first answer is the correct one, as in the app's question file.
{
  const questions = [
    { q: "Which is the largest animal known ever to have lived?", a: ["The blue whale", "The African elephant", "The giant squid", "Tyrannosaurus rex"], n: "It can reach about 30 metres in length. No dragon on record comes close." },
    { q: "What is the chemical symbol for gold?", a: ["Au", "Ag", "Go", "Gd"], n: "From the Latin 'aurum'. Alchemists everywhere sigh." },
    { q: "Who painted the Mona Lisa?", a: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Rembrandt"], n: "It hangs in the Louvre in Paris. The portrait does not move, however long you watch." },
    { q: "What is the capital city of Australia?", a: ["Canberra", "Sydney", "Melbourne", "Perth"], n: "Sydney and Melbourne both wanted the honour, so the humans built a new city between them." },
    { q: "Which planet do humans call the Red Planet?", a: ["Mars", "Venus", "Jupiter", "Mercury"], n: "Its colour comes from iron oxide. The whole planet is, in effect, rusty." },
  ];
  const get = id => document.getElementById(id);
  let index = 0;

  const shuffled = list => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const show = () => {
    const question = questions[index];
    get("ask").textContent = question.q;
    get("note").textContent = "";
    get("next").hidden = true;
    get("answers").replaceChildren(...shuffled(question.a).map(answer => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.dataset.correct = answer === question.a[0] ? "1" : "";
      button.addEventListener("click", () => choose(button, question));
      return button;
    }));
  };

  const choose = (chosen, question) => {
    for (const button of get("answers").children) {
      button.disabled = true;
      if (button.dataset.correct) button.classList.add("right");
    }
    const correct = Boolean(chosen.dataset.correct);
    if (!correct) chosen.classList.add("wrong");
    get("note").textContent = (correct ? "Correct. " : "Not quite: " + question.a[0] + ". ") + question.n;
    get("next").hidden = false;
    get("next").focus({ preventScroll: true });
  };

  get("next").addEventListener("click", () => {
    index = (index + 1) % questions.length;
    show();
  });
  show();
  get("trial").hidden = false;
}
