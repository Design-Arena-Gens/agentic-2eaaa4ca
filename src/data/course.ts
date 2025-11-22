export interface CourseSection {
  id: number;
  anchor: string;
  title: string;
  duration: number;
  goals: string[];
  outline: string[];
  speakerNotes: string[];
  liveDemo?: {
    title: string;
    steps: string[];
    commands?: {
      label: string;
      lines: string[];
    }[];
  };
}

export const courseMeta = {
  title: "Virtual LAN (VLAN) - Cours Magistral 2h",
  targetAudience:
    "Étudiants de Bachelor Réseaux & télécoms (Niveau L2/L3) ou professionnels en reconversion réseau.",
  prerequisites: [
    "Compréhension du modèle TCP/IP et des couches OSI 1 à 3",
    "Bases de configuration d'équipements réseau (Cisco IOS ou équivalent)",
    "Notions de segmentation réseau et adressage IPv4",
  ],
  learningOutcomes: [
    "Expliquer le rôle des VLAN dans la segmentation logique d'un réseau Ethernet",
    "Configurer des VLANs, ports d'accès, trunk 802.1Q et routage inter-VLAN",
    "Justifier des choix d'architecture VLAN pour différentes typologies d'entreprise",
    "Identifier et corriger les principaux incidents liés aux VLAN (mauvais VLAN, trunk down, VTP, etc.)",
  ],
  totalDuration: 120,
};

