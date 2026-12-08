// Compte à rebours avant le départ (pages des courses)
document.querySelectorAll(".compte-a-rebours").forEach((el) => {
  const depart = new Date(el.dataset.depart);
  const maj = () => {
    let s = Math.max(0, Math.floor((depart - Date.now()) / 1000));
    if (s === 0) { el.remove(); return; }
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    const n = ["Jours", "Heures", "Minutes", "Secondes"];
    el.innerHTML = v.map((x, i) => `<div><b>${String(x).padStart(2, "0")}</b><span>${n[i]}</span></div>`).join("");
  };
  maj(); setInterval(maj, 1000);
});
// Les tableaux larges défilent sur mobile
document.querySelectorAll(".contenu table").forEach((t) => {
  const d = document.createElement("div"); d.className = "table-defile";
  t.parentNode.insertBefore(d, t); d.appendChild(t);
});
