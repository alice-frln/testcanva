document.addEventListener('DOMContentLoaded', function() {
    var skin1 = document.getElementById('skin1');
    var skin2 = document.getElementById('skin2');
    var confirmBtn = document.getElementById('confirm-btn');
    
    var selectedSkin = localStorage.getItem('selectedSkin') || 'placeholder_skin_ghost2.webp';
    var currentSelection = null;
    
    // Marquer le skin actuellement utilisé
    if (selectedSkin === 'placeholder_skin_ghost2.webp') {
        skin1.classList.add('border-yellow-400');
    } else {
        skin2.classList.add('border-yellow-400');
    }
    
    // Clic sur skin 1
    skin1.addEventListener('click', function() {
        skin1.classList.remove('border-white/20');
        skin1.classList.add('border-emerald-400', 'bg-emerald-500/20');
        skin2.classList.remove('border-emerald-400', 'bg-emerald-500/20');
        skin2.classList.add('border-white/20');
        
        currentSelection = 'placeholder_skin_ghost2.webp';
        confirmBtn.disabled = false;
    });
    
    // Clic sur skin 2
    skin2.addEventListener('click', function() {
        skin2.classList.remove('border-white/20');
        skin2.classList.add('border-emerald-400', 'bg-emerald-500/20');
        skin1.classList.remove('border-emerald-400', 'bg-emerald-500/20');
        skin1.classList.add('border-white/20');
        
        currentSelection = 'placeholder_skin_ghost1.jpg';
        confirmBtn.disabled = false;
    });
    
    // Confirmer le choix
    confirmBtn.addEventListener('click', function() {
        if (currentSelection) {
            localStorage.setItem('selectedSkin', currentSelection);
            alert('Sprite changé ! Recharge la page de jeu pour voir le changement.');
            window.location.href = 'jeu.html';
        }
    });
});