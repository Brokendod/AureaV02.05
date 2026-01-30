# 🌟 Aurea - Moteur Astrologique Complet

## Vue d'ensemble

Aurea est une PWA d'astrologie "pour sceptiques" avec un moteur astrologique professionnel calculant des thèmes nataux complets et personnalisés.

## 🎯 Fonctionnalités du Moteur Astrologique

### Calculs Astronomiques Précis

| Planète | Méthode | Précision |
|---------|---------|-----------|
| ☉ Soleil | Équation du centre complète | ~99% |
| ☽ Lune | 6 termes harmoniques | ~95% |
| ☿ Mercure | Formule simplifiée | ~90% |
| ♀ Vénus | Formule simplifiée | ~90% |
| ♂ Mars | Formule simplifiée | ~90% |
| ♃ Jupiter | Éphémérides 1940-2030 | 100% |
| ♄ Saturne | Éphémérides 1940-2030 | 100% |
| ♅ Uranus | Éphémérides 1940-2030 | 100% |
| ♆ Neptune | Éphémérides 1940-2030 | 100% |
| ♇ Pluton | Éphémérides 1940-2030 | 100% |
| ⬆ Ascendant | Formule trigonométrique | ~95% |

### Thème Natal Complet

```typescript
interface NatalChartData {
  sun: PlanetPosition;           // Soleil
  moon: PlanetPosition;          // Lune  
  rising: PlanetPosition;        // Ascendant
  planets: Record<Planet, PlanetPosition>;  // 10 planètes
  houses: Record<House, { sign, degree }>;  // 12 maisons
  aspects: Aspect[];             // Aspects majeurs
  elements: { fire, earth, air, water };    // Balance éléments
  modalities: { cardinal, fixed, mutable }; // Balance modalités
  dominantElement: 'Fire' | 'Earth' | 'Air' | 'Water';
  dominantModality: 'Cardinal' | 'Fixed' | 'Mutable';
  dominantPlanet: Planet;
}
```

### Aspects Détectés

- ☌ Conjonction (0° ±8°)
- ☍ Opposition (180° ±8°)
- △ Trigone (120° ±8°)
- □ Carré (90° ±7°)
- ⚹ Sextile (60° ±6°)

### Système de Maisons

