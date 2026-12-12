import type { IconName } from '../components/icons/types';

export const featureIcons: IconName[] = ['users','mapHack','settings','userRound','streamProof','layers','compatWindows','shieldCheck','acqCheck'];

export const setupStepIcons: IconName[] = ['acqPackage', 'acqSettings', 'acqCheck'];

export const blogTagIcons: Record<string, IconName> = {
"Guías de compra": "tag",
"Funciones": "layers",
"Instalación": "settings",
"Herramientas": "settings",
"Actualizaciones": "refresh",
"Kaufberatung": "tag",
"Funktionen": "layers",
"Einrichtung": "settings",
"Hilfsprogramme": "settings",
"Updates": "refresh",
"Guides d’achat": "tag",
"Fonctions": "layers",
"Installation": "settings",
"Utilitaires": "settings",
"Mises à jour": "refresh",
  Guides: 'navBlog',
  Setup: 'settings',
  Features: 'layers',
  Updates: 'refresh',
  Troubleshooting: 'alert',
  'Buyer Guides': 'tag',
  'Anti-Cheat': 'shieldCheck',
  'Ban Help': 'alert',
  'Setup Guides': 'settings',
  Tools: 'settings',
  Comparisons: 'layers',
  Safety: 'shieldCheck',
};

/** Icon order matches `hero.statusPills` in each locale dictionary. */
/** Parallel to hero.statusPills; update both together if future game changes label order. */
export const heroStatusPillIcons: IconName[] = ['users','mapHack','settings','userRound','streamProof','layers','compatWindows','compatWindows','shieldCheck','shieldCheck','shieldCheck'];

export const heroStatIcons: IconName[] = ['layers','compatWindows','layers','streamProof'];

export const cheatTierIcons: Record<string, IconName> = {
  Lite: 'tierLite',
  Pro: 'tierPro',
  Elite: 'tierElite',
};

export const productCategoryIcons: Record<string, IconName> = {
  'Core product': 'coreProduct',
  'External suite': 'externalSuite',
  'DMA hardware': 'dmaHardware',
  'System utility': 'systemUtility',
  'Account recovery': 'accountRecovery',
  Cosmetic: 'cosmetic',
};

/** After-purchase timeline on product detail, one distinct icon per step */
export const productAcquisitionStepIcons: IconName[] = [
  'liveStatus',
  'acqPackage',
  'headphones',
  'acqCheck',
];

export const compatibilityIcons: IconName[] = ['compatWindows','compatPackage','layers','shieldCheck','shieldCheck','shieldCheck','shieldCheck'];
