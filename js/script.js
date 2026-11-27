// ===== Script du portfolio de Ahmed Yassine Jlassi =====
// Ce fichier contient 2 parties :
//   1) Le carrousel des réalisations (interaction n° 5, page d'accueil)
//   2) La validation du formulaire de contact (page contact)

// ---------------------------------------------------
// PARTIE 1 : Carrousel des réalisations
// ---------------------------------------------------

// On récupère les éléments du carrousel dans la page
var diapos = document.querySelectorAll(".diapo");
var points = document.querySelectorAll(".point");
var boutonPrecedent = document.getElementById("precedent");
var boutonSuivant = document.getElementById("suivant");

// Numéro de la diapositive affichée (0 = la première)
var indexActuel = 0;

// Cette fonction affiche la diapositive numéro n et cache les autres
function afficherDiapo(n) {
  // Si on dépasse la fin, on revient au début. Si on recule avant le début, on va à la fin.
  if (n >= diapos.length) {
    n = 0;
  }
  if (n < 0) {
    n = diapos.length - 1;
  }
  indexActuel = n;

  // On enlève la classe "visible" / "actif" partout
  for (var i = 0; i < diapos.length; i++) {
    diapos[i].classList.remove("visible");
    points[i].classList.remove("actif");
  }

  // Puis on l'ajoute seulement sur la bonne diapositive
  diapos[indexActuel].classList.add("visible");
  points[indexActuel].classList.add("actif");
}

// Le carrousel existe seulement sur la page d'accueil
if (diapos.length > 0) {
  // Clic sur "Précédent"
  boutonPrecedent.addEventListener("click", function () {
    afficherDiapo(indexActuel - 1);
  });

  // Clic sur "Suivant"
  boutonSuivant.addEventListener("click", function () {
    afficherDiapo(indexActuel + 1);
  });

  // Clic sur un point : on va à la diapositive correspondante
  for (var j = 0; j < points.length; j++) {
    points[j].addEventListener("click", function () {
      // data-numero contient le numéro du point
      afficherDiapo(Number(this.dataset.numero));
    });
  }

  // On affiche la première diapositive au chargement
  afficherDiapo(0);
}

// ---------------------------------------------------
// PARTIE 2 : Validation du formulaire de contact
// ---------------------------------------------------

var formulaire = document.getElementById("formulaire-contact");

// Affiche un message d'erreur sous un champ (ou l'efface si message vide)
function afficherErreur(nomChamp, message) {
  document.getElementById("erreur-" + nomChamp).textContent = message;
}

if (formulaire) {
  formulaire.addEventListener("submit", function (evenement) {
    // On empêche l'envoi de la page, on vérifie nous-mêmes
    evenement.preventDefault();

    // On récupère les valeurs (trim enlève les espaces au début et à la fin)
    var nom = document.getElementById("nom").value.trim();
    var prenom = document.getElementById("prenom").value.trim();
    var email = document.getElementById("email").value.trim();
    var objet = document.getElementById("objet").value;
    var message = document.getElementById("message").value.trim();

    // Au départ on suppose que tout est correct
    var toutEstCorrect = true;

    // Vérification du nom
    if (nom === "") {
      afficherErreur("nom", "Le nom est obligatoire.");
      toutEstCorrect = false;
    } else {
      afficherErreur("nom", "");
    }

    // Vérification du prénom
    if (prenom === "") {
      afficherErreur("prenom", "Le prénom est obligatoire.");
      toutEstCorrect = false;
    } else {
      afficherErreur("prenom", "");
    }

    // Vérification de l'email (obligatoire + format valide)
    // Le format : du texte, puis @, puis du texte, un point, du texte
    var formatEmail = /^[^ @]+@[^ @]+\.[^ @]+$/;
    if (email === "") {
      afficherErreur("email", "L'email est obligatoire.");
      toutEstCorrect = false;
    } else if (!formatEmail.test(email)) {
      afficherErreur("email", "Le format de l'email n'est pas valide.");
      toutEstCorrect = false;
    } else {
      afficherErreur("email", "");
    }

    // Vérification de l'objet (liste déroulante)
    if (objet === "") {
      afficherErreur("objet", "Veuillez choisir un objet.");
      toutEstCorrect = false;
    } else {
      afficherErreur("objet", "");
    }

    // Vérification du message (obligatoire + au moins 20 caractères)
    if (message === "") {
      afficherErreur("message", "Le message est obligatoire.");
      toutEstCorrect = false;
    } else if (message.length < 20) {
      afficherErreur("message", "Le message doit contenir au moins 20 caractères.");
      toutEstCorrect = false;
    } else {
      afficherErreur("message", "");
    }

    // Si tout est correct : message de confirmation et formulaire vidé
    var zoneConfirmation = document.getElementById("confirmation");
    if (toutEstCorrect) {
      zoneConfirmation.textContent = "Merci " + prenom + " ! Votre message a bien été envoyé.";
      formulaire.reset();
    } else {
      zoneConfirmation.textContent = "";
    }
  });
}
