// --- Gestion des vidéos au survol des cartes ---
document.querySelectorAll('.cartes').forEach(carte => {
  const video = carte.querySelector('video');
  if (!video) return;

  carte.addEventListener('mouseenter', () => {
    video.play().catch(() => {});
  });

  carte.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});

const hero = document.querySelector('.hero');
const heroVideo = hero?.querySelector('video');
if (hero && heroVideo) {
  hero.addEventListener('mouseenter', () => {
    heroVideo.play().catch(() => {});
  });
  hero.addEventListener('mouseleave', () => {
    heroVideo.pause();
    heroVideo.currentTime = 0;
  });
}

// --- Gestion de l'ouverture du champ de recherche ---
const header = document.querySelector('header');
const bouton = document.querySelector('.recherche');
const champ = document.querySelector('#recherche');

if (bouton && header && champ) {
  bouton.addEventListener('click', () => {
    const ouvert = header.classList.toggle('recherche-ouverte');
    if (ouvert) champ.focus();
  });
}

// --- Liste des jeux : suggestions + redirection ---
const jeux = [
  { nom: "Slime Rancher 2", page: "slime-rancher-2.html" },
  { nom: "Cyberpunk 2077", page: "cyberpunk-2077.html" },
  { nom: "Metal Gear Solid", page: "metal-gear-solid.html" },
  { nom: "Monster Hunter Wilds", page: "monster-hunter-wilds.html" },
  { nom: "The Legend of Zelda: Breath of the Wild", page: "zelda-botw.html" },
  { nom: "Elden Ring Nightreign", page: "elden-ring-nightreign.html" },
  { nom: "Hollow Knight", page: "hollow-knight.html" },
  { nom: "Hollow Knight: Silksong", page: "silksong.html" },
  { nom: "Escape the Backrooms", page: "escape-the-backrooms.html" },
  { nom: "ARK: Survival Evolved", page: "ark-survival-evolved.html" },
  { nom: "Pragmata", page: "pragmata.html" },
  { nom: "Subnautica", page: "subnautica.html" },
  { nom: "Pukey Goddess Shot Trick", page: "pukey-goddess-shot-trick.html" }
];

const normaliser = (texte) =>
  texte
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const liste = document.querySelector('#suggestions-jeux');
if (liste) {
  jeux.forEach(j => liste.append(new Option(j.nom, j.nom)));
}

const formRecherche = document.querySelector('#form-recherche');
if (formRecherche && champ) {
  formRecherche.addEventListener('submit', (e) => {
    e.preventDefault();
    const saisie = normaliser(champ.value);
    const jeu = jeux.find(j => saisie && normaliser(j.nom).includes(saisie));
    if (jeu) {
      window.location.href = jeu.page;
    } else {
      alert("Aucun jeu trouvé pour cette recherche.");
    }
  });
}

// --- Header opaque au défilement (pages de jeu) ---
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('defile', window.scrollY > 20);
  });
}

// --- Pop au clic sur les badges de note ---
document.querySelectorAll('.badge').forEach(badge => {
  badge.style.cursor = 'pointer';
  badge.addEventListener('click', () => {
    badge.style.transition = 'transform 0.2s';
    badge.style.transform = 'scale(1.35) rotate(-8deg)';
    setTimeout(() => {
      badge.style.transform = '';
    }, 220);
  });
});

