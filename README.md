# 11 Parfumerie Styler — Static Mobile-First E‑commerce

Site statique multi-pages (HTML/CSS/JS) inspiré d'une UI mobile luxe.

Fichiers principaux à la racine:
- `index.html`, `shop.html`, `category.html`, `product.html`, `cart.html`, `checkout.html`
- `styles.css`, `scripts.js`, `data.js`

Tester localement: ouvrir `index.html` dans un navigateur (mobile view recommandé).

Fonctionnalités:
- Catalogue dynamique via `data.js`
- Panier et wishlist en `localStorage`
- Checkout via WhatsApp (redirection vers `https://wa.me/2250151288805` avec message formaté)
- Design mobile-first, couleurs et polices demandées

Remarques:
- Ce projet est livré sans build system (pas de Next.js). J'ai utilisé Tailwind CDN pour accélérer le style et du JS vanille pour les interactions, afin de respecter votre contrainte de ne pas créer de sous-dossiers.
