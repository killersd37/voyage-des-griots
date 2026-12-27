// Met en avant la version qui convient à l'appareil. Sans ce script, la page reste complète.
{
  const ua = navigator.userAgent, i = /Android/i.test(ua) ? 2 : /Windows/i.test(ua) ? 1 : 0;
  const b = document.querySelector("#dl span"), v = document.querySelectorAll(".versions article")[i];
  if (i) { b.textContent = i === 2 ? "Télécharger pour Android" : "Télécharger pour Windows"; v.classList.add("toi"); }
}
