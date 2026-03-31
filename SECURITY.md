# 🔒 SECURITY.md - Politique de Sécurité

## Signaler une vulnérabilité

Si vous découvrez une vulnérabilité de sécurité, **veuillez NE PAS la signaler publiquement**.

Envoyez un email à: [contact@permisconceptparis.fr] avec les détails.

---

## Bonnes Pratiques de Sécurité

### 1. Secrets Management

**❌ À NE PAS FAIRE:**
- Commiter des fichiers `.env` (contenant des clés API)
- Publier des tokens d'accès sur GitHub
- Inclure des mots de passe en plain text

**✅ À FAIRE:**
- Utiliser `.env.local` (non commitée) pour le développement
- Utiliser `.env.example` comme template
- Stocker les secrets sur la plateforme d'hébergement (Vercel, Netlify, etc.)

```bash
# Fichiers de sécurité IGNORÉS par git
.env
.env.local
.env.*.local
.secrets
*.pem
*.key
```

### 2. Dépendances

**Vérifier régulièrement les vulnérabilités:**

```bash
# Auditer les dépendances
npm audit

# Corriger les vulnérabilités
npm audit fix

# Mettre à jour les packages
npm outdated
npm update
```

### 3. Code Sécurisé

#### Prévention XSS (Cross-Site Scripting)
- React échappe automatiquement le HTML par défaut ✓
- Éviter `dangerouslySetInnerHTML`
- Valider les entrées utilisateur

#### CSRF (Cross-Site Request Forgery)
- Les formulaires incluent validation client
- Ajouter tokens CSRF si backend requis

#### Injection SQL
- N'applicable pas pour frontend React
- Si backend: toujours utiliser parameterized queries

#### Contenu de Sécurité
```javascript
// React Helmet gère les meta tags
// En-têtes de sécurité recommandés pour le serveur:
// Strict-Transport-Security: max-age=31536000; includeSubDomains
// X-Content-Type-Options: nosniff
// X-Frame-Options: DENY
// X-XSS-Protection: 1; mode=block
// Content-Security-Policy: default-src 'self'
```

### 4. Données de l'Utilisateur

Déclaration de politique de confidentialité:
- ✓ Données collectées via formulaire (nom, email, téléphone)
- ✓ Stockage sécurisé via formulaire service
- ✓ Conformité RGPD
- ✓ Pas de tracking invasif

**Conditions d'utilisation:**
```
Le site Permis Concept collecte:
- Nom complet
- Email
- Numéro de téléphone
- Sélection de formation
- Message (optionnel)

Ces données sont utilisées UNIQUEMENT pour:
1. Répondre à votre demande
2. Vous contacter pour les consultations
3. Améliorer nos services

Conservation: 12 mois après la demande
Droit d'accès/suppression: Contactez-nous
```

### 5. Production

**Avant déploiement:**

- [ ] Auditer les dépendances: `npm audit`
- [ ] Build produit: `npm run build`
- [ ] Vérifier pas de secrets en `.env`
- [ ] Tester formulaires avec données fictives
- [ ] Vérifier HTTPS activé
- [ ] Configurer CSP headers
- [ ] Ajouter robots.txt et sitemap.xml
- [ ] Tester sur lighthouse (score 90+)

### 6. Déploiement Sécurisé

#### Avec Vercel (Recommandé)
```bash
# Vercel gère automatiquement:
# ✓ HTTPS/SSL
# ✓ Build optimisé
# ✓ CDN global
# ✓ Environnement variables chiffré
```

**Configuration Vercel:** 
Ajouter variables d'environnement dans "Settings → Environment Variables"

#### Avec Netlify
```bash
# Variables d'environnement: 
# Settings → Build & deploy → Environment
```

#### Avec serveur personnel
- [ ] Configurer HTTPS (Let's Encrypt → certbot)
- [ ] WAF (Web Application Firewall)
- [ ] Rate limiting
- [ ] CORS configuré correctement
- [ ] Compression gzip activée

### 7. Monitoring & Logging

**Recommandé:**
- Google Lighthouse: Vérifier régulièrement (score 90+)
- Sentry (erreurs frontend): https://sentry.io
- Google Analytics: Engagement tracking

```javascript
// Dans production, implémenter error tracking:
// window.addEventListener('error', (e) => {
//   // Envoyer à service comme Sentry
//   Sentry.captureException(e);
// });
```

### 8. Mise à Jour de Sécurité

**Checker régulièrement:**

```bash
# Vérifier les packages obsolètes
npm outdated

# Vérifier les vulnérabilités
npm audit

# Mettre à jour les corrections
npm audit fix
```

**Calendrier suggéré:**
- Chaque semaine: `npm audit`
- Chaque mois: `npm update`
- Chaque trimestre: révision complète

### 9. Conformité & Légale

#### RGPD (France)
- ✓ Formulaire de contact collecte données
- ✓ Consentement explicite requis
- ✓ Politique de confidentialité accessible
- [ ] CGU (Conditions Générales d'Utilisation)
- [ ] Mentions légales

#### CNIL
Page à créer: `/mentions-legales` contenant:
- Raison sociale
- SIRET
- Téléphone
- Email
- Adresse
- Responsable traitement données
- Responsable publication

### 10. Checklist CI/CD

Si vous ajoutez GitHub Actions:

```yaml
name: Security Check
on: [push, pull_request]
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm audit --audit-level=moderate
      - run: npm run lint
      - run: npm run build
```

---

## 🚨 Incidents de Sécurité

Si vous découvrez une faille:

1. **NE PAS** la commiter ou la pusher
2. **NE PAS** la signaler publiquement
3. **CONTACTER** l'administrateur directement
4. **FOURNIR** PoC si possible

---

## Ressources

- **OWASP Top 10**: https://owasp.org/www-project-top-ten/
- **Node.js Security Best Practices**: https://nodejs.org/en/docs/guides/security/
- **React Security**: https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml
- **npm Security**: https://docs.npmjs.com/cli/v8/commands/npm-audit

---

**Dernière mise à jour:** 31 mars 2026
**Version:** 1.0