// --- 3 emojis regroupés en haut de la note au clic sur un badge ---
document.querySelectorAll('.badge').forEach(badge => {
  badge.style.position = 'relative';
  badge.addEventListener('click', () => {
    const emojis = [
      { icone: '✨', left: '-10px', x: '-14px', y: '-12px' },  // Plus à gauche en haut
      { icone: '⭐', left: '50%',   x: '-50%', y: '-16px' },  // Centre en haut
      { icone: '🔥', left: '85%',   x: '6px',   y: '-12px' }   // Droite en haut
    ];

    emojis.forEach(item => {
      const el = document.createElement('span');
      el.textContent = item.icone;
      el.style.position = 'absolute';
      el.style.top = '-28px';
      el.style.left = item.left;
      el.style.fontSize = '1.3rem';
      el.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.35))';
      el.style.pointerEvents = 'none';
      el.style.zIndex = '20';
      el.style.transition = 'transform 1s ease-out, opacity 1s ease-out';
      badge.append(el);

      requestAnimationFrame(() => {
        el.style.transform = `translate(${item.x}, ${item.y}) scale(1.25)`;
        el.style.opacity = '0';
      });

      setTimeout(() => el.remove(), 1050);
    });
  });
});

// --- Pirouette du logo au triple clic ---
const marque = document.querySelector('.marque');
if (marque) {
  marque.style.display = 'inline-block';
  marque.style.transition = 'transform 0.5s ease';
  marque.addEventListener('click', (e) => {
    if (e.detail === 3) {
      e.preventDefault();
      marque.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        marque.style.transition = 'none';
        marque.style.transform = '';
        requestAnimationFrame(() => {
          marque.style.transition = 'transform 0.5s ease';
        });
      }, 520);
    }
  });
}

// --- Raccourci "Enter" pour ouvrir la recherche ---
document.addEventListener('keydown', (e) => {
  const actif = document.activeElement;
  const estInteractif = actif && ['INPUT', 'TEXTAREA', 'BUTTON', 'A', 'SELECT'].includes(actif.tagName);

  if (
    e.key === 'Enter' &&
    !estInteractif &&
    header &&
    champ &&
    !header.classList.contains('recherche-ouverte')
  ) {
    e.preventDefault();
    header.classList.add('recherche-ouverte');
    champ.focus();
  }
});

