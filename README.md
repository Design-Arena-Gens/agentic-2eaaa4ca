## Cours VLAN — Support magistral 2h

Application Next.js présentant un cours complet sur les VLAN
(concepts, configurations, études de cas et schémas réseau) prêt à être
converti en support de présentation (PowerPoint / PDF).

### Développement

```bash
npm install
npm run dev
```

Rendez-vous sur [http://localhost:3000](http://localhost:3000) pour
visualiser le support. Le contenu est structuré pour une séance
magistrale de 120 minutes et inclut :

- agenda macro par blocs pédagogiques ;
- cartes détaillées pour chaque segment du cours ;
- schémas réseau en SVG (VLAN, trunk, architecture campus) ;
- exemples de configuration Cisco et Linux ;
- fiches de synthèse prêtes à imprimer et ressources officielles.

### Production

```bash
npm run build
npm start
```

Déployable sur Vercel via `vercel deploy --prod`.
