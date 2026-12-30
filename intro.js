/* Introduction animée : la scène avance quand on fait défiler la page */
(() => {
  const css = `#story{width:100vw;margin:-48px 0 48px calc(50% - 50vw)}
  #stage{position:relative;height:100vh;height:100svh;overflow:hidden;background:#eef1f6;color:#141218}
  #stage svg{position:absolute;inset:0;width:100%;height:100%}
  #stage p{position:absolute;top:9%;left:6%;right:6%;margin:0;font:700 clamp(30px,5.5vw,72px)/1.05 'Space Grotesk',sans-serif;letter-spacing:-1.5px}
  #stage button{position:absolute;bottom:6%;left:50%;transform:translateX(-50%);white-space:nowrap;border:2px solid #eef1f6;border-radius:30px;padding:14px 24px;background:#141218;color:#fff;font:700 14px 'DM Sans',sans-serif;cursor:pointer}`;
  document.head.insertAdjacentHTML("beforeend", "<style>" + css + "</style>");
  const personne = id => `<g id="${id}" fill="#141218" stroke="#141218" stroke-width="13" stroke-linecap="round">
    <path class="jambeA" d="M0 -55 L-12 0"/><path class="jambeB" d="M0 -55 L12 0"/>
    <path class="corps" stroke="none" d="M-22 -50 Q-24 -115 0 -116 Q24 -115 22 -50Z"/>
    <g class="peau" stroke="none"><circle cy="-142" r="24"/><path d="M19 -150 L33 -137 L19 -132Z"/></g>
    <path stroke="none" d="M-25 -143 Q-24 -176 6 -170 Q27 -166 23 -152 Q0 -158 -10 -130 Q-26 -122 -25 -143Z"/></g>`;
  document.getElementById("homeScreen").insertAdjacentHTML("afterbegin", `<div id="story"><div id="stage">
    <svg viewBox="0 0 1000 600" aria-hidden="true"><g id="monde">
      <circle id="soleil" cx="500" cy="300" r="0" fill="#ff6a4d"/>
      <path fill="#141218" d="M-600 430 H340 L315 470 L330 520 L290 1500 H-600Z M660 430 H1600 V1500 H710 L670 520 L690 470Z"/>
      <g id="planches" fill="#ff6a4d"></g>${personne("moi")}${personne("lui")}
    </g></svg><p id="phrase"></p><button id="passer">Passer au jeu</button><button id="revoir" style="bottom:calc(6% + 58px)">▶ Lancer l’animation</button></div></div>`);
  const $i = id => document.getElementById(id);
  for (let i = 0; i < 8; i++) $i("planches").insertAdjacentHTML("beforeend", `<rect x="${340 + i * 40}" y="430" width="36" height="14" rx="3"/>`);
  const borne = v => Math.max(0, Math.min(1, v));
  const phrases = ["On voit d’abord une ombre.", "Puis un fossé entre nous.", "Chaque geste pose une planche.", "Toi, mon semblable."];
  function marcher(el, x, y, pas, miroir) {
    el.setAttribute("transform", `translate(${x} ${y}) scale(${miroir} 1)`);
    const a = Math.sin(pas) * 28;
    el.querySelector(".jambeA").setAttribute("transform", `rotate(${a} 0 -55)`);
    el.querySelector(".jambeB").setAttribute("transform", `rotate(${-a} 0 -55)`);
  }
  function dessiner(p) {
    const recul = borne(p / .35), pont = borne((p - .35) / .25), pas = borne((p - .55) / .25), couleur = borne((p - .8) / .15);
    const e = 1 - Math.pow(1 - recul, 3);           // recul de la caméra
    const zoom = 7 - 6 * e, cx = 220 + 280 * e, cy = 272 + 28 * e;
    $i("monde").setAttribute("transform", `translate(500 300) scale(${zoom}) translate(${-cx} ${-cy})`);
    [...$i("planches").children].forEach((planche, i) => {
      const k = borne(pont * 8 - i);
      planche.style.opacity = k; planche.setAttribute("transform", `translate(0 ${(1 - k) * 90})`);
    });
    marcher($i("moi"), 220 + 240 * pas, 430, pas * 25, 1);
    marcher($i("lui"), 780 - 240 * pas, 430, pas * 25, -1);
    $i("moi").querySelector(".peau").style.fill = couleur > .5 ? "#8a5232" : "#141218";
    $i("lui").querySelector(".peau").style.fill = couleur > .5 ? "#e8b08a" : "#141218";
    $i("moi").querySelector(".corps").style.fill = couleur > .5 ? "#2f6f8f" : "#141218";
    $i("lui").querySelector(".corps").style.fill = couleur > .5 ? "#7a4fb0" : "#141218";
    $i("soleil").setAttribute("r", 190 * couleur);
    $i("phrase").textContent = phrases[p < .25 ? 0 : p < .45 ? 1 : p < .8 ? 2 : 3];
    $i("passer").textContent = p > .9 ? "Commencer l’aventure" : "Passer au jeu";
    $i("revoir").hidden = p < 1;
  }
  $i("passer").onclick = () => $i("startButton").click();
  let image;
  function jouer() {
    cancelAnimationFrame(image);
    let debut;
    const boucle = t => {
      debut = debut ?? t;
      const p = borne((t - debut) / 9000);   // 9 secondes
      dessiner(p);
      if (p < 1) image = requestAnimationFrame(boucle);
    };
    image = requestAnimationFrame(boucle);
  }
  $i("revoir").onclick = () => { jouer(); };
  jouer();   // démarre automatiquement
})();
