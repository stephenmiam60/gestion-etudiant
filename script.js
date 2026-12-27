const budget = document.getElementById("budget");
const formulaire = document.getElementById("formulaire");
const nom = document.getElementById("nom");
const montant = document.getElementById("montant");
const categorie = document.getElementById("categorie");
const liste = document.getElementById("liste");
const resume = document.getElementById("resume");
const reste = document.getElementById("reste");
const barre = document.getElementById("barre");

let depenses = JSON.parse(localStorage.getItem("depenses")) || [];
budget.value = localStorage.getItem("budget") || "";

function sauvegarder() {
    localStorage.setItem("depenses", JSON.stringify(depenses));
    localStorage.setItem("budget", budget.value);
}

function afficher() {
    liste.textContent = "";
    resume.textContent = "";
    let total = 0;
    const parCategorie = {};

    depenses.forEach(function (depense, position) {
        const type = depense.categorie || "Autre";
        const ligne = document.createElement("li");
        ligne.textContent = (depense.date || "") + " " + depense.nom +
            " (" + type + ") : " + depense.montant + " FC";

        const bouton = document.createElement("button");
        bouton.textContent = "Supprimer";
        bouton.addEventListener("click", function () {
            depenses.splice(position, 1);
            sauvegarder();
            afficher();
        });

        ligne.appendChild(bouton);
        liste.appendChild(ligne);
        total = total + depense.montant;
        parCategorie[type] = (parCategorie[type] || 0) + depense.montant;
    });

    for (const type in parCategorie) {
        const ligne = document.createElement("li");
        ligne.textContent = type + " : " + parCategorie[type] + " FC";
        resume.appendChild(ligne);
    }

    const somme = Number(budget.value);
    let pourcent = 0;
    if (somme > 0) {
        pourcent = Math.round(total / somme * 100);
    } else if (total > 0) {
        pourcent = 100;
    }

    document.getElementById("affBudget").textContent = somme;
    document.getElementById("total").textContent = total;
    reste.textContent = somme - total;
    reste.style.color = somme - total < 0 ? "red" : "green";
    document.getElementById("pourcent").textContent = pourcent + " % utilisé";
    barre.style.width = Math.min(pourcent, 100) + "%";
    barre.style.backgroundColor = pourcent >= 80 ? "red" : "green";
}

budget.addEventListener("input", function () {
    sauvegarder();
    afficher();
});

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    depenses.push({
        nom: nom.value,
        montant: Number(montant.value),
        categorie: categorie.value,
        date: new Date().toLocaleDateString("fr-FR")
    });
    sauvegarder();
    afficher();
    formulaire.reset();
});

document.getElementById("nouveau").addEventListener("click", function () {
    if (confirm("Effacer le budget et toutes les dépenses ?")) {
        depenses = [];
        budget.value = "";
        sauvegarder();
        afficher();
    }
});

afficher();
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}