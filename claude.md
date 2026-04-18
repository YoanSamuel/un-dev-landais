# CLAUDE.md —Un dev landais

Behavioral guidelines + project-specific instructions for Claude Code on this project.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

---

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

**Un dev Landais specifics:**
- Toujours vérifier si une feature touche le flow de paiement Stripe Connect avant d'implémenter. En cas de doute, demander.
- Les règles métier (commission, annulation, validation chef) sont la source de vérité. Ne jamais les contourner ou les simplifier sans demander.
- Si un choix impacte le modèle de données Prisma, le dire avant de coder — les migrations sont coûteuses.

---

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify

---

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

**Petit Chef specifics:**
- Ne jamais modifier le schéma Prisma sans que ce soit explicitement demandé ou nécessaire pour la tâche en cours.
- Ne pas toucher aux composants shadcn/ui déjà configurés sauf si la tâche le requiert.
- Les fichiers dans `src/lib/` (db, stripe, email, auth config) sont des fondations — modifications uniquement si la tâche le justifie.

---

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write Zod schema, test with invalid inputs, verify error messages"
- "Fix the bug" → "Reproduce it, write a test, make it pass"
- "Add a page" → "Page renders, data loads, responsive on mobile, navigation works"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.


### Commits
Format conventional commits :
- `feat(booking): add reservation flow`
- `fix(auth): handle expired sessions`
- `chore(prisma): add migration for reviews`
- `style(landing): responsive hero section`

### Langue
- Code, noms de variables, commentaires : **anglais**
- Contenu UI visible par l'utilisateur : **français**
- Messages de commit : **anglais**

---

## 6. Pièges à éviter

- **Ne pas hardcoder le taux de commission.** Toujours lire depuis la config/DB.
- **Ne pas exposer les données Stripe** (clés, IDs de paiement) côté client.
- **Ne pas oublier les checks de rôle.** Un client ne doit jamais accéder aux routes chef, et inversement.
- **Ne pas fetch des données côté client quand un Server Component suffit.**
- **Ne pas créer de composant wrapper inutile.** Si shadcn/ui fait le job, l'utiliser directement.
- **Ne pas ignorer les états de chargement et d'erreur.** Chaque page/composant async doit avoir un loading.tsx et error.tsx (ou Suspense/ErrorBoundary).

---

**Ces guidelines fonctionnent si :** les diffs sont propres et ciblés, pas de refactoring surprise, les questions arrivent avant l'implémentation (pas après les erreurs), et chaque PR peut se résumer en une phrase.