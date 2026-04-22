# 🛋️ Paul Ramet — Portfolio 3D Interactif

> Une chambre cozy en 3D avec 7 objets cliquables — built with React Three Fiber

---

## ⚡ Démarrage rapide

```bash
# 1. Extraire l'archive
tar -xzf portfolio-src.tar.gz
cd portfolio

# 2. Installer les dépendances (~60s)
npm install

# 3. Lancer en développement
npm run dev
```

Ouvre ensuite **http://localhost:5173/portfolio/** dans ton navigateur.

---

## 📦 Toutes les commandes

| Commande | Description |
|---|---|
| `npm install` | Installe toutes les dépendances |
| `npm run dev` | Lance le serveur de dev avec hot-reload |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Preview du build de production en local |
| `npm run deploy` | Build + déploiement sur GitHub Pages |

---

## 🚀 Déploiement GitHub Pages (étape par étape)

### 1. Créer le repo GitHub

```bash
# Dans le dossier du projet
git init
git add .
git commit -m "feat: initial portfolio 3D"
git branch -M main
git remote add origin https://github.com/DaTerXis/portfolio.git
git push -u origin main
```

### 2. Vérifier la config Vite

Dans `vite.config.js`, la ligne `base` doit correspondre au nom de ton repo :

```js
// Si ton repo s'appelle "portfolio"
base: '/portfolio/'

// Si ton repo s'appelle "mon-portfolio"
base: '/mon-portfolio/'
```

### 3. Déployer

```bash
npm run deploy
```

Cette commande build le projet et pousse le dossier `dist/` sur la branche `gh-pages`.

### 4. Activer GitHub Pages

1. Va sur ton repo GitHub → **Settings** → **Pages**
2. Source : **Deploy from a branch**
3. Branch : **gh-pages** / root
4. Clique **Save**

Ton site sera en ligne sur : `https://DaTerXis.github.io/portfolio/`

---

## ✏️ Personnaliser le contenu

**Un seul fichier à modifier : `src/data/projects.js`**

Il contient 5 sections :

```
PROJECTS    → les 6 projets (descriptions, tags, liens GitHub, couleurs)
PERSONAL    → tes infos (nom, email, photo, LinkedIn, phrase d'accroche)
SKILLS      → tes compétences techniques et soft skills
LEARNING    → ta réflexion sur ton apprentissage (obligatoire Epitech)
EXPERIENCES → expériences hors école (Hub, assos, hobbies)
```

---

## 🖼️ Assets à ajouter dans `public/`

Dépose ces fichiers **avant de builder** :

```
public/
├── photo.jpg       ← ta photo de profil (format carré recommandé, ~400×400px)
├── cv.pdf          ← ton CV (Ramet_Paul_CV.pdf renommé en cv.pdf)
├── og-image.jpg    ← aperçu réseaux sociaux (1200×630px)
└── favicon.svg     ← déjà présent ✅
```

---

## 📁 Structure du projet

```
portfolio/
├── public/
│   ├── photo.jpg          ← ta photo
│   ├── cv.pdf             ← ton CV
│   └── favicon.svg
│
├── src/
│   ├── data/
│   │   └── projects.js    ⭐ TOUTES TES DONNÉES ICI
│   │
│   ├── scene/             → tout ce qui est 3D
│   │   ├── Scene3D.jsx    → canvas principal + OrbitControls
│   │   ├── Lights.jsx     → éclairage chaud (lampe, soleil, ambiance)
│   │   ├── Camera.jsx     → contrôle caméra avec GSAP
│   │   └── objects/
│   │       ├── InteractiveObject.jsx  → HOC hover/clic/bounce
│   │       └── RoomObjects.jsx        → chambre + 7 objets 3D
│   │
│   ├── ui/                → les panels (modales) en 2D
│   │   ├── Modal.jsx           → wrapper modal réutilisable
│   │   ├── PanelManager.jsx    → routeur de panels
│   │   ├── ProjectPanel.jsx    → panel générique pour les 6 projets
│   │   └── LaptopPanel.jsx     → panel À propos / Contact (5 onglets)
│   │
│   ├── components/
│   │   ├── atoms/
│   │   │   ├── Nav2D.jsx          → menu de navigation flottant
│   │   │   └── LoadingScreen.jsx  → écran de chargement animé
│   │   └── MobilePortfolio.jsx    → version 2D scroll pour mobile
│   │
│   ├── hooks/
│   │   └── useMobile.js    → détecte si l'écran est < 768px
│   │
│   ├── store/
│   │   └── useStore.js     → état global Zustand (panel actif, hover…)
│   │
│   ├── App.jsx             → composant racine
│   ├── main.jsx            → point d'entrée React
│   └── index.css           → Tailwind + styles globaux
│
├── index.html              → balises SEO, meta OG, polices Google
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── .gitignore
```

