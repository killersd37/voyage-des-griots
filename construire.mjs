// Fabrique index.html à partir des listes ci-dessous : node construire.mjs
import { writeFileSync } from "node:fs";
const JEU = "https://culturecigame.vercel.app/", DEPOT = "https://github.com/killersd37/voyage-des-griots", DL = DEPOT + "/releases/latest/download/";
const territoires = [
  ["akan", "Royaume Akan", "Centre et est", "Baoulé, Agni, Abron et d'autres peuples akan", "Entre dans la cour du palais, admire les pagnes et découvre la pesée de l'or.", "Le palais et son parasol rouge, dans le village akan"],
  ["gour", "Terres Gour", "Nord", "Sénoufo, Lobi, Koulango et d'autres peuples de langues gour", "Traverse la savane jusqu'aux ateliers où naissent les toiles peintes de Korhogo.", "Le héros marche entre les cases rondes de la savane"],
  ["mande", "Vallées Mandé", "Nord-ouest et centre-ouest", "Malinké, Dioula, Dan, Toura, Gouro et d'autres peuples mandé", "Suis le son du balafon entre les montagnes et écoute un djéli malinké.", "Le héros avance dans les herbes vers deux cases rondes"],
  ["krou", "Forêts Krou", "Ouest et sud-ouest", "Bété, Dida, Wè, Godié, Kroumen et d'autres peuples krou", "Enfonce-toi dans la forêt dense, à la recherche du raphia et du tambour parleur.", "Un village krou au milieu des fougères"],
];
const griots = [["nanan", "Nanan Kouassi Yao"], ["amenan", "Mère Amenan Akissi"], ["kouadio", "Kouadio Anoh"], ["silue", "Vieux Silué Nambongo"], ["sie", "Maître Coulibaly Sié"], ["yeo", "Vieux Yéo Kolo"], ["diabate", "Djéli Mamadou Diabaté"], ["gueu", "Vieux Gueu Tia"], ["tralou", "Mère Tra Lou Irié"], ["gnahore", "Mère Gnahoré Zokou"], ["glao", "Vieux Glao Tahé"], ["zadi", "Vieux Zadi Gnagbo"]];
const objets = [["kita", "Pagne Kita"], ["dja", "Poids à peser l'or"], ["bia", "Tabouret royal"], ["okyeame", "Canne de linguiste"], ["korhogo", "Toile de Korhogo"], ["porte", "Porte sculptée"], ["balafon", "Balafon"], ["boubou", "Boubou indigo"], ["raphia", "Pagne raphia dida"], ["tambour", "Tambour parleur"], ["corne", "Corne d'appel"]];
const jeux = [["weaving", "Tissage", 1], ["balafon", "Balafon", 1], ["korhogo", "Toile de Korhogo", 1], ["masks", "Mémoire des masques", 1], ["pesee", "Pesée de l'or", 0], ["poterie", "Poterie", 0], ["danse", "Danse", 0], ["cuisine", "Sauce graine", 0]];
const bord = (c, pts) => `<svg class="bord" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V${pts.map((y, i) => `${y}L${Math.round(((i + 1) * 1200) / pts.length)} `).join("")}${pts[0]}V60Z" fill="${c}"/></svg>`;
const fleche = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v11M5 9l5 5 5-5M3 18h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const lecture = `<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M2 2l14 8-14 8z" fill="currentColor"/></svg>`;
const donnees = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebSite", name: "Le Voyage des Griots", alternateName: ["Voyage des Griots", "Le Voyage des Griots 3D"], url: "__SITE__/", inLanguage: "fr" },
  { "@type": ["VideoGame", "SoftwareApplication"], name: "Le Voyage des Griots", alternateName: "Le Voyage des Griots 3D", url: "__SITE__/", image: "__SITE__/img/partage.jpg",
    description: "Jeu d'aventure 3D à la rencontre des cultures de Côte d'Ivoire : quatre territoires, douze griots et seize objets culturels.",
    genre: "Aventure", applicationCategory: "GameApplication", operatingSystem: "Windows, Android, navigateur web", gamePlatform: ["Navigateur web", "Windows", "Android"], playMode: "SinglePlayer",
    inLanguage: ["fr", "en"], softwareVersion: "2.0.1", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "XOF" }, sameAs: [JEU, DEPOT] },
  { "@type": "VideoObject", name: "Le Voyage des Griots : vidéo d'annonce", description: "Une minute pour découvrir le jeu, ses territoires, ses griots et ses mini-jeux.", thumbnailUrl: "__SITE__/img/partage.jpg", contentUrl: "__SITE__/video/annonce.mp4", uploadDate: "2026-12-27T21:00:00+00:00", duration: "PT1M" },
] };
const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Le Voyage des Griots : jeu 3D sur les cultures de Côte d'Ivoire</title>
<meta name="description" content="Le Voyage des Griots est un jeu d'aventure 3D gratuit à la rencontre des cultures de Côte d'Ivoire. Joue en ligne ou télécharge-le pour Windows et Android.">
<link rel="canonical" href="__SITE__/">
<meta property="og:site_name" content="Le Voyage des Griots">
<script type="application/ld+json">${JSON.stringify(donnees)}</script>
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="Le Voyage des Griots">
<meta property="og:description" content="Pars à la rencontre des cultures de Côte d'Ivoire, en jouant.">
<meta property="og:image" content="__SITE__/img/partage.jpg"><meta property="og:url" content="__SITE__/">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#130D1C">
<link rel="icon" href="img/icone.svg" type="image/svg+xml">
<link rel="preload" href="polices/LilitaOne-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="barre"><a class="marque" href="#haut"><img src="img/icone.svg" width="36" height="36" alt="">Le Voyage des Griots</a>
<nav aria-label="Sections"><a href="#territoires">Territoires</a><a href="#mini-jeux">Mini-jeux</a><a href="#telecharger">Télécharger</a></nav></header>
<main id="contenu">
<section class="accueil" id="haut">
<picture><source media="(max-width:700px)" srcset="img/veillee_mobile.webp"><img class="fond" src="img/veillee.webp" width="1920" height="1080" alt="Des griots réunis la nuit autour du feu, au milieu du village" fetchpriority="high"></picture>
<div class="texte"><h1>Le Voyage<br>des Griots</h1><p>Pars à la rencontre des cultures de Côte d'Ivoire, en jouant.</p>
<div class="actions"><a class="bouton" href="${JEU}">${lecture}Jouer en ligne</a><a class="bouton clair" id="dl" href="#telecharger">${fleche}<span>Télécharger le jeu</span></a></div></div>
${bord("#F3E0B8", [30, 12, 26, 8, 34, 16, 28, 10, 24])}
</section>
<section class="sable projet"><div class="large deux">
<div><h2>Tu es un jeune initié. À toi de réunir la mémoire du pays.</h2>
<p>Le Voyage des Griots est un jeu d'aventure en 3D. Tu explores des villages, tu entres dans les cases et tu écoutes les griots, gardiens de la mémoire. Chaque récit te rapproche d'un objet à retrouver, puis à exposer dans ton musée.</p>
<ul class="chiffres"><li><b>4</b>territoires</li><li><b>12</b>griots</li><li><b>16</b>objets culturels</li></ul></div>
<figure class="photo"><video controls preload="none" playsinline poster="img/affiche_video.webp" width="1280" height="720" src="video/annonce.mp4"></video><figcaption>La vidéo d'annonce, 1 minute</figcaption></figure>
</div></section>
<section class="terre" id="territoires">${bord("#B5482A", [40, 14, 30, 10, 36, 18, 32, 12])}<div class="large"><h2>Quatre territoires à explorer</h2>
<div class="pays">${territoires.map(([i, n, ou, qui, t, alt]) => `<article><img src="img/${i}.webp" width="1280" height="720" loading="lazy" alt="${alt}"><div><h3>${n}</h3><p class="ou">${ou}</p><p>${t}</p><p class="qui">${qui}</p></div></article>`).join("\n")}</div></div></section>
<section class="sable">${bord("#F3E0B8", [16, 34, 12, 30, 20, 38, 10, 28])}<div class="large"><h2>Douze griots te confient leurs récits</h2>
<ul class="griots">${griots.map(([i, n]) => `<li><img src="img/p_${i}.webp" height="520" loading="lazy" alt=""><span>${n}</span></li>`).join("")}</ul></div></section>
<section class="indigo">${bord("#24406B", [36, 14, 28, 40, 18, 32, 10, 26])}<div class="large deux musee">
<div><h2>Seize objets à retrouver pour ton musée</h2><p>Onze se montrent ici. Les cinq autres, dont les masques, se découvrent en jouant : chacun a son histoire et son contexte.</p>
<ul class="objets">${objets.map(([i, n]) => `<li><img src="img/o_${i}.webp" width="300" height="300" loading="lazy" alt=""><span>${n}</span></li>`).join("")}<li class="cache"><b>+5</b><span>à découvrir</span></li></ul></div>
<figure class="photo"><img src="img/musee.webp" width="1600" height="900" loading="lazy" alt="La grande salle du musée, avec son arbre au centre et ses vitrines"><figcaption>Le musée des Griots</figcaption></figure></div></section>
<section class="vert" id="mini-jeux">${bord("#2F6B4F", [12, 32, 18, 38, 14, 30, 22, 36])}<div class="large"><h2>Apprends les gestes en jouant</h2><p class="intro">La version en ligne propose quatre mini-jeux. Les versions Windows et Android en proposent huit, sur trois niveaux.</p>
<ul class="jeux">${jeux.map(([i, n, w]) => `<li><img src="img/jeu_${i}.webp" width="560" height="420" loading="lazy" alt=""><span>${n}</span><small>${w ? "En ligne, Windows, Android" : "Windows, Android"}</small></li>`).join("")}</ul></div></section>
<section class="or" id="telecharger">${bord("#E9A52F", [34, 12, 28, 16, 38, 10, 30, 20])}<div class="large"><h2>Choisis ta façon de jouer</h2><p class="intro">Le jeu est gratuit. Aucun compte à créer.</p>
<div class="versions">
<article><img src="img/vue_web.webp" width="832" height="468" loading="lazy" alt="Le jeu en ligne dans un navigateur"><h3>En ligne</h3><p>Rien à installer. Sur ordinateur ou téléphone, avec un navigateur récent.</p><a class="bouton" href="${JEU}">${lecture}Jouer en ligne</a></article>
<article><img src="img/ecran_pc.webp" width="1280" height="720" loading="lazy" alt="La version Windows"><h3>Windows</h3><p>Images plus riches, huit mini-jeux, clavier, souris ou manette. Windows 10 ou 11, 64 bits.</p><a class="bouton" href="${DL}LeVoyageDesGriots.exe">${fleche}Télécharger pour Windows</a><small>Version 2.0.1, fichier .exe de 165 Mo</small>
<details><summary>Comment l'installer ?</summary><ol><li>Ouvre le fichier téléchargé : il n'y a pas d'installation.</li><li>Windows peut afficher un avertissement, car le fichier n'est pas signé par un éditeur enregistré. Clique sur « Informations complémentaires », puis sur « Exécuter quand même ».</li></ol></details></article>
<article><img src="img/ecran_tel.webp" width="1100" height="508" loading="lazy" alt="La version Android, avec ses boutons tactiles"><h3>Android</h3><p>Le même contenu que sur Windows, avec des commandes au doigt. Android 7 ou plus récent. La qualité de l'image s'adapte à ton téléphone.</p><a class="bouton" href="${DL}LeVoyageDesGriots.apk">${fleche}Télécharger pour Android</a><small>Version 2.0.1, fichier .apk de 106 Mo</small>
<details><summary>Comment l'installer ?</summary><ol><li>Ouvre le fichier téléchargé.</li><li>Si Android le demande, autorise ton navigateur à installer des applications, le temps de l'installation.</li><li>Appuie sur « Installer ». Le jeu n'est pas sur le Play Store : Android peut proposer de l'analyser avant.</li></ol></details></article>
</div>
<p class="verif">Télécharge le jeu seulement depuis cette page. Les empreintes des fichiers sont sur la <a href="${DEPOT}/releases/latest">page de la version</a>.</p></div></section>
<section class="nuit">${bord("#130D1C", [14, 36, 20, 32, 12, 38, 18, 30])}<div class="large deux fin">
<img src="img/p_heros.webp" height="520" loading="lazy" alt="Le héros du jeu, un jeune initié">
<div><h2>Le feu brûle encore. À toi de continuer l'histoire.</h2><a class="bouton" href="${JEU}">${lecture}Jouer en ligne</a>
<h3>Ce qui est réel, ce qui est imaginé</h3><p>Les personnages, les dialogues et les fêtes sont une fiction. Les objets, les tenues et les bâtiments sont des évocations stylisées, préparées à partir de sources documentaires. Elles n'ont pas encore été relues par un spécialiste.</p></div></div></section>
</main>
<footer><div class="large"><p>Modèles 3D, images et musique créés pour le projet. Moteur Godot (licence MIT). Polices Lilita One et Nunito (licence OFL).</p><p>Voix de synthèse de la vidéo : Piper, voix Siwis (SIWIS French Speech Synthesis Database, CC-BY 4.0).</p><p><a href="${DEPOT}">Code de cette page sur GitHub</a></p></div></footer>
<script src="script.js" defer></script>
</body>
</html>
`;
const SITE = process.env.SITE || "https://voyage-des-griots.vercel.app";
writeFileSync("index.html", html.replaceAll("__SITE__", SITE));
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`);