// --- Mini Profil style Steam avec upload d'image (localStorage) ---
if (header) {
  const zoneLogin = document.createElement('div');
  zoneLogin.style.justifySelf = 'end';
  zoneLogin.style.position = 'relative';

  const btnProfil = document.createElement('button');
  btnProfil.type = 'button';
  btnProfil.style.display = 'flex';
  btnProfil.style.alignItems = 'center';
  btnProfil.style.gap = '0.6rem';
  btnProfil.style.padding = '0.3rem 0.85rem 0.3rem 0.35rem';
  btnProfil.style.borderRadius = '999px';
  btnProfil.style.border = '2px solid var(--soleil)';
  btnProfil.style.background = 'rgba(255, 255, 255, 0.08)';
  btnProfil.style.color = 'var(--texte-2)';
  btnProfil.style.fontWeight = '700';
  btnProfil.style.cursor = 'pointer';
  btnProfil.style.transition = 'transform 0.15s, background 0.2s';

  const avatarBox = document.createElement('span');
  avatarBox.style.display = 'grid';
  avatarBox.style.placeItems = 'center';
  avatarBox.style.width = '2rem';
  avatarBox.style.height = '2rem';
  avatarBox.style.borderRadius = '50%';
  avatarBox.style.overflow = 'hidden';
  avatarBox.style.background = 'var(--rose)';
  avatarBox.style.fontSize = '1.1rem';
  avatarBox.style.flexShrink = '0';

  const texteProfil = document.createElement('span');
  btnProfil.append(avatarBox, texteProfil);

  const menuProfil = document.createElement('div');
  menuProfil.style.display = 'none';
  menuProfil.style.position = 'absolute';
  menuProfil.style.top = 'calc(100% + 0.6rem)';
  menuProfil.style.right = '0';
  menuProfil.style.width = '270px';
  menuProfil.style.padding = '1rem';
  menuProfil.style.borderRadius = '20px';
  menuProfil.style.background = 'var(--fond-carte)';
  menuProfil.style.color = 'var(--texte)';
  menuProfil.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.28)';
  menuProfil.style.border = '3px solid var(--violet)';
  menuProfil.style.zIndex = '50';
  menuProfil.style.textAlign = 'left';

  const presetsPfp = ['👾', '🕹️', '⚔️', '🐉', '🌟', '💖'];

  const renduPfp = (valeur) => {
    avatarBox.innerHTML = '';
    if (
      valeur &&
      (valeur.startsWith('http://') ||
        valeur.startsWith('https://') ||
        valeur.startsWith('data:image') ||
        valeur.startsWith('../') ||
        valeur.startsWith('./'))
    ) {
      const img = document.createElement('img');
      img.src = valeur;
      img.alt = 'Photo de profil';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.onerror = () => {
        avatarBox.textContent = '👾';
      };
      avatarBox.append(img);
    } else {
      avatarBox.textContent = valeur || '👾';
    }
  };

  const majAffichage = () => {
    const pseudo = localStorage.getItem('nextplay_pseudo');
    const pfp = localStorage.getItem('nextplay_pfp') || '👾';

    if (pseudo) {
      renduPfp(pfp);
      texteProfil.textContent = `${pseudo} ▾`;
      btnProfil.style.borderColor = '#57e389';
    } else {
      renduPfp('👾');
      texteProfil.textContent = 'Connexion';
      btnProfil.style.borderColor = 'var(--soleil)';
    }
  };

  const construireMenu = () => {
    const pseudoActuel = localStorage.getItem('nextplay_pseudo') || '';
    const pfpActuelle = localStorage.getItem('nextplay_pfp') || '👾';
    const nbWishlist = JSON.parse(localStorage.getItem('nextplay_wishlist') || '[]').length;
    let pfpBrouillon = pfpActuelle;

    menuProfil.innerHTML = `
      <div style="font-weight:800;margin-bottom:0.5rem;font-size:0.95rem;">
        ${pseudoActuel ? `Profil • ${nbWishlist} jeu(x) en wishlist` : 'Connexion express'}
      </div>
      <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:0.2rem;">Pseudo</label>
      <input id="np-input-pseudo" type="text" value="${pseudoActuel.replace(/"/g, '&quot;')}" placeholder="Ton pseudo..."
        style="width:100%;padding:0.45rem 0.7rem;border-radius:12px;border:2px solid var(--rose);margin-bottom:0.65rem;font-family:inherit;color:var(--texte);" />
      <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:0.25rem;">Importer une image</label>
      <input id="np-file-pfp" type="file" accept="image/*"
        style="width:100%;font-size:0.78rem;margin-bottom:0.5rem;color:var(--texte);" />
      <div style="font-size:0.75rem;font-weight:700;margin-bottom:0.25rem;opacity:0.8;">Ou choisir un emoji :</div>
      <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.75rem;">
        ${presetsPfp.map(e => `<button type="button" class="np-preset" data-pfp="${e}" style="border:2px solid ${pfpActuelle === e ? 'var(--accent)' : 'transparent'};background:var(--fond);border-radius:10px;padding:0.25rem 0.45rem;cursor:pointer;font-size:1.1rem;">${e}</button>`).join('')}
      </div>
      <div style="display:flex;gap:0.5rem;">
        <button id="np-save" type="button" style="flex:1;padding:0.45rem 0.7rem;border:0;border-radius:999px;background:var(--accent);color:var(--texte-2);font-weight:700;cursor:pointer;">Enregistrer</button>
        ${pseudoActuel ? `<button id="np-logout" type="button" style="padding:0.45rem 0.7rem;border:2px solid var(--texte);border-radius:999px;background:transparent;color:var(--texte);font-weight:700;cursor:pointer;">Exit</button>` : ''}
      </div>
    `;

    const inputPseudo = menuProfil.querySelector('#np-input-pseudo');
    const inputFile = menuProfil.querySelector('#np-file-pfp');

    inputFile.addEventListener('change', () => {
      const fichier = inputFile.files?.[0];
      if (!fichier) return;

      // Évite de saturer le localStorage avec une image trop lourde (~1,5 Mo max)
      if (fichier.size > 1.5 * 1024 * 1024) {
        alert("Image trop lourde (max 1,5 Mo pour la sauvegarde locale).");
        inputFile.value = '';
        return;
      }

      const lecteur = new FileReader();
      lecteur.onload = () => {
        if (typeof lecteur.result === 'string') {
          pfpBrouillon = lecteur.result;
          renduPfp(pfpBrouillon);
        }
      };
      lecteur.readAsDataURL(fichier);
    });

    menuProfil.querySelectorAll('.np-preset').forEach(b => {
      b.addEventListener('click', () => {
        pfpBrouillon = b.dataset.pfp;
        inputFile.value = '';
        renduPfp(pfpBrouillon);
      });
    });

    menuProfil.querySelector('#np-save').addEventListener('click', () => {
      const p = inputPseudo.value.trim();
      if (!p) {
        inputPseudo.focus();
        return;
      }
      localStorage.setItem('nextplay_pseudo', p);
      localStorage.setItem('nextplay_pfp', pfpBrouillon || '👾');
      majAffichage();
      menuProfil.style.display = 'none';
    });

    const btnLogout = menuProfil.querySelector('#np-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', () => {
        localStorage.removeItem('nextplay_pseudo');
        localStorage.removeItem('nextplay_pfp');
        majAffichage();
        menuProfil.style.display = 'none';
      });
    }
  };

  btnProfil.addEventListener('click', (e) => {
    e.stopPropagation();
    const estOuvert = menuProfil.style.display === 'block';
    if (!estOuvert) {
      construireMenu();
      menuProfil.style.display = 'block';
    } else {
      menuProfil.style.display = 'none';
    }
  });

  document.addEventListener('click', (e) => {
    if (!zoneLogin.contains(e.target)) {
      menuProfil.style.display = 'none';
    }
  });

  majAffichage();
  zoneLogin.append(btnProfil, menuProfil);
  header.append(zoneLogin);
}

