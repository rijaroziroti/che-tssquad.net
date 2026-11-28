import type { IconName } from '../components/icons/types';
import { blogPostPath, normalizeInternalPath, productPath, ROUTES } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'scripts'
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
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const lite = link('Squad Lite (ESP & radar)', productPath('lite'));
const pro = link('Squad Pro (script & recoil control modules)', productPath('pro'));
const productsHub = link('Squad hack products', ROUTES.products);
const hwid = link('HWID Spoofer', productPath('hwid-spoofer'));
const ugc = link('UGC', productPath('ugc'));
const skin = link('Loadout preview', productPath('unlock-all'));
const faqPage = link('full FAQ', ROUTES.faq);
const blog = link('blog guides', ROUTES.blog);

const guideFeatures = link('Squad hacks features guide', blogPostPath('features'));
const guideLiteVsPro = link('feature comparison guide', blogPostPath('lite-vs-pro'));
const guideEsp = link('ESP and radar setup guide', blogPostPath('esp'));
const guidePatch = link('Security patch day checklist', blogPostPath('security-patch'));
const guideBanRisk = link('ban risk guide', blogPostPath('ban-risk-official'));
const guideBuy = link('how to buy Squad hacks in 2026', blogPostPath('buy-guide'));
const guideExternal = link('external cheat guide', blogPostPath('external'));
const guideStream = link('stream-proof setup guide', blogPostPath('stream-proof'));
const guideAdmin = link('in-game console and debug commands guide', blogPostPath('cheat-codes'));
const guideHwid = link('HWID spoofer vs new account guide', blogPostPath('hwid'));
const guideBeInit = link('anti-cheat failed to initialize troubleshooting guide', blogPostPath('security-error'));
const guideCombo = link('script and recoil control scripts guide', blogPostPath('script'));

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'status',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I check if Squad hacks are online?',
    a: a('Look at the status banner on cheatssquad.net (and the status channel if you use Discord). Check it after every Squad or EAC patch before you launch the loader.'),
  },
  {
    id: 'after-buy',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'What happens after I buy?',
    a: a('Your portal unlocks the loader, setup guide and config library via our secure checkout. Follow the guide before launching Squad, and start the loader before the game so Easy Anti-Cheat (EAC) sees a clean launch order.'),
  },
  {
    id: 'ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can I get banned using Squad hacks?',
    a: a('Yes. EAC, server checks, and player reports all play a part, and bans can stick to your account or hardware. Read status, use calm settings, and only proceed if you accept that risk.'),
  },
  {
    id: 'platforms',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Which platforms are supported?',
    a: a('Squad on Windows 10 or 11 (64-bit) only. Consoles, macOS, and Linux are not supported.'),
  },
  {
    id: 'license-move',
    topic: 'setup',
    icon: 'faqLicenseMove',
    q: 'Can I move my license to a new PC?',
    a: a('Yes—use the HWID reset in your portal or open a Support ticket. Limits depend on your access plan.'),
  },
  {
    id: 'products-page',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where are products and utilities listed?',
    a: `${productsHub} lists combat packages, ${hwid}, ${ugc}, and ${skin} with feature lists and checkout via our partner.`,
  },
  {
    id: 'what-is-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What is Squad ESP and what does it show?',
    a: `Player ESP draws boxes, names, health, distance and skeletons through walls and terrain. Spawn timer ESP highlights nearby squads, supply crates, loot tiers, and incap markers. ${lite} covers the full awareness overlay. ${pro} adds aim assist on top. Setup details are in the ${guideEsp}.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'esp-vs-scripts',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What is the difference between ESP and script?',
    a: `ESP and radar only show info. They do not move your crosshair. Aim assist and recoil tools live on ${pro}. If you only want overlays, ${lite} is the quieter pick.`,
  },
  {
    id: 'aimbot-esp-wallhack',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What is the difference between aimbot, ESP, and wallhack on Squad?',
    a: `ESP is the extra boxes, health, distance, spawn timers, and radar stuff on your screen. When people say wallhack, they usually mean that same player ESP through walls. Aimbot and Trigger Bot on ${pro} actually move or click for you based on your sliders. ${lite} is awareness only. More detail in the ${guideLiteVsPro} and ${guideEsp}.`,
  },
  {
    id: 'radar-hack-lite',
    topic: 'esp',
    icon: 'faqEspSafer',
    q: 'Is the 2D radar the same as a radar hack?',
    a: `On ${lite}, the 2D radar is a top-down overlay of nearby players—many buyers search "radar hack" and mean this, not the in-game minimap alone. It ships with player ESP and spawn timer callouts. Tune render distance so public server lobbies stay readable.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'triggerbot-pro',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'What does Trigger Bot do on Squad Pro?',
    a: `Trigger Bot fires when your crosshair is on a valid target, with a delay you set. It is a ${pro} module only—not on ${lite}. Most buyers leave it off until aimbot smoothing feels natural, then add a reaction delay so clicks do not look instant. Details in the ${guideCombo}.`,
    scopes: ['pro'],
  },
  {
    id: 'patch-wait-cheats',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'How long should I wait after an Squad patch before using cheats?',
    a: `Wait until the status banner shows green for your tier. Squad and EAC patches can break loaders for hours or days. Grab the new build in the portal, test in Jensen’s Range, then try a quiet pub match. Steps: ${guidePatch}.`,
  },
  {
    id: 'recoil-not-zero',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Is recoil control the same as "no recoil" cheats?',
    a: `No. ${pro} uses Recoil control macros / Timing precision to pull spray patterns down—you still aim. Sellers who promise zero recoil often mean 100% compensation, which looks robotic on M4 and AK series traces. Start below max and test per role in Jensen’s Range.`,
    scopes: ['pro'],
  },
  {
    id: 'undetected-claims',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Are Squad cheats undetected?',
    a: `Nobody can promise permanent undetected access. Easy Anti-Cheat, player reports, and patch-day updates always apply. We publish live status instead of undetected badges. Read the ${guidePatch} and ${guideBanRisk} before you queue public.`,
  },
  {
    id: 'hack-price-hub',
    topic: 'products',
    icon: 'faqAfterBuy',
    q: 'Where do I see Squad hack prices?',
    a: `Lite and Pro pricing is on the ${productsHub} before checkout. Plans can change when modules update—always confirm price on the product card the day you buy. Utilities (HWID, UGC, skins, DMA) have separate prices on their pages.`,
  },
  {
    id: 'which-tier-esp',
    topic: 'plans',
    icon: 'faqWhichTierEsp',
    q: 'Which feature set do I need for ESP only?',
    a: `${lite} is awareness only: Player ESP, spawn timer ESP, radar, FOV hack and stream-proof overlay. ${pro} adds Script, movement assist and Recoil control macros.`,
    scopes: ['lite'],
  },
  {
    id: 'which-tier-scripts',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Which feature set includes Script and Recoil control macros?',
    a: `${pro} ships Script, movement assist, Target priority, Trigger Bot and Recoil control macros / Timing precision. ${lite} has no aim assist—it is overlay only.`,
    scopes: ['pro'],
  },
  {
    id: 'aim-modes',
    topic: 'scripts',
    icon: 'faqEspVsScripts',
    q: 'Script or movement assist—which should I use?',
    a: `Script locks on hard inside its FOV circle and is the most obvious in a killcam or spectate. movement assist only pulls the crosshair toward the target with smoothing, which looks closer to a human. Start with movement assist, a small FOV and a humanized smoothing value. See the ${guideCombo}.`,
    scopes: ['pro'],
  },
  {
    id: 'no-recoil control',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'How does Recoil control macros work in Squad?',
    a: `Recoil macros pull sprays down per role profile. Keep compensation under 100% so your strafes still look normal. Test each main in Jensen’s Range before you queue public.`,
    scopes: ['pro'],
  },
  {
    id: 'rank-lite-vs-pro',
    topic: 'plans',
    icon: 'faqRankTiers',
    q: 'How do you rank Lite vs Pro?',
    a: `ESP and radar only → ${lite}. Team fights with aim assist → ${pro}. Cosmetics and utilities → ${skin}. Compare on each cheat page, in the ${guideLiteVsPro}, or in the ${faqPage}.`,
  },
  {
    id: 'stream-proof',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Can OBS capture my overlay?',
    a: `Stream-proof mode on ${lite} and ${pro} hides overlays from OBS, Support share and capture cards. Record a short local test before going live. Full steps are in the ${guideStream}.`,
  },
  {
    id: 'patch-ready',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Are patch-ready Squad hacks guaranteed?',
    a: a('No. Patch-ready is the current status on the product page—not a permanent guarantee. Stop if the build shows updating, testing or detected, and never play on your main account while a status is unclear.'),
  },
  {
    id: 'esp-safer',
    topic: 'safety',
    icon: 'faqEspSafer',
    q: 'Is ESP-only safer than script?',
    a: a('ESP is quieter than an obvious script or no-recoil control pattern in a killcam, but it is still a cheat. Admins, clips and Easy Anti-Cheat (EAC) do not ignore overlays because aim assist is off. Wallbang-free play and sensible reaction timing reduce reports.'),
  },
  {
    id: 'hwid-when',
    topic: 'products',
    icon: 'faqHwidWhen',
    q: 'When do I need the HWID Spoofer?',
    a: `Use ${hwid} when a fresh Squad account gets blocked instantly on one PC but works on another—a hardware-level restriction. It is not for account-only bans; see ${ugc} for appeal workflows instead.`,
    scopes: ['hwid-spoofer'],
  },
  {
    id: 'hwid-after-ban',
    topic: 'safety',
    icon: 'faqHwidWhen',
    q: 'Do I need a new account and a spoofer after a anti-cheat ban?',
    a: `Usually both: a new Squad account with Squad, plus ${hwid} if the ban is tied to your hardware. Read the ${guideHwid} before buying anything, and never reuse the banned account on your main PC.`,
  },
  {
    id: 'ugc-what',
    topic: 'products',
    icon: 'faqUgcWhat',
    q: 'What is UGC?',
    a: `${ugc} (Unban & Governance Control) is an appeal workspace for Squad / EAC and anti-cheat bans and Squad account restrictions—custom workflows and case tracking, not a guaranteed unban service.`,
    scopes: ['ugc'],
  },
  {
    id: 'skin-changer',
    topic: 'products',
    icon: 'faqSkinChanger',
    q: 'Does Loadout preview modify my local client inventory?',
    a: `${skin} previews cosmetic skins, emotes and skin chromas locally on your client. Other players see your real inventory. Available as a standalone utility for cosmetic preview only.`,
    scopes: ['unlock-all'],
  },
  {
    id: 'external-loader',
    topic: 'products',
    icon: 'faqExternalLoader',
    q: 'Is the loader injected into the Squad folder?',
    a: `Squad Hacks runs external with cloud config sync—no files are written into the Squad install directory. ban risk still applies. See the ${guideExternal} and ${productsHub}.`,
  },
  {
    id: 'blog-vs-cheats',
    topic: 'blog',
    icon: 'faqBlogVsCheats',
    q: 'Are Jensen’s Range / bot lobby practice the same as Squad hacks?',
    a: `No. in-game console commands like dev-only debug toggles only work for admins on servers you own or moderate. Paid Squad hacks are separate products for live sessions—see ${lite} and ${pro}, and the ${guideAdmin}.`,
  },
  {
    id: 'blog-setup',
    topic: 'blog',
    icon: 'faqBlogSetup',
    q: 'Where do blog setup guides point for purchase?',
    a: `Guides link to product pages and ${productsHub}. Checkout runs through our secure partner—never paste loader files from random unsolicited DMs. Walkthrough: ${guideBuy}.`,
  },
  {
    id: 'compare-plans',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'Where do I compare plans side by side?',
    a: `Each combat product page includes a compare table. The ${faqPage} collects product, cheat and blog answers in one place, and the ${guideFeatures} maps every module to an access plan.`,
  },
  {
    id: 'who-lite',
    topic: 'plans',
    icon: 'faqWhoLite',
    q: 'Who should stay on Lite?',
    a: `Players who only want awareness—Player ESP, Spawn timer ESP and radar—and will not touch aim assist. If you keep wanting speed control, buy ${pro} instead.`,
    scopes: ['lite'],
  },
  {
    id: 'who-pro',
    topic: 'plans',
    icon: 'faqWhoPro',
    q: 'Who should buy Pro?',
    a: `public server players who want script, movement assist, and recoil control macros with ESP and radar already included. Pro is the most popular tier at cheatssquad.net.`,
    scopes: ['pro'],
  },
  {
    id: 'be-update',
    topic: 'safety',
    icon: 'faqBeUpdate',
    q: 'What should I do after a anti-cheat or Squad update?',
    a: a('Check cheatssquad.net status and status channel. Do not launch until the banner shows online. Reload your loader, then use conservative presets and test on a private server or Jensen’s Range first. The Security patch day checklist covers the full routine.'),
  },
  {
    id: 'security-init',
    topic: 'setup',
    icon: 'faqBeUpdate',
    q: 'Easy Anti-Cheat (EAC) says it failed to initialize—is that a ban?',
    a: `Usually not. It is most often a broken anti-cheat install, a service conflict or a blocked driver. Run the Squad repair tool, reinstall the anti-cheat module from the loader folder and restart before assuming a ban. See the ${guideBeInit}; if it is a real ban, check ${ugc}.`,
  },
  {
    id: 'discord-help',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'How do I get install help?',
    a: a('Open Support after purchase with your order email, Windows version and Squad build number. Staff walk through loader setup live.'),
  },
  {
    id: 'server-types',
    topic: 'plans',
    icon: 'faqServerModes',
    q: 'Do tiers work on the map, public servers and custom layers matches?',
    a: `Yes—${lite} and ${pro} include presets for the map, public servers and custom layers matches in the portal. Tune ESP distance, aim FOV and smoothing before your first public server session or POI push.`,
  },
  {
    id: 'zoom-hack',
    topic: 'esp',
    icon: 'faqZoomHack',
    q: 'Which feature set includes FOV Hack?',
    a: `FOV Hack ships on ${lite} and carries through ${pro}. A wider field of view helps in public server fights and open-field public servers, but keep it near the default range so the server does not flag it.`,
    scopes: ['lite'],
  },
  {
    id: 'loot-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What does spawn timer and loot ESP highlight?',
    a: `Ring countdowns, supply crates, incap markeres, and loot you filter by type or distance. Lite and Pro both include awareness modules; the ${guideEsp} shows how to keep the HUD readable.`,
    scopes: ['lite', 'pro'],
  },
  {
    id: 'private-cheats',
    topic: 'safety',
    icon: 'faqPrivateCheats',
    q: 'What are private Squad hacks?',
    a: a('Private means per-user keys and maintained builds—not public zip packs. Squad Hacks ships portal delivery for ESP, aim assist and radar tiers.'),
  },
  {
    id: 'faq-more',
    topic: 'all',
    icon: 'faqMore',
    q: 'Where is the full FAQ?',
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} for all product, cheat and blog answers—or read ${blog} for deep guides.`,
  },
];

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    ['status', 'after-buy', 'ban-risk', 'platforms', 'license-move', 'products-page'].includes(f.id),
  );
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== 'all');
}

/** Shared FAQ block copy + filters (home, /faq/, products, blog). */
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'Before you buy',
  title: 'Questions we get a lot',
  subtitle: 'Filter by topic if you want: plans, ESP, scripts, setup, or ban risk.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'scripts',
  'safety',
  'products',
  'blog',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Short answers for this page. Full list lives on the FAQ.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ['setup', 'safety', 'plans', 'esp', 'scripts'].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ['rank-lite-vs-pro', 'compare-plans', 'patch-ready', 'be-update'].includes(f.id),
  );

  const combined =
    kind === 'tier'
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];

  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: 'blog-guide-start',
      topic: 'blog',
      icon: 'faqBlogGuideStart',
      q: 'Should I use Jensen’s Range or bot lobby practice before live combined arms games?',
      a: a('No. Private match admin tools like dev-only debug toggles only work for admins on servers you own or moderate. Live-server play needs separate Squad hacks from cheatssquad.net tiers—and carries ban risk.'),
    },
    {
      id: 'blog-guide-tier',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Which feature set matches this guide?',
      a: `ESP and radar guides → ${lite}. Script and recoil control guides → ${pro}. Farm helpers and Loadout preview topics → ${skin}.`,
    },
    {
      id: 'blog-guide-status',
      topic: 'blog',
      icon: 'faqBlogGuideStatus',
      q: 'Is this guide still valid after a patch?',
      a: a('Check the article date and the live status banner. Patch-day articles note when modules change—status channel has the latest build notes after each Squad update or major patch.'),
    },
  ],
  Setup: [
    {
      id: 'blog-setup-loader',
      topic: 'blog',
      icon: 'faqBlogSetupLoader',
      q: 'Where do I download the loader?',
      a: a('Only from your buyer portal after checkout—not from third-party links in comments or DMs.'),
    },
    {
      id: 'blog-setup-lobby',
      topic: 'blog',
      icon: 'faqBlogSetupLobby',
      q: 'Should I test on a private server or Jensen’s Range first?',
      a: a('Yes. Load conservative presets on a low-pop or Jensen’s Range or Jensen’s Range before busy matchmaking or Invasion and public servers lobbies. Tune aim FOV, smoothing and ESP distance caps over several sessions.'),
    },
  ],
  Features: [
    {
      id: 'blog-features-modules',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Are all modules in this article on every access level?',
      a: `No. Lite is ESP, radar, and FOV only. ${pro} adds script, movement assist, and recoil control macros. ${skin} is a separate cosmetic utility. Check the compare table before checkout.`,
    },
  ],
  Updates: [
    {
      id: 'blog-updates-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'How fast do builds update after a Security patch?',
      a: `Combat tiers share the same patch pipeline once the build is verified. Do not launch until the banner is green—see the ${guidePatch}.`,
    },
  ],
  Troubleshooting: [
    {
      id: 'blog-trouble-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'Is a Security error always a ban?',
      a: a('No. Start with Squad repair, a anti-cheat reinstall and a clean restart. A ban message names the account or hardware; startup errors usually do not.'),
    },
  ],
  Security: [
    {
      id: 'blog-sec-be',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'Does this article guarantee patch-ready status?',
      a: a('No article replaces the live status banner. Patch-ready is a point-in-time label—stop if status shows updating or detected.'),
    },
  ],
};

const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: 'blog-default-1',
    topic: 'blog',
    icon: 'faqBlogDefault1',
    q: 'Are blog guides official product documentation?',
    a: `Articles explain workflows and link to ${lite}, ${pro}, utilities, and ${productsHub}. Feature lists on product pages are authoritative for checkout.`,
  },
  {
    id: 'blog-default-2',
    topic: 'blog',
    icon: 'faqBlogDefault2',
    q: 'Need help applying this guide?',
    a: a('Open Support with your order email and the article slug. Staff reference the same portal presets mentioned in guides.'),
  },
  {
    id: 'blog-default-3',
    topic: 'blog',
    icon: 'faqBlogDefault3',
    q: 'Will settings in this article work next patch?',
    a: a('Re-check status after every Squad update. Portal presets update with patch notes—reload configs instead of copying old sliders.'),
  },
];

export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const troubleshooting =
    slug === 'security-error' ? (blogTopicFaqs.Troubleshooting ?? []) : [];
  const topicFaqs = [...troubleshooting, ...(blogTopicFaqs[tag] ?? [])];
  const slugHints: SiteFaqItem[] = [];

  if (
    slug === 'squad-hacks-features' ||
    slug.includes('map-hack') ||
    slug.includes('esp') ||
    slug.includes('radar') ||
    slug.includes('zoom')
  ) {
    slugHints.push({
      id: 'blog-slug-esp',
      topic: 'esp',
      icon: 'faqBlogSlugEsp',
      q: 'Which feature set covers ESP and radar from this article?',
      a: `${lite} includes Player ESP, spawn timer and loot ESP, radar and FOV hack. ${pro} adds aim assist on the same overlay stack.`,
    });
  }
  if (
    slug === 'squad-hacks-features' ||
    slug.includes('script') ||
    slug.includes('strafe') ||
    slug.includes('recoil control') ||
    slug.includes('aim')
  ) {
    slugHints.push({
      id: 'blog-slug-scripts',
      topic: 'scripts',
      icon: 'faqBlogSlugScripts',
      q: 'Which feature set includes the script and recoil control modules in this article?',
      a: `${pro} ships Script, movement assist, Target priority and Recoil control macros. ${lite} is ESP and radar only.`,
    });
  }
  if (slug.includes('hwid') || slug.includes('ban') || slug.includes('be')) {
    slugHints.push({
      id: 'blog-slug-hwid',
      topic: 'products',
      icon: 'faqBlogSlugHwid',
      q: 'Does this article replace HWID or UGC products?',
      a: `Recovery and Easy Anti-Cheat (EAC) guides complement ${hwid} and ${ugc}—read product pages for workflow scope and realistic outcomes.`,
    });
  }
  if (slug.includes('stream')) {
    slugHints.push({
      id: 'blog-slug-stream',
      topic: 'esp',
      icon: 'faqStreamProof',
      q: 'Does stream-proof mode hide everything from OBS?',
      a: `It hides the cheat overlay on supported capture methods. Always record a local test with your exact OBS scene first—see the ${guideStream}.`,
    });
  }
  if (slug.includes('skin')) {
    slugHints.push({
      id: 'blog-slug-skin',
      topic: 'products',
      icon: 'faqSkinChanger',
      q: 'Do other players see my changed skins?',
      a: `No. ${skin} is a local preview on your client; other players see your real inventory.`,
    });
  }

  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}

export const compareRows = [
  { feature: 'Player ESP (boxes, names, health)', icon: 'comparePlayerEsp' as const, lite: true, pro: true },
  { feature: 'Skeleton ESP', icon: 'skeletonEsp' as const, lite: true, pro: true },
  { feature: 'FOB timer & supply ESP', icon: 'lootEsp' as const, lite: true, pro: true },
  { feature: 'Radar overlay', icon: 'compareMinimapHack' as const, lite: true, pro: true },
  { feature: 'FOV Hack', icon: 'compareZoomHack' as const, lite: true, pro: true },
  { feature: 'Stream Proof overlay', icon: 'compareStreamproof' as const, lite: true, pro: true },
  { feature: 'Cloud config backup', icon: 'compareCloudBackup' as const, lite: true, pro: true },
  { feature: 'Script', icon: 'featureScript' as const, lite: false, pro: true },
  { feature: 'movement assist (smoothed)', icon: 'softAim' as const, lite: false, pro: true },
  { feature: 'Target priority (head / chest / body)', icon: 'boneSelect' as const, lite: false, pro: true },
  { feature: 'Aim FOV circle & target selector', icon: 'compareTargetSelector' as const, lite: false, pro: true },
  { feature: 'Recoil control macros / Timing precision', icon: 'noCombo' as const, lite: false, pro: true },
  { feature: 'Recoil profiles (rifleman kit, medic kit, marksman kit)', icon: 'stepCrosshair' as const, lite: false, pro: true },
  { feature: 'Trigger Bot', icon: 'triggerBot' as const, lite: false, pro: true },
];
