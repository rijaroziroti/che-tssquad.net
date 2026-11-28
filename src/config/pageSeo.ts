/**
 * Unique titles/descriptions per route (Squad–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Squad Cheats 2026 | Buy ESP & Aimbot PC',
    description:
      'Squad ESP, radar, and Pro aim tools on PC. Compare Lite and Pro, check status after patches, and set up the loader before you queue.',
    h1: HOME_HERO_H1,
  },
  '/products/squad-hacks/': {
    title: 'Buy Squad Cheats | Lite vs Pro',
    description:
      'Lite and Pro pricing on one page, plus utilities. Compare modules, check status, checkout when the banner is green.',
    h1: 'Buy Squad Cheats — Compare Lite ESP & Pro Aimbot',
  },
  '/products/squad-hacks/lite/': {
    title: 'Squad Lite Hack | ESP, Wallhack & Radar Hack',
    description:
      'Lite map hack: player ESP, box & skeleton lines, health bars, weapon & ammo crate loot, 2D radar. PC public servers—check status first.',
    h1: 'Squad Lite Hacks — ESP, Wallhack & Radar Hack',
  },
  '/products/squad-hacks/pro/': {
    title: 'Squad Pro Hack | Aimbot, Triggerbot & ESP',
    description:
      'Squad Pro = Lite ESP plus aimbot, triggerbot, recoil macros & role profiles for Invasion and public servers. Verify status first.',
    h1: 'Squad Pro Cheats — Aimbot, Triggerbot & ESP',
  },
  '/products/squad-hacks/hwid-spoofer/': {
    title: 'Squad HWID Spoofer | Beat Hardware Ban',
    description:
      'Reset flagged hardware IDs after EAC HWID bans on Squad. Windows 10/11 portal checklist—not for account-only restrictions.',
    h1: 'Squad HWID Spoofer — EAC Hardware Ban Fix',
  },
  '/products/squad-hacks/ugc/': {
    title: 'Squad UGC | Ban Appeal Tool',
    description:
      'Document Squad ban appeals with UGC templates and case tracking. Helps you file evidence—no guaranteed account recovery.',
    h1: 'Squad UGC — Ban Appeal Tool & EAC Recovery',
  },
  '/products/squad-hacks/unlock-all/': {
    title: 'Squad Loadout preview | Local Weapon Skins',
    description:
      'Preview Squad weapon skins, emotes & insignia on your screen only. Teammates see real inventory. Standalone cosmetic utility checkout.',
    h1: 'Squad Skin Changer — Camouflage & Loadout Preview',
  },
  '/products/squad-hacks/cloud-dma/': {
    title: 'Squad DMA Cheats | Cloud Setup Guide',
    description:
      'Squad DMA cheats on cloud hardware—separate from Lite/Pro loader. Compatibility scan, portal onboarding, and support if setup fails.',
    h1: 'Squad DMA Cheats — Cloud Radar & ESP Setup',
  },
  '/products/squad-hacks/utilities/': {
    title: 'Squad Cheat Utilities | Spoofer & Skins',
    description:
      'Compare Squad HWID spoofer, UGC appeals, skin changer & Cloud DMA. Pick the utility that matches your ban or cosmetic goal.',
    h1: 'Squad Cheat Utilities — HWID, UGC & Skin Changer',
  },
  '/blog/': {
    title: 'Squad Hack Guides | Setup Tips',
    description:
      'Squad loader setup, Lite vs Pro picks, EAC patch checklists & aimbot tuning. PC guides for buyers after secure checkout.',
    h1: 'Squad Hack Guides — ESP, Aimbot & Loader Setup (2026)',
  },
  '/forum/': {
    title: 'Squad Hacks Forum | ESP & Aimbot Tips',
    description:
      'Community talks on Squad ESP, aimbot smoothing, tiers & loader errors after patches. Buyer tips—not official Offworld support.',
    h1: 'Squad Hacks Forum — ESP, Aimbot & Loader Help',
  },
  '/reviews/': {
    title: 'Squad Hacks Reviews | Real Buyers',
    description:
      'Ratings for Squad Lite, Pro, HWID spoofer, UGC & skin changer. See how buyers handle setup and patch days before you pay.',
    h1: 'Squad Hacks Reviews — Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'Squad Cheats FAQ | Bans & Loader',
    description:
      'Ban risk, EAC and loader issues, Lite vs Pro, HWID tools, and what happens after checkout on Windows. Read before you pay.',
    h1: 'Squad Cheats FAQ — EAC Bans, Loader & Tiers',
  },
  '/terms/': {
    title: 'Squad Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use & ban-risk rules for cheatssquad.net purchases. Read before Squad cheat checkout.',
    h1: 'Terms of Sale — Squad Cheat Licenses',
  },
  '/about/': {
    title: 'About cheatssquad.net | Squad Cheat Store',
    description:
      'Who runs cheatssquad.net, how we post status after Squad patches, and where to get loader help after you buy on PC.',
    h1: 'About cheatssquad.net — Squad Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'cheatssquad.net Brand Kit | Logos & Citations',
    description:
      'Official Squad Hacks logos, canonical URLs, preferred anchor text, and pillar guides for reviewers, affiliates, and partners.',
    h1: 'Brand Kit — Link to cheatssquad.net',
  },
  '/support/': {
    title: 'Squad Loader Support | Setup Help',
    description:
      'Ticket playbook, buying steps & links to status. Send order ID, Windows build & EAC screenshots when you contact support.',
    h1: 'Squad Hack Support — Loader & EAC Setup Help',
  },
  '/status/': {
    title: 'Squad Cheat Status | ESP Online Today?',
    description:
      'Live banner for Squad ESP, aimbot & utility builds after EAC or game patches. Wait for green before official matchmaking.',
    h1: 'Squad Cheat Status — ESP & Aimbot Online Today?',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatssquad.net',
    description:
      'Cookies, analytics, support tickets & checkout partner data on cheatssquad.net. What we collect—and what we never store.',
    h1: 'Privacy Policy — Data on cheatssquad.net',
  },
  '/404/': {
    title: 'Page Not Found | Squad Hacks',
    description:
      'Missing URL on cheatssquad.net. Return to Squad hacks, live status, or loader support for ESP and aimbot help.',
    h1: 'Page Not Found — Back to Squad Hacks',
  },
  '/go/squad/': {
    title: 'Checkout Squad Hacks | Lite or Pro',
    description:
      'Secure checkout for Squad Lite & Pro. Payment unlocks buyer portal, loader download & setup guide on Windows PC.',
    h1: 'Checkout — Squad Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Squad Loadout preview',
    description:
      'Pay for Squad skin changer & Unlock All preview. Local cosmetics only; portal access after payment clears.',
    h1: 'Checkout — Squad Loadout preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Squad HWID Spoofer',
    description:
      'Buy Squad HWID spoofer for flagged PCs. Portal setup guide after checkout—use only when hardware bans block new accounts.',
    h1: 'Checkout — Squad HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Squad UGC Appeals',
    description:
      'UGC workspace for Squad ban cases. Templates after payment; outcomes still depend on EAC and appeal review.',
    h1: 'Checkout — Squad UGC Tool',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Squad Cloud DMA',
    description:
      'Cloud DMA checkout apart from combat tiers. Onboarding scan starts in the buyer portal once payment completes.',
    h1: 'Checkout — Squad Cloud DMA',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  return PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return getPageSeoEntry(pathname)?.h1 ?? fallback;
}