---

## 🗺️ Mapping objets 3D → projets

| Objet 3D | Panneau ouvert |
|---|---|
| 🔒 Cadenas (sur la porte gauche) | Cybersécurité Web |
| 📅 Calendrier (au-dessus du bureau) | E-Todo |
| 🌱 Plante (sur le bureau) | Hackathon |
| 🎨 Tableau (mur du fond) | Social-média design |
| 🛒 Chips (bord du bureau) | Next-Buy |
| 📖 Livre Alice (étagère) | Projet Alice |
| 💻 Laptop (sur le bureau) | À propos + Contact |

---

## 📬 Activer le formulaire de contact (EmailJS)

Le formulaire simule l'envoi par défaut. Pour l'activer vraiment :

```bash
npm install @emailjs/browser
```

Dans `src/ui/LaptopPanel.jsx`, remplace le bloc `handleSubmit` :

```js
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('sending')
  try {
    await emailjs.send(
      'TON_SERVICE_ID',    // EmailJS → Email Services
      'TON_TEMPLATE_ID',  // EmailJS → Email Templates
      form,
      'TA_PUBLIC_KEY'     // EmailJS → Account → Public Key
    )
    setStatus('success')
  } catch {
    setStatus('error')
  }
}
```

Compte gratuit sur [emailjs.com](https://emailjs.com) — 200 emails/mois.

---

## 🏗️ Stack technique

| Technologie | Usage | Version |
|---|---|---|
| React | Framework UI | 18 |
| Vite | Bundler | 5 |
| Three.js | Moteur 3D | 0.167 |
| @react-three/fiber | React + Three.js | 8 |
| @react-three/drei | Helpers 3D | 9 |
| Framer Motion | Animations UI | 11 |
| GSAP | Animations caméra | 3 |
| Zustand | State management | 4 |
| TailwindCSS | Styles UI | 3 |

---

## 🔍 SEO & Lighthouse

Le fichier `index.html` contient déjà :
- Title + meta description optimisés
- Open Graph (Facebook, LinkedIn)
- Twitter Card
- Canonical URL
- Balises `lang`, `robots`, `author`

Pour un score Lighthouse parfait, pense à :
- Compresser `photo.jpg` en WebP (< 100 Ko)
- Ajouter `og-image.jpg` (1200×630px)
- Vérifier que la URL dans `index.html` correspond à ton vrai domaine GitHub Pages

---

## 🐛 Problèmes fréquents

**La page est blanche après `npm run dev`**
→ Vide le cache du navigateur (Ctrl+Shift+R)

**Le deploy plante**
→ Vérifie que `base` dans `vite.config.js` = `/nom-exact-du-repo/`

**La photo ne s'affiche pas**
→ Le fichier doit s'appeler exactement `photo.jpg` dans `public/`

**Les objets 3D ne répondent pas au clic**
→ Essaie de zoomer/dézoomer d'abord avec la molette, les OrbitControls peuvent capturer l'événement

---

*© 2025 Paul Ramet — Epitech Lyon*