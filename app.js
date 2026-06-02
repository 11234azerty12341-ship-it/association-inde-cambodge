document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  
  // Répétition calibrée du texte d'évaluation
  const textMedium = "ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ceci est un texte pour se rendre compte des choses ";

  // Données de missions
  const missionsData = {
    india: [
      {
        id: 'delhi',
        title: 'Soutien Scolaire et Nutrition - Slums de Delhi',
        description: textMedium
      },
      {
        id: 'rajasthan',
        title: 'Accès aux Soins Primaires - Villages du Rajasthan',
        description: textMedium
      },
      {
        id: 'calcutta',
        title: 'Foyer d\'Hébergement pour Orphelins - Calcutta',
        description: textMedium
      }
    ],
    cambodia: [
      {
        id: 'siemreap',
        title: 'Eau Potable et Assainissement - Siem Reap',
        description: textMedium
      },
      {
        id: 'battambang',
        title: 'Centre d\'Apprentissage Agricole - Battambang',
        description: textMedium
      },
      {
        id: 'phnompenh',
        title: 'Soutien Scolaire et Logement - Phnom Penh',
        description: textMedium
      }
    ]
  };

  // --- Gestion Sécurisée de la Persistance (Façon Dark Mode) ---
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

  // Détection robuste des pages supportant les Clean URLs de serveurs locaux (ex: /index_cambodge sans .html)
  const path = window.location.pathname.toLowerCase();
  const isHomepage = path.includes('index') || path === '/' || path.endsWith('/');

  if (isHomepage) {
    // Si on est sur une page d'accueil, on lit la classe hardcodée du body et on l'enregistre dans le localStorage
    if (body.classList.contains('theme-cambodia')) {
      saveTheme('cambodia');
    } else {
      saveTheme('india');
    }
  } else {
    // Si on est sur une page secondaire, on applique la charte sauvegardée
    applyTheme(getSavedTheme());
  }

  // --- Gestion de la Carte Interactive (Section C) ---
  const missionDetailContainer = document.getElementById('mission-detail-box');
  const mapPins = document.querySelectorAll('.map-pin');

  function updateActiveMap() {
    const isCambodia = body.classList.contains('theme-cambodia');
    const currentMissions = isCambodia ? missionsData.cambodia : missionsData.india;
    
    // Masquer ou afficher les pins de la carte SVG selon le thème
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
      // Activer visuellement le premier pin correspondant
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
      // Désactiver tous les autres pins
      mapPins.forEach(p => p.classList.remove('active'));
      
      // Activer le pin actuel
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
  updateActiveMap();
});
