import type { IconName } from '../components/icons/types';
import type { SiteLocale } from '../i18n/locales';
import { getSiteFaqs as getSiteFaqsForLocale } from './faq/locale';
import { isUtilityEnabled } from '../config/catalog';
import { applySiteTokens } from '../i18n/brandTokens';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'aim'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
  /** Utility slugs the answer talks about; the item is hidden when any of them is not sold. */
  requires?: string[];
}

export const siteFaqs: SiteFaqItem[] = [
  {
    "id": "status",
    "topic": "setup",
    "icon": "faqStatus",
    "q": "What does Among Us Cheats include?",
    "a": "The listed features are Player, Vent, Task, Body and a stream-proof overlay. Cloud DMA is required. Confirm the current controls and supported game build before purchasing."
  },
  {
    "id": "after-buy",
    "topic": "setup",
    "icon": "faqAfterBuy",
    "q": "What happens after I purchase?",
    "a": "Follow the delivery and installation instructions attached to your external checkout order. Have Cloud DMA and the required Windows settings ready before installation. Use the Support page if an order or setup step is unclear."
  },
  {
    "id": "ban-risk",
    "topic": "safety",
    "icon": "faqBanRisk",
    "q": "Does a stream-proof overlay prevent account penalties?",
    "a": "A stream-proof overlay describes capture behavior. It does not establish protection from account penalties or guarantee future compatibility. Review the game rules and current product documentation."
  },
  {
    "id": "platforms",
    "topic": "setup",
    "icon": "faqPlatforms",
    "q": "Which platforms are supported?",
    "a": "Windows 10 and Windows 11 are both supported. Support for mobile, consoles, macOS and Linux has not been confirmed for this product."
  },
  {
    "id": "license-move",
    "topic": "setup",
    "icon": "faqLicenseMove",
    "q": "Is Cloud DMA required?",
    "a": "Yes. Cloud DMA is required for the main Among Us product. Review its separate product page, dependencies and purchase requirements before ordering."
  },
  {
    "id": "products-page",
    "topic": "products",
    "icon": "faqProductsPage",
    "q": "Where are products and utilities listed?",
    "a": "The <a href=\"/products/\">products page</a> lists Among Us Cheats, HWID Spoofer, Cloud DMA and Skin Changer. Each product has its own feature list, requirements and checkout link."
  },
  {
    "id": "what-is-esp",
    "topic": "aim",
    "icon": "faqWhatIsEsp",
    "q": "What are Player, Vent, Task and Body?",
    "a": "They are the four named feature groups in the product summary. Check the current documentation for the exact controls within each group. The names alone do not confirm role reveal, teleporting or automatic task completion."
  },
  {
    "id": "stream-proof",
    "topic": "esp",
    "icon": "faqStreamProof",
    "q": "How should I check the stream-proof overlay?",
    "a": "Make a short local recording with the capture method and scene you intend to broadcast. Review the saved output. Repeat the check after capture-software or display changes."
  },
  {
    "id": "security-settings",
    "topic": "setup",
    "icon": "shieldCheck",
    "q": "Which security settings must be enabled?",
    "a": "HVCI, Core Isolation, TPM and Secure Boot must all be on. These are requirements for the tool, rather than a claim about the base Among Us game."
  },
  {
    "id": "windows-versions",
    "topic": "setup",
    "icon": "compatWindows",
    "q": "Does this work on both Windows 10 and Windows 11?",
    "a": "Both operating systems are listed as supported. Confirm your Windows edition, current game build and the separate Cloud DMA requirements before installing."
  },
  {
    "id": "build-status",
    "topic": "safety",
    "icon": "faqUndetected",
    "q": "Is every game version supported?",
    "a": "A specific store edition or build list was not supplied. Confirm your current Among Us version with support before purchase or installation, especially after an update."
  },
  {
    "id": "elite-slots",
    "topic": "plans",
    "icon": "faqEliteSlots",
    "q": "Where are current prices and access options?",
    "a": "Available access options, prices and license conditions are shown at external checkout. Review them there before paying. This site does not offer an on-page duration selector."
  },
  {
    "id": "who-cheats",
    "topic": "plans",
    "icon": "faqWhoElite",
    "q": "Who is the main product for?",
    "a": "The main product is for Windows users looking for the listed Among Us Player, Vent, Task and Body features and stream-proof overlay, with Cloud DMA prepared as a required dependency."
  },
  {
    "id": "vac-update",
    "topic": "safety",
    "icon": "faqVacUpdate",
    "q": "What should I do after an Among Us update?",
    "a": "Confirm current product compatibility and read the latest installation instructions before launching. Stop and ask support if the game version or product behavior no longer matches the guide."
  },
  {
    "id": "discord-help",
    "topic": "setup",
    "icon": "headphones",
    "q": "How do I get installation help?",
    "a": "Use the existing <a href=\"/support/\">Support page</a>. Include your order number, Windows version, current Among Us build and the exact error or step that failed."
  },
  {
    "id": "blog-vs-cheats",
    "topic": "blog",
    "icon": "faqBlogVsCheats",
    "q": "Do guides replace current product documentation?",
    "a": "Guides explain feature scope and preparation. Use the current product page, checkout conditions and installation instructions for the version you intend to purchase."
  },
  {
    "id": "blog-setup",
    "topic": "blog",
    "icon": "faqBlogSetup",
    "q": "Where do setup guides link for purchase?",
    "a": "Guides link to the <a href=\"/cheats/\">Among Us product page</a> and the relevant utility pages. Product purchase buttons open their configured external checkout destinations."
  },
  {
    "id": "utility-coverage",
    "topic": "products",
    "icon": "settings",
    "q": "Do all three utilities support Among Us?",
    "a": "Cloud DMA is required by the main product. Among Us coverage for HWID Spoofer and Skin Changer has not been confirmed. Ask support about the exact utility and title before buying."
  },
  {
    "id": "cloud-dma-what",
    "topic": "products",
    "icon": "accountRecovery",
    "q": "What does Cloud DMA install?",
    "a": "<a href=\"/cloud-dma/\">Cloud DMA</a> sets up a Hyper-V virtual environment on one Windows PC and activates it over an encrypted connection.",
    "scopes": [
      "cloud-dma"
    ],
    "requires": [
      "cloud-dma"
    ]
  },
  {
    "id": "cloud-dma-requires",
    "topic": "safety",
    "icon": "faqBanRisk",
    "q": "What else do I need to buy?",
    "a": "GREENWARD, Static Server and AWS are all required. Each is a separate purchase.",
    "scopes": [
      "cloud-dma"
    ],
    "requires": [
      "cloud-dma"
    ]
  },
  {
    "id": "cloud-dma-license",
    "topic": "products",
    "icon": "faqHwidWhen",
    "q": "What does the Cloud DMA license cost?",
    "a": "Current options, access terms and pricing are shown at checkout.",
    "scopes": [
      "cloud-dma"
    ],
    "requires": [
      "cloud-dma"
    ]
  },
  {
    "id": "skin-visible",
    "topic": "products",
    "icon": "cosmetic",
    "q": "Will Skin Changer put cosmetics into my inventory?",
    "a": "No. <a href=\"/skin-changer/\">Skin Changer</a> draws the cosmetic on your client only. The inventory stays empty. A trade stays impossible. Other players are not expected to see the finish.",
    "scopes": [
      "skin-changer"
    ],
    "requires": [
      "skin-changer"
    ]
  },
  {
    "id": "skin-games",
    "topic": "products",
    "icon": "faqPlatforms",
    "q": "Which games does Skin Changer list?",
    "a": "Major games are named on the product page. A patch can drop that support. Contact support and name your title before checkout.",
    "scopes": [
      "skin-changer"
    ],
    "requires": [
      "skin-changer"
    ]
  },
  {
    "id": "utility-requirements",
    "topic": "setup",
    "icon": "faqPlatforms",
    "q": "What Windows setup do the utilities need?",
    "a": "Windows 10 or 11. HVCI and Core Isolation on. TPM and Secure Boot on, in Windows Security and in firmware. HWID Spoofer also needs administrator rights. Each utility page lists the rest.",
    "scopes": [
      "hwid-spoofer",
      "cloud-dma",
      "skin-changer"
    ]
  },
  {
    "id": "hwid-when",
    "topic": "products",
    "icon": "faqHwidWhen",
    "q": "When is the HWID Spoofer the product to open?",
    "a": "<a href=\"/hwid-spoofer/\">HWID Spoofer</a> is for a hardware ID flag: other PCs accept the login and this one refuses it. Disk serials are refreshed. MAC addresses, GPU IDs, and related values are refreshed too. A cleaner is included. An account that stays sanctioned is not cleared.",
    "scopes": [
      "hwid-spoofer"
    ],
    "requires": [
      "hwid-spoofer"
    ]
  }
];