export const courseSections: CourseSection[] = [
  {
    id: 1,
    anchor: "introduction",
    title: "Mise en situation & objectifs",
    duration: 10,
    goals: [
      "Contextualiser le besoin de VLAN dans les réseaux modernes",
      "Présenter le plan de séance et la progression pédagogique",
    ],
    outline: [
      "Scénario d'entreprise multi-services et croissance du réseau",
      "Limites d'un réseau à diffusion unique (broadcast domain)",
      "Rappel des objectifs pédagogiques et compétences visées",
    ],
    speakerNotes: [
      "Illustrer avec un exemple concret : campus de 3 bâtiments, services Finance/RH/Production.",
      "Mentionner l'évolution des besoins (sécurité, performance, flexibilité).",
      "Positionner la séance dans le cursus global (sécurité L2, ingénierie LAN).",
    ],
  },
  {
    id: 2,
    anchor: "basics",
    title: "Rappels Ethernet & motivations",
    duration: 15,
    goals: [
      "Solidifier les concepts de domaines de broadcast/collision",
      "Comprendre les motivations techniques et organisationnelles des VLAN",
    ],
    outline: [
      "Fonctionnement d'un switch non segmenté (MAC learning, flooding, broadcasts)",
      "Problématiques : tempêtes de broadcast, sécurité, mobilité des utilisateurs",
      "Segmentation physique vs segmentation logique",
    ],
    speakerNotes: [
      "Utiliser un schéma simple pour montrer la diffusion d'une trame ARP.",
      "Insister sur les coûts de recâblage en comparaison d'une segmentation logique.",
      "Préparer la transition vers la notion de VLAN comme 'étiquette' logique.",
    ],
  },
  {
    id: 3,
    anchor: "concepts",
    title: "Concepts fondamentaux des VLAN",
    duration: 20,
    goals: [
      "Définir VLAN ID, port d'accès, port trunk et VLAN natif",
      "Expliquer la table MAC multi-VLAN et le balisage 802.1Q",
    ],
    outline: [
      "Terminologie : VLAN tag (VID), PVID, VLAN natif, VLAN de management",
      "Standard IEEE 802.1Q : format d'étiquette, champs PCP/DEI/VID",
      "Table CAM par VLAN et notion de broadcast domain logique",
      "Propagation des VLANs : VTP, 802.1ad (Q-in-Q) en mention rapide",
    ],
    speakerNotes: [
      "Montrer la trame Ethernet taguée dans un encart visuel.",
      "Mettre en avant le rôle du VLAN 1 et les bonnes pratiques de le changer.",
      "Expliquer la cohabitation de VLANs multiples sur un seul lien physique.",
    ],
  },
  {
    id: 4,
    anchor: "trunking",
    title: "Trunking & protocoles associés",
    duration: 15,
    goals: [
      "Mettre en œuvre un trunk 802.1Q entre commutateurs",
      "Différencier les modes statiques et dynamiques (DTP)",
    ],
    outline: [
      "Mode access vs mode trunk vs mode hybride",
      "Encapsulation 802.1Q, VLAN natif et risques (double tagging)",
      "Protocoles de gestion : DTP, VTP (rappels, modes server/client/transparent)",
      "Recommandations : pruning, liste de VLAN autorisés, native VLAN tagging",
    ],
    speakerNotes: [
      "Soulever les vulnérabilités liées au VLAN natif non tagué.",
      "Mentionner les comportements spécifiques selon les constructeurs (Cisco, HP, Aruba).",
    ],
  },
  {
    id: 5,
    anchor: "configurations",
    title: "Configuration pratique (Cisco & Linux)",
    duration: 25,
    goals: [
      "Configurer VLANs, ports d'accès et trunk sur Cisco IOS",
      "Mettre en œuvre le routage inter-VLAN via router-on-a-stick et switch L3",
      "Illustrer la création de sous-interfaces VLAN sur Linux",
    ],
    outline: [
      "Création de VLANs, affectation de ports, vérifications (show vlan brief)",
      "Trunk 802.1Q, allowed VLANs, vérifications (show interfaces trunk)",
      "Router-on-a-stick : sous-interfaces, encapsulation dot1q, SVI",
      "Switch L3 : VLAN interface, ip routing, DHCP relay",
      "Linux : ip link add link eth0 name eth0.10 type vlan id 10, Netplan/NMCLI",
    ],
    speakerNotes: [
      "Démontrer la différence entre SVI sur switch L3 et sous-interfaces sur routeur.",
      "Préparer des captures d'écran ou extraits de CLI pour l'annexe PDF.",
    ],
    liveDemo: {
      title: "Démo CLI – Création de VLANs et trunk",
      steps: [
        "Créer VLANs 10 (Finance), 20 (RH), 30 (Production).",
        "Affecter les ports FastEthernet0/1 et 0/2 respectivement aux VLANs 10 et 20.",
        "Configurer GigabitEthernet0/1 en trunk vers le cœur de réseau.",
      ],
      commands: [
        {
          label: "Cisco IOS",
          lines: [
            "conf t",
            "vlan 10",
            " name VLAN_FINANCE",
            "vlan 20",
            " name VLAN_RH",
            "vlan 30",
            " name VLAN_PROD",
            "interface range fa0/1 - 2",
            " switchport mode access",
            " switchport access vlan 10",
            "interface fa0/3",
            " switchport mode access",
            " switchport access vlan 20",
            "interface gi0/1",
            " switchport trunk encapsulation dot1q",
            " switchport mode trunk",
            " switchport trunk allowed vlan 10,20,30",
            "end",
            "wr mem",
          ],
        },
        {
          label: "Linux (Netplan)",
          lines: [
            "network:",
            "  version: 2",
            "  ethernets:",
            "    ens3:",
            "      dhcp4: no",
            "  vlans:",
            "    vlan10:",
            "      id: 10",
            "      link: ens3",
            "      addresses: [192.168.10.2/24]",
            "    vlan20:",
            "      id: 20",
            "      link: ens3",
            "      addresses: [192.168.20.2/24]",
          ],
        },
      ],
    },
  },
  {
    id: 6,
    anchor: "cases",
    title: "Cas d'usage & architectures de référence",
    duration: 20,
    goals: [
      "Relier les VLANs à des scénarios concrets d'entreprise",
      "Présenter au moins deux schémas réseau exploitables dans une présentation",
    ],
    outline: [
      "Campus à trois étages : VLAN par service + VLAN invités",
      "Usine connectée : séparation OT/IT, VLAN IoT, VLAN supervision",
      "Voix sur IP : VLAN VoIP, QoS (PCP 5), alimentation PoE",
      "Wi-Fi & VLAN dynamiques via 802.1X et RADIUS",
    ],
    speakerNotes: [
      "Mettre l'accent sur la modularité : un VLAN par service critique.",
      "Évoquer la mutualisation des VLANs sur le backbone fibre via trunks LACP.",
    ],
  },
  {
    id: 7,
    anchor: "security",
    title: "Sécurité & bonnes pratiques",
    duration: 10,
    goals: [
      "Identifier les vecteurs d'attaque L2 liés aux VLANs",
      "Appliquer les bonnes pratiques de durcissement des ports",
    ],
    outline: [
      "Attaques : VLAN hopping (double tagging, switch spoofing)",
      "Contrôles : désactiver DTP, fixer le VLAN natif, activer BPDU Guard/PortFast",
      "Storm control, private VLAN (mention), 802.1X/MAB pour contrôle d'accès",
    ],
    speakerNotes: [
      "Illustrer par un incident réel ou un exercice : port trunk laissé en mode auto.",
      "Rappeler que le VLAN ne remplace pas les ACL ni les pare-feu.",
    ],
  },
  {
    id: 8,
    anchor: "troubleshooting",
    title: "Dépannage & synthèse",
    duration: 5,
    goals: [
      "Fournir une checklist de diagnostic rapide",
      "Clore la séance en rappelant les points clés et devoirs",
    ],
    outline: [
      "Checklist : vérifier VLAN ID, port mode, trunk allowed, SVI up/up",
      "Commandes clés : show vlan, show interface status, show cdp neighbors",
      "Synthèse des messages clés et ressources complémentaires",
      "Annonce des activités post-cours (TP, lecture, quiz)",
    ],
    speakerNotes: [
      "Proposer un mini-cas de troubleshooting pour la prochaine séance de TD.",
      "Inviter les étudiants à préparer une topologie Packet Tracer.",
    ],
  },
];

