// Créer le canevas
var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
canvas.width = document.documentElement.clientWidth;
canvas.height = document.documentElement.clientHeight;
document.querySelector("#gameBox").appendChild(canvas);

// Système de trophées
var victories = parseInt(localStorage.getItem('victories')) || 0;

// Fonction pour sauvegarder une victoire
var saveVictory = function() {
    victories++;
    localStorage.setItem('victories', victories);
};

// Système de points de vie
var lives = 3;
var isInvincible = false;

//Charger les sprites
// Image d'arrière-plan
var bgReady = false;
var bgImage = new Image();
bgImage.src = "images/background.png";
bgImage.onload = function () {
    bgReady = true;
};

// Estampe gagnant
var winReady = false;
var winImage = new Image();
winImage.src = "images/win.png";
winImage.onload = function () {
    winReady = true;
};

// Image du joueur
var playerReady = false;
var playerImage = new Image();
var selectedSkin = localStorage.getItem('selectedSkin') || 'placeholder_skin_ghost2.webp';
playerImage.src = "images/" + selectedSkin;
playerImage.onload = function () {
    playerReady = true;
};

// Image des goodies
var goodyReady = false;
var goodyImage = new Image();
goodyImage.src = "images/goody.png";
goodyImage.onload = function () {
    goodyReady = true;
};

// Image des baddies
var baddieReady = false;
var baddieImage = new Image();
baddieImage.src = "images/baddie.jpg";
baddieImage.onload = function () {
    baddieReady = true;
    console.log("Baddie image chargée !");
};

// Créer des objets de jeu globaux
var player = {
    speed : 5,
    width: 32,
    height: 32
};

var goodies = [
    { width: 32, height: 32 },
    { width: 32, height: 32 },
    { width: 32, height: 32 }
];

var baddies = [
    { width: 32, height: 32 },
    { width: 32, height: 32 }
];

// Variables de vitesse
var vX = 0;
var vY = 0;

// Gérer les commandes du clavier
addEventListener("keydown", function (e) {
    if (e.keyCode == 38) { // HAUT
        vX = 0;
        vY = -player.speed;
    }
    if (e.keyCode == 40) { // BAS
        vX = 0;
        vY = player.speed;
    }
    if (e.keyCode == 37) { // GAUCHE
        vX = -player.speed;
        vY = 0;
    }
    if (e.keyCode == 39) { // DROITE
        vX = player.speed;
        vY = 0;
    }
    if (e.keyCode == 32) { // ARRÊT barre d'espace
        vX = 0;
        vY = 0;
    }
}, false);

// Gérer les commandes tactiles
addEventListener("touchstart", function (e) {
    if (e.target.id == "uArrow") { // HAUT
        vX = 0;
        vY = -player.speed;
    }
    else if (e.target.id == "dArrow") { // BAS
        vX = 0;
        vY = player.speed;
    }
    else if (e.target.id == "lArrow") { // GAUCHE
        vX = -player.speed;
        vY = 0;
    }
    else if (e.target.id == "rArrow") { // DROIT
        vX = player.speed;
        vY = 0;
    }
    else { // ARRÊT
        vX = 0;
        vY = 0;
    }
});

//Définir l'état initial
var init = function () {
    player.x = (canvas.width - player.width) / 2;
    player.y = (canvas.height - player.height) / 2;

    // Placer les goodies
    for (var i in goodies) {
        goodies[i].x = (Math.random() * (canvas.width - goodies[i].width));
        goodies[i].y = (Math.random() * (canvas.height - goodies[i].height));
    }
    
    // Placer les baddies
    for (var i in baddies) {
        baddies[i].x = (Math.random() * (canvas.width - baddies[i].width));
        baddies[i].y = (Math.random() * (canvas.height - baddies[i].height));
    }
    
    lives = 3;
    isInvincible = false;
    
    console.log("Baddies créés:", baddies);
};

// La boucle de jeu principale
var main = function () {
    if (lives <= 0) {
        // GAME OVER
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgb(255, 0, 0)";
        ctx.font = "48px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", canvas.width/2, canvas.height/2);
        ctx.font = "24px Arial";
        ctx.fillStyle = "rgb(255, 255, 255)";
        ctx.fillText("Appuyez sur F5 pour recommencer", canvas.width/2, canvas.height/2 + 50);
    }
    else if (checkWin()) {
        saveVictory();
        if (winReady) {
            ctx.drawImage(winImage, (canvas.width - winImage.width)/2, 
                (canvas.height - winImage.height)/2);
        }
    }
    else {
        // Déplacer le joueur
        if (player.x > 0 && player.x < canvas.width - player.width) {
            player.x += vX;
        }
        else {
            player.x -= vX;
            vX = -vX;
        }
        if (player.y > 0 && player.y < canvas.height - player.height) {
            player.y += vY;
        }
        else {
            player.y -= vY;
            vY = -vY;
        }
        
        // Vérifier collisions avec goodies
        for (var i in goodies) {
            if (checkCollision(player, goodies[i])) {
                goodies.splice(i, 1);
            }
        }
        
        // Vérifier collisions avec baddies
        if (!isInvincible) {
            for (var i in baddies) {
                if (checkCollision(player, baddies[i])) {
                    console.log("COLLISION BADDIE ! Vies:", lives);
                    lives--;
                    isInvincible = true;
                    setTimeout(function() {
                        isInvincible = false;
                    }, 1000);
                    break;
                }
            }
        }

        render();
        window.requestAnimationFrame(main);
    }
};

// Dessiner le tout
var render = function () {
    if (bgReady) {
        ctx.fillStyle = ctx.createPattern(bgImage, 'repeat');
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    // Dessiner le joueur avec clignotement si invincible
    if (playerReady && (!isInvincible || Math.floor(Date.now() / 100) % 2 === 0)) {
        ctx.drawImage(playerImage, player.x, player.y);
    }
    
    if (goodyReady) {
        for (var i in goodies) {
            ctx.drawImage(goodyImage, goodies[i].x, goodies[i].y);
        }
    }
    
    if (baddieReady) {
        for (var i in baddies) {
            ctx.drawImage(baddieImage, baddies[i].x, baddies[i].y);
        }
    }

    // Labels
    ctx.fillStyle = "rgb(250, 250, 250)";
    ctx.font = "16px Arial";
    ctx.textAlign = "left";
    ctx.fillText("Goodies restants : " + goodies.length, 32, 32);
    ctx.fillText("Victoires : " + victories, 32, 52);
    ctx.fillText("Vies : " + lives, 32, 72);
};

// Fonction pour vérifier les collisions 
var checkCollision = function (obj1, obj2) {
    if (obj1.x < (obj2.x + obj2.width) && 
        (obj1.x + obj1.width) > obj2.x && 
        obj1.y < (obj2.y + obj2.height) && 
        (obj1.y + obj1.height) > obj2.y) {
            return true;
    }
};

// Vérifier si on a gagné
var checkWin = function () {
    if (goodies.length > 0) { 
        return false;
    } else { 
        return true;
    }
};

init();

// Démarrer le jeu
window.requestAnimationFrame(main);