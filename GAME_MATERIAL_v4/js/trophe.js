document.addEventListener('DOMContentLoaded', function() {
    // Récupérer le nombre de victoires
    var victories = parseInt(localStorage.getItem('victories')) || 0;

    // Sélectionner les éléments
    var tropheeImage = document.getElementById('trophee-image');
    var victoiresText = document.getElementById('victoires-text');
    var statusText = document.getElementById('status-text');

    // Afficher le nombre de victoires
    victoiresText.innerText = victories + " victoire" + (victories > 1 ? "s" : "");

    // Afficher le bon trophée
    if (victories >= 10) {
        tropheeImage.src = "images/placeholder_trophe_dore.jpg";
        statusText.innerText = "Trophée doré débloqué !";
        statusText.classList.add("text-yellow-400");
    } else {
        tropheeImage.src = "images/placeholder_trophe_gris.png";
        statusText.innerText = "Encore " + (10 - victories) + " victoire" + ((10 - victories) > 1 ? "s" : "") + " pour le trophée doré";
    }
});