/** Shared FAQ block copy + filters (home, /faq/, products, blog). */
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Faq: Browse by category',
  subtitle: 'Features, overlay capture, Windows setup, Cloud DMA and purchase questions.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'aim',
  'safety',
  'products',
  'blog',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Answers for this page. The FAQ page holds the rest.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export { getProductFaqs, getSiteFaqs, getLandingFaqs, getAllFaqs } from './faq/locale';

const BLOG_FAQ_IDS: Record<string,string[]> = {
  "buy-among-us-cheats": [
    "status",
    "platforms",
    "license-move",
    "elite-slots",
    "after-buy"
  ],
  "among-us-player-vent-task-body": [
    "what-is-esp",
    "status",
    "build-status"
  ],
  "among-us-cloud-dma-requirements": [
    "license-move",
    "cloud-dma-requires",
    "utility-requirements"
  ],
  "among-us-windows-security-setup": [
    "security-settings",
    "platforms",
    "windows-versions"
  ],
  "among-us-stream-proof-overlay": [
    "stream-proof",
    "ban-risk",
    "build-status"
  ],
  "pc-utilities-and-among-us": [
    "utility-coverage",
    "hwid-when",
    "skin-visible"
  ]
};

const DEFAULT_BLOG_FAQ_IDS = ['blog-vs-cheats', 'blog-setup', 'status', 'after-buy', 'platforms'];

function pickFaqItems(ids: string[], locale: SiteLocale): SiteFaqItem[] {
  const localized = getSiteFaqsForLocale(locale);
  const seen = new Set<string>();
  return ids
    .map((id) => localized.find((item) => item.id === id))
    .filter((item): item is SiteFaqItem => Boolean(item))
    .filter((item) => (item.requires ?? []).every(isUtilityEnabled))
    .filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .slice(0, 5)
    .map((item) => ({ ...item, q: applySiteTokens(item.q), a: applySiteTokens(item.a) }));
}

export function getBlogFaqs(_tag: string, slug: string, locale: SiteLocale = 'en'): SiteFaqItem[] {
  return pickFaqItems(BLOG_FAQ_IDS[slug] ?? DEFAULT_BLOG_FAQ_IDS, locale);
}

export function getForumFaqs(slug: string, locale: SiteLocale = 'en'): SiteFaqItem[] {
  const ids = ['status', 'after-buy', 'ban-risk', 'platforms'];
  if (slug.includes('hwid')) ids.unshift('hwid-when');
  if (slug.includes('skin')) ids.unshift('skin-visible');
  if (slug.includes('esp') || slug.includes('minimap')) ids.unshift('what-is-esp');
  if (slug.includes('aim')) ids.unshift('esp-vs-aim');
  if (slug.includes('license') || slug.includes('lifetime')) ids.unshift('elite-slots');
  if (slug.includes('ban-risk') || slug.includes('cheat-ban')) ids.unshift('build-status');
  return pickFaqItems(ids, locale);
}

