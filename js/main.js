/**
 * AMTAO - Main JS
 * Gestion de l'interactivité (menu mobile, lightbox galerie)
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Menu Mobile ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenu.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Fermeture du menu si on clique sur un lien
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('active');
                if (mobileMenu) mobileMenu.textContent = '☰';
            }
        });
    });

    // --- Lightbox Galerie ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        // Création de l'élément lightbox
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.style.display = 'none';
        lightbox.style.position = 'fixed';
        lightbox.style.zIndex = '2000';
        lightbox.style.top = '0';
        lightbox.style.left = '0';
        lightbox.style.width = '100%';
        lightbox.style.height = '100%';
        lightbox.style.backgroundColor = 'rgba(0,0,0,0.9)';
        lightbox.style.justifyContent = 'center';
        lightbox.style.alignItems = 'center';
        lightbox.style.cursor = 'pointer';
        
        const lightboxImg = document.createElement('img');
        lightboxImg.style.maxWidth = '90%';
        lightboxImg.style.maxHeight = '90%';
        lightboxImg.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
        lightboxImg.style.borderRadius = '4px';
        
        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const bgStyle = window.getComputedStyle(item).backgroundColor;
                // Pour l'instant on utilise la couleur de fond comme simulacre d'image si l'image est absente
                // Si une image existe, on prend son src
                const img = item.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                } else {
                    // Placeholder si pas d'image
                    lightboxImg.src = ''; 
                    lightboxImg.style.backgroundColor = bgStyle;
                    lightboxImg.style.width = '300px';
                    lightboxImg.style.height = '300px';
                }
                lightbox.style.display = 'flex';
            });
        });

        lightbox.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });
    }
});