Système Equal House (30° par maison à partir de l'Ascendant)

## 📁 Structure des Fichiers

```
lib/
├── astro.ts              # Moteur astrologique principal (~800 lignes)
│   ├── Types & Constants
│   ├── Éphémérides planétaires 1940-2030
│   ├── Fonctions de calcul astronomique
│   ├── API principale (calculateNatalChart)
│   └── Fonctions d'interprétation
│
├── user-profile.ts       # Gestion profil utilisateur (~600 lignes)
│   ├── Types UserProfile, BirthData
│   ├── Base de données 80+ villes mondiales
│   ├── CRUD profil (localStorage)
│   ├── Génération insights quotidiens
│   └── Calcul compatibilité
│
├── interpretations.ts    # Interprétations détaillées
└── transit-utils.ts      # Utilitaires transits

app/
├── page.tsx              # Landing page
├── login/page.tsx        # Authentification
├── onboarding/page.tsx   # Collecte données naissance (4 étapes)
├── home/page.tsx         # Dashboard avec insights personnalisés
├── chart/page.tsx        # Thème natal complet interactif
├── journal/page.tsx      # Journal cosmique avec corrélations
└── settings/page.tsx     # Profil et paramètres
```

## 🚀 Installation & Lancement

```bash
# Installation des dépendances
npm install

# Lancement en développement
npm run dev

# Build production
npm run build
```

## 💡 Utilisation du Moteur

### Calcul d'un Thème Natal

```typescript
import { calculateNatalChart } from '@/lib/astro';

const chart = calculateNatalChart(
  new Date('1990-06-15'),  // Date de naissance
  '14:30',                  // Heure de naissance
  48.8566,                  // Latitude (Paris)
  2.3522                    // Longitude (Paris)
);

console.log(chart.sun);     // { sign: 'Gemini', degree: 24 }
console.log(chart.moon);    // { sign: 'Scorpio', degree: 12 }
console.log(chart.rising);  // { sign: 'Libra', degree: 8 }
```

### Transits Actuels

```typescript
import { getCurrentTransits } from '@/lib/astro';

const transits = getCurrentTransits();
console.log(transits.Moon);  // Position actuelle de la Lune
```

### Création d'un Profil Utilisateur

```typescript
import { createUserProfile, saveUserProfile } from '@/lib/user-profile';

const profile = createUserProfile(
  'Marie',
  '1990-06-15',
  '14:30',
  'Paris, France'
);

saveUserProfile(profile);
// Le thème natal complet est calculé automatiquement
```

### Génération d'Insights Personnalisés

```typescript
import { generateDailyInsight } from '@/lib/user-profile';

const insight = generateDailyInsight(profile);
console.log(insight.title);    // "☽ Active ton Soleil"
console.log(insight.message);  // Message personnalisé
console.log(insight.tip);      // Conseil du jour
console.log(insight.mood);     // 'excellent' | 'favorable' | 'neutral' | 'challenging'
```

## 🗄️ Stockage des Données

### localStorage (MVP)

| Clé | Contenu |
|-----|---------|
| `aurea_user_profile` | Profil complet + thème natal |
| `aurea_journal_entries` | Historique check-ins |
| `aurea_streak_data` | Données streak |

### Migration Supabase (Futur)

Le code est préparé pour migrer vers Supabase :
- `lib/supabase.ts` contient le client
- Schéma DB documenté dans AUREA_RECAP_COMPLET.md

## 🎨 Design System

| Variable | Valeur | Usage |
|----------|--------|-------|
| `aurea-gold` | #D4AF37 | Accent principal |
| `aurea-navy` | #1A1A2E | Fond sombre, texte |
| `aurea-cream` | #FAF9F6 | Fond clair |
| `aurea-charcoal` | #2D3436 | Texte secondaire |

## 📊 Modèle Économique

### Free Tier
- Big Three (Soleil, Lune, Ascendant)
- Insight quotidien basique
- 3 check-ins/semaine
- Historique 7 jours

### Premium (9,99€/mois ou 59€/an)
- Thème natal complet (10 planètes + 12 maisons)
- Insights IA personnalisés
- Journal illimité
- Pattern detection avancé
- Alertes transits

## 🔮 Roadmap Technique

### Phase 1 ✅ (Complété)
- [x] Moteur astrologique complet
- [x] Système de profil utilisateur
- [x] Onboarding avec sélection ville
- [x] Page Chart interactive complète
- [x] Insights personnalisés quotidiens
- [x] Journal avec corrélations lunaires

### Phase 2 (À faire)
- [ ] Intégration Supabase (auth + DB)
- [ ] Intégration Stripe (paiements)
- [ ] Intégration Claude API (insights IA)
- [ ] Notifications push
- [ ] Mode hors-ligne complet

### Phase 3 (Futur)
- [ ] Compatibilité entre profils
- [ ] Prédictions transits majeurs
- [ ] Export PDF du thème
- [ ] Partage social

## 🧪 Tests Recommandés

```typescript
// Test calcul Soleil
const sunTest = getSunSign(new Date('1990-03-21')); // Devrait être Aries
const sunTest2 = getSunSign(new Date('1990-04-20')); // Devrait être Taurus

// Test calcul Lune (approximatif)
const moonTest = getMoonSign(new Date('1990-06-15'), '12:00');

// Test Ascendant Paris
const risingTest = getRisingSign(
  new Date('1990-06-15'), 
  '06:00',  // Lever du soleil = Ascendant ~ Soleil
  48.8566, 
  2.3522
);
```

## 📝 Notes Importantes

1. **Précision** : Le moteur est suffisant pour un MVP (~90% précision). Pour une précision professionnelle, utiliser Swiss Ephemeris.

2. **Dates supportées** : 1940-2030 pour les planètes lentes (éphémérides)

3. **Système de maisons** : Equal House (simplifié). Placidus/Koch peuvent être ajoutés.

4. **Rétrogradations** : Non détectées actuellement. Ajoutables si nécessaire.

5. **Points additionnels** : Nœuds lunaires, Chiron, Lilith peuvent être ajoutés.

---

**Version** : 1.0.0  
**Dernière mise à jour** : Janvier 2026  
**Auteur** : Aurea Team