// --- Wishlist sans base de données (localStorage) ---
let wishlist = JSON.parse(localStorage.getItem('nextplay_wishlist') || '[]');

document.querySelectorAll('.cartes').forEach(carte => {
  const titre = carte.querySelector('h3')?.textContent.trim();
  const boutonVoir = carte.querySelector('.bouton-voir');
  if (!titre || !boutonVoir) return;

  // Petit conteneur pour aligner "Voir plus" et le cœur
  const ligneActions = document.createElement('div');
  ligneActions.style.display = 'flex';
  ligneActions.style.justifyContent = 'space-between';
  ligneActions.style.alignItems = 'center';
  ligneActions.style.marginTop = 'auto';

  boutonVoir.style.marginTop = '0';
  boutonVoir.before(ligneActions);
  ligneActions.append(boutonVoir);

  const btnCoeur = document.createElement('button');
  btnCoeur.type = 'button';
  btnCoeur.ariaLabel = 'Ajouter à la wishlist';
  btnCoeur.style.border = '0';
  btnCoeur.style.background = 'transparent';
  btnCoeur.style.fontSize = '1.4rem';
  btnCoeur.style.cursor = 'pointer';
  btnCoeur.style.transition = 'transform 0.15s';

  const majCoeur = () => {
    btnCoeur.textContent = wishlist.includes(titre) ? '❤️' : '🤍';
  };

  btnCoeur.addEventListener('click', () => {
    if (wishlist.includes(titre)) {
      wishlist = wishlist.filter(j => j !== titre);
    } else {
      wishlist.push(titre);
    }
    localStorage.setItem('nextplay_wishlist', JSON.stringify(wishlist));
    majCoeur();

    btnCoeur.style.transform = 'scale(1.3)';
    setTimeout(() => (btnCoeur.style.transform = ''), 160);
  });

  majCoeur();
  ligneActions.append(btnCoeur);
});