export const macroAgenda = [
  {
    label: "Introduction & rappels",
    duration: 25,
    items: ["Contexte", "Problématique broadcast", "Objectifs du cours"],
  },
  {
    label: "Concepts & trunking",
    duration: 35,
    items: ["Terminologie", "802.1Q", "Modes de ports"],
  },
  {
    label: "Configurations & démo",
    duration: 25,
    items: ["Cisco IOS", "Router-on-a-stick", "Linux VLAN"],
  },
  {
    label: "Études de cas",
    duration: 20,
    items: ["Campus", "Usine", "VoIP"],
  },
  {
    label: "Sécurité & conclusion",
    duration: 15,
    items: ["Bonnes pratiques", "Checklist", "Ressources"],
  },
];

export const keyResources = [
  {
    title: "IEEE 802.1Q-2018",
    description:
      "Standard officiel définissant le VLAN tagging, PCP, DEI et les mécanismes de bridging.",
    url: "https://standards.ieee.org/standard/802_1Q-2018.html",
  },
  {
    title: "Cisco Catalyst VLAN Configuration Guide",
    description:
      "Guide de référence sur la configuration des VLANs, trunk, VTP et sécurisation des ports.",
    url: "https://www.cisco.com/c/en/us/support/docs/lan-switching/vlan/10023-3.html",
  },
  {
    title: "Linux VLAN (ip link) Documentation",
    description:
      "Documentation officielle pour créer et gérer des interfaces VLAN sous Linux.",
    url: "https://www.kernel.org/doc/Documentation/networking/vlan.txt",
  },
  {
    title: "RFC 5517 - Private VLAN Extension",
    description:
      "Extension des VLANs pour isoler des ports tout en partageant un VLAN parent.",
    url: "https://www.rfc-editor.org/rfc/rfc5517",
  },
];

export const printableTakeaways = [
  {
    title: "Règles d'or VLAN",
    points: [
      "Attribuer un VLAN par rôle métier ou niveau de sensibilité.",
      "Documenter systématiquement les VLANs (ID, nom, passerelle, ACL).",
      "Limiter les VLANs autorisés sur chaque trunk au strict nécessaire.",
      "Changer le VLAN natif par défaut et le taguer sur les trunks.",
      "Automatiser les vérifications via scripts ou sondes SNMP (operstatus des SVI).",
    ],
  },
  {
    title: "Checklist dépannage",
    points: [
      "Port en err-disabled ? Vérifier port-security/BPDU guard.",
      "Mode trunk négocié ? Forcer en 'switchport mode trunk' si besoin.",
      "Adresse IP de l'hôte cohérente avec la passerelle du VLAN ?",
      "SVI up/up et VLAN présent dans la base de VLAN ?",
      "Routage inter-VLAN actif (ip routing / routes statiques / ACL)",
    ],
  },
];

