//les choix pour le jeux 
const choix = ["pierre", "feuille", "ciseaux"];

//quand la personne va cliquer sur un bouton
function jouer(joueur) {

  //Choix aléatoire du programme
  const ordi = choix[Math.floor(Math.random() * 3)];

  let resultat = "Tu : " + joueur + " | Ordi : " + ordi + " → ";

  //les règle pour faire le jeux
  if (joueur === ordi) {
    resultat += "Égalité :))";
  } 
  else if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    resultat += "Gagné!!!!!!!!!!!!!!!!";
  } 
  else {
    resultat += "Perdu...";
  }

  //mets le résultat résultat
  document.getElementById("resultat").textContent = resultat;
}
