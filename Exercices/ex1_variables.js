function infosEtudiant(nom, note) {
    if (note >= 10) {
        return nom + " : " + note + "/20 → Admis";
    } else {
        return nom + " : " + note + "/20 → Ajourné";
    }
}

// 3. Tests pour vérifier que ça fonctionne
console.log(infosEtudiant("Hiba", 16)); // Devrait afficher : Admis
console.log(infosEtudiant("Karim", 8));  // Devrait afficher : Ajourné