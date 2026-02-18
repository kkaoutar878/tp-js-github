
let notes = [12, 8, 15, 10, 7];

// 2. Initialisation des variables de calcul
let somme = 0;           // Pour additionner toutes les notes
let maxNote = notes[0];  // Pour stocker la meilleure note (on part de la première)
let countAdmis = 0;      // Pour compter les notes supérieures ou égales à 10


for (let i = 0; i < notes.length; i++) {
    
    let noteActuelle = notes[i];

    // A. Calcul de la somme
    somme = somme + noteActuelle; 

    
    if (noteActuelle > maxNote) {
        maxNote = noteActuelle; 
    }

    
    if (noteActuelle >= 10) {
        countAdmis++;
    }
}

// 4. Calcul final de la moyenne
let moyenne = somme / notes.length;

// 5. Affichage du résumé
console.log("--- Résumé des notes ---");
console.log("Notes :", notes);                // Affiche le tableau complet
console.log("Moyenne :", moyenne);            // Affiche la moyenne
console.log("Meilleure note :", maxNote);     // Affiche le max
console.log("Nombre de notes >= 10 :", countAdmis);