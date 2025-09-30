document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const introPage = document.getElementById('intro-page');
    const startButton = document.getElementById('start-button');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    let currentPageIndex = 0; // 0 pour l'intro, 1 pour le chapitre 1, etc.

    const showPage = (index) => {
        pages.forEach((page, i) => {
            page.classList.remove('active');
            if (i === index) {
                page.classList.add('active');
            }
        });
        updateNavigationButtons(index);
        animateSpeechBubbles();
    };

    const updateNavigationButtons = (index) => {
    // Si nous ne sommes pas sur la page d'accueil (index > 0)
        if (index > 0) {
            // Affiche les boutons
            prevBtn.parentElement.classList.remove('d-none');
            nextBtn.parentElement.classList.remove('d-none');
        
            // Gère les états désactivés
            prevBtn.disabled = (index === 1);
            nextBtn.disabled = (index === pages.length - 1);
        } else {
            // Cache les boutons sur la page d'accueil
            prevBtn.parentElement.classList.add('d-none');
            nextBtn.parentElement.classList.add('d-none');
        }
    };

    const animateSpeechBubbles = () => {
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            const speechBubbles = activePage.querySelectorAll('.speech-bubble');
            speechBubbles.forEach(bubble => bubble.style.opacity = 0);
            
            speechBubbles.forEach((bubble, index) => {
                setTimeout(() => {
                    bubble.style.transition = 'opacity 1s ease-in-out';
                    bubble.style.opacity = 1;
                }, 500 * (index + 1));
            });
        }
    };

    startButton.addEventListener('click', () => {
        // AJOUTEZ CETTE LIGNE
        introPage.style.display = 'none';
        
        showPage(1); // Affiche le premier chapitre
    });

    nextBtn.addEventListener('click', () => {
        if (currentPageIndex < pages.length - 1) {
            currentPageIndex++;
            showPage(currentPageIndex);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            showPage(currentPageIndex);
        }
    });

    // Initialisation
    showPage(0); // Affiche la page d'accueil au chargement
});

