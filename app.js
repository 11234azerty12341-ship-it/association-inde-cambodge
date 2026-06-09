document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Description des missions avec numérotation séquentielle des paragraphes
  const textIndia4 = "4. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";
  const textIndia5 = "5. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";
  const textIndia6 = "6. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";

  const textCambodia18 = "18. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";
  const textCambodia19 = "19. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";
  const textCambodia20 = "20. ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses";

  const missionsData = {
    india: [
      {
        id: 'delhi',
        title: 'Soutien Scolaire et Nutrition - Slums de Delhi',
        description: textIndia4
      },
      {
        id: 'rajasthan',
        title: 'Accès aux Soins Primaires - Villages du Rajasthan',
        description: textIndia5
      },
      {
        id: 'calcutta',
        title: 'Foyer d\'Hébergement pour Orphelins - Calcutta',
        description: textIndia6
      }
    ],
    cambodia: [
      {
        id: 'siemreap',
        title: 'Eau Potable et Assainissement - Siem Reap',
        description: textCambodia18
      },
      {
        id: 'battambang',
        title: 'Centre d\'Apprentissage Agricole - Battambang',
        description: textCambodia19
      },
      {
        id: 'phnompenh',
        title: 'Soutien Scolaire et Logement - Phnom Penh',
        description: textCambodia20
      }
    ]
  };

  // --- Gestion de la persistance du Thème (Dark/Light/Country Mode) ---
  let activeTheme = 'india';

  function getSavedTheme() {
    try {
      return localStorage.getItem('selected-theme') || 'india';
    } catch (e) {
      return activeTheme;
    }
  }

  function saveTheme(theme) {
    activeTheme = theme;
    try {
      localStorage.setItem('selected-theme', theme);
    } catch (e) {
      // Ignorer l'erreur d'accès localStorage sur le protocole file://
    }
  }

  function applyTheme(theme) {
    if (theme === 'cambodia') {
      body.classList.remove('theme-india');
      body.classList.add('theme-cambodia');
    } else {
      body.classList.remove('theme-cambodia');
      body.classList.add('theme-india');
    }
  }

  // Détection robuste des pages d'accueil supportant les Clean URLs
  const path = window.location.pathname.toLowerCase();
  const isHomepage = path.includes('index') || path === '/' || path.endsWith('/');

  if (isHomepage) {
    // Sur la page d'accueil, on lit la classe hardcodée du body et on l'enregistre
    if (body.classList.contains('theme-cambodia')) {
      saveTheme('cambodia');
    } else {
      saveTheme('india');
    }
  } else {
    // Sur une page secondaire, on applique la charte sauvegardée
    applyTheme(getSavedTheme());

    // Gestion de la bascule interactive sur les pages secondaires (sans redirection)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      const btnIndia = themeToggle.querySelector('.toggle-india');
      const btnCambodia = themeToggle.querySelector('.toggle-cambodia');

      if (btnIndia && btnCambodia) {
        btnIndia.addEventListener('click', (e) => {
          e.preventDefault();
          applyTheme('india');
          saveTheme('india');
        });
        btnCambodia.addEventListener('click', (e) => {
          e.preventDefault();
          applyTheme('cambodia');
          saveTheme('cambodia');
        });
      }
    }
  }

  // --- Gestion du survol permanent des CTAs (Call to Action) ---
  function initCTAButtonHover() {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.classList.add('btn-hovered');
      });
    });
  }
  initCTAButtonHover();

  // --- Gestion de la Carte Interactive (Section C) ---
  const missionDetailContainer = document.getElementById('mission-detail-box');
  const mapPins = document.querySelectorAll('.map-pin');

  function updateActiveMap() {
    const isCambodia = body.classList.contains('theme-cambodia');
    const currentMissions = isCambodia ? missionsData.cambodia : missionsData.india;
    
    // Masquer ou afficher les pins de la carte SVG selon la page d'accueil active
    mapPins.forEach(pin => {
      const pinCountry = pin.getAttribute('data-country');
      if (pinCountry === (isCambodia ? 'cambodia' : 'india')) {
        pin.style.display = 'block';
      } else {
        pin.style.display = 'none';
      }
      pin.classList.remove('active');
    });

    // Charger par défaut la première mission disponible
    if (currentMissions && currentMissions.length > 0) {
      displayMissionDetails(currentMissions[0]);
      const firstPin = document.querySelector(`.map-pin[data-id="${currentMissions[0].id}"]`);
      if (firstPin) firstPin.classList.add('active');
    }
  }

  function displayMissionDetails(mission) {
    if (missionDetailContainer) {
      missionDetailContainer.innerHTML = `
        <div class="mission-card">
          <h4>${mission.title}</h4>
          <p>${mission.description}</p>
        </div>
      `;
    }
  }

  // Écouteurs de clics sur les pins de la carte
  mapPins.forEach(pin => {
    pin.addEventListener('click', (e) => {
      mapPins.forEach(p => p.classList.remove('active'));
      pin.classList.add('active');
      
      const missionId = pin.getAttribute('data-id');
      const isCambodia = body.classList.contains('theme-cambodia');
      const currentMissions = isCambodia ? missionsData.cambodia : missionsData.india;
      
      const selectedMission = currentMissions.find(m => m.id === missionId);
      if (selectedMission) {
        displayMissionDetails(selectedMission);
      }
    });
  });

  // Initialisation de la carte
  if (document.querySelector('.svg-map')) {
    updateActiveMap();
  }
});
