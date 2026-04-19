# CLAUDE.md — Un Dev Landais

Behavioral guidelines for Claude Code on this project.

---

## 1. Think Before Coding

Before implementing:

- State assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so.

**Project specifics:**

- Ce site est une vitrine professionnelle statique (HTML/CSS/JS vanilla).
- Pas de build tool, pas de bundler — tout doit fonctionner en ouvrant `index.html` directement.
- Le formulaire de contact pointe vers un faux endpoint pour l'instant. Avant d'intégrer un service réel (Formspree, Resend, etc.), demander lequel est préféré.

---

## 2. Simplicity First

- Stack volontairement simple : HTML sémantique + CSS custom properties + JS vanilla.
- Pas de frameworks (React, Vue) sauf si l'utilisateur le demande explicitement.
- Pas de dépendances npm. Pas de `package.json`.
- Les polices Google Fonts sont chargées via CDN — ne pas les bundler localement sauf demande.

---

## 3. Surgical Changes

- Ne pas refactorer le CSS existant sauf si la tâche le requiert.
- Le système de design repose sur les custom properties dans `:root` de `styles.css` — les modifier impacte tout le site.
- `script.js` est intentionnellement sans modules ES. Ne pas introduire d'`import/export` sans raison.

---

## 4. Design System

Palette de couleurs principale :
- `--color-green` : #2D6A4F (vert principal, CTAs)
- `--color-green-dark` : #1B4332 (hover states)
- `--color-green-light` : #74C69D (accents, textes sur fond sombre)
- `--color-sand` : #F5F0E8 (section de fond claire)
- `--color-dark` : #111827 (sections sombres)

Typographie :
- `Inter` pour le corps de texte
- `Playfair Display` pour les titres (`h1`, `h2`, `.hero__title`, `.contact__title`)

---

## 5. SEO & Performance

- Les balises `<meta>` dans `<head>` sont à garder à jour si le contenu change.
- Les images ajoutées doivent avoir un attribut `alt` descriptif.
- Préférer les SVG inline aux images raster pour les icônes.
- Les polices sont chargées avec `preconnect` — ne pas supprimer ces balises.

---

## 6. Contenu & Tonalité

- Contenu UI : **français**, ton humain et orienté client.
- Code, variables, commits : **anglais**.
- Tonalité : professionnelle mais chaleureuse, jamais corporate-froide.
- Positionnement clé : "solutionneur de problèmes numériques", pas juste "développeur".

---

## 7. Commits

Format conventional commits :
- `feat(hero): add animated badge`
- `fix(form): validate email before submit`
- `style(services): adjust card padding on mobile`
- `content(projects): update project descriptions`
