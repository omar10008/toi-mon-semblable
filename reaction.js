/* Un visage réagit à chaque choix : joyeux ou peiné */
document.getElementById("choiceList").addEventListener("click", e => {
  const bouton = e.target.closest(".choice-button");
  if (!bouton) return;
  const bien = bouton.classList.contains("correct");
  const boite = document.getElementById("feedbackBox");
  document.getElementById("reaction")?.remove();
  boite.insertAdjacentHTML("afterbegin", `<svg id="reaction" viewBox="0 0 100 100" role="img" aria-label="${bien ? "Visage souriant" : "Visage peiné"}" fill="none" stroke="#1d2440" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="50" r="45" fill="${bien ? "#ffcf3f" : "#c3b1ff"}"/><path d="M34 40v3M66 40v3"/><path d="${bien ? "M30 62q20 22 40 0" : "M32 72q18-18 36 0"}"/></svg>`);
});
