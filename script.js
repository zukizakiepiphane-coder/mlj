// DONNÉES
const photos = [
    'IMG-20260219-WA0151.jpg',
    'IMG-20260221-WA0194.jpg',
    'IMG-20260223-WA0004.jpg',
    'IMG-20260223-WA0028.jpg'
];

const poemes = [
    "Une amie est un trésor précieux,\nDans mon cœur, tu es celle qui brille le plus.",
    "Notre amitié est comme une fleur,\nQui s'épanouit chaque jour avec plus de couleur.",
    "Avec toi, chaque moment devient magique,\nNotre amitié est vraiment fantastique.",
    "Tu es ma confidente, ma soeur du cœur,\nAvec toi, je trouve le vrai bonheur."
];

let indexPhoto = 0;
let intervalAutoplay;

// INITIALISER LES PHOTOS
function initialiserPhotos() {
    const conteneur = document.getElementById('photosConteneur');
    photos.forEach((photo, index) => {
        const div = document.createElement('div');
        div.className = 'photo-item' + (index === 0 ? ' visible' : '');
        const img = document.createElement('img');
        img.src = photo;
        div.appendChild(img);
        conteneur.appendChild(div);
    });
    document.getElementById('totalPhoto').textContent = photos.length;
    afficherPoeme();
    demarrerAutoplay();
}

// AFFICHER POEME
function afficherPoeme() {
    document.getElementById('poemTexte').textContent = poemes[indexPhoto];
}

// PHOTO SUIVANTE
function photoSuiv() {
    const items = document.querySelectorAll('.photo-item');
    items[indexPhoto].classList.remove('visible');
    indexPhoto = (indexPhoto + 1) % photos.length;
    items[indexPhoto].classList.add('visible');
    document.getElementById('numPhoto').textContent = indexPhoto + 1;
    afficherPoeme();
    clearInterval(intervalAutoplay);
    demarrerAutoplay();
}

// PHOTO PRÉCÉDENTE
function photoPrec() {
    const items = document.querySelectorAll('.photo-item');
    items[indexPhoto].classList.remove('visible');
    indexPhoto = (indexPhoto - 1 + photos.length) % photos.length;
    items[indexPhoto].classList.add('visible');
    document.getElementById('numPhoto').textContent = indexPhoto + 1;
    afficherPoeme();
    clearInterval(intervalAutoplay);
    demarrerAutoplay();
}

// AUTOPLAY
function demarrerAutoplay() {
    intervalAutoplay = setInterval(() => {
        photoSuiv();
    }, 5000);
}

// OUVRIR CADEAU
function ouvrirCadeau() {
    document.getElementById('screenAccueil').classList.add('hidden');
    document.getElementById('screenMain').classList.add('visible');
    
    lancerFleches();
    lancerEtincelles();
    
    setTimeout(() => {
        document.getElementById('musique').play().catch(e => console.log('Autoplay bloqué'));
    }, 500);
    
    initialiserPhotos();
}

// FLEURS QUI TOMBENT
function lancerFleches() {
    const fleursListe = ['🌸', '🌺', '🌻', '🌷', '🌹'];
    setInterval(() => {
        const fleur = document.createElement('div');
        fleur.className = 'fleur';
        fleur.textContent = fleursListe[Math.floor(Math.random() * fleursListe.length)];
        fleur.style.left = Math.random() * window.innerWidth + 'px';
        fleur.style.top = '-50px';
        document.body.appendChild(fleur);
        setTimeout(() => fleur.remove(), 4000);
    }, 400);
}

// ETINCELLES EXPLOSION
function lancerEtincelles() {
    setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.6;
        
        for (let i = 0; i < 15; i++) {
            const etincelle = document.createElement('div');
            etincelle.className = 'etincelle';
            etincelle.textContent = '✨';
            etincelle.style.left = x + 'px';
            etincelle.style.top = y + 'px';
            
            const angle = (i / 15) * Math.PI * 2;
            const vitesse = 50 + Math.random() * 100;
            const tx = Math.cos(angle) * vitesse;
            const ty = Math.sin(angle) * vitesse;
            
            etincelle.style.setProperty('--tx', tx + 'px');
            etincelle.style.setProperty('--ty', ty + 'px');
            etincelle.style.animation = `exploser ${0.8 + Math.random() * 0.4}s ease-out forwards`;
            
            document.body.appendChild(etincelle);
            setTimeout(() => etincelle.remove(), 1300);
        }
    }, 2000);
}

// CLAVIER
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') photoSuiv();
    if (e.key === 'ArrowLeft') photoPrec();
});
