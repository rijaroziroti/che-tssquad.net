export interface Review {
  id: string;
  name: string;
  handle: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string;
  productHref: string;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Tyler M.',
    handle: 'gold_grind',
    rating: 5,
    product: 'Squad ESP',
    productHref: '/products/squad-hacks/lite/',
    title: 'Public servers finally feels readable',
    body: 'I bought Lite because I kept getting third-partied without seeing the push. Player ESP and spawn timers are what I use every session—not flashy, just info. Took one evening to dial colors down; squad comms got better the same week. Checkout was normal; loader from the portal worked first try.',
    date: 'Oct 28, 2026',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Jenna W.',
    handle: 'stream_jenna',
    rating: 5,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'Stream test passed on the first clip',
    body: 'Small Twitch channel, so I cannot afford sloppy stream setup. I ran the OBS test from the stream-proof guide twice, then went live. Overlay stayed off the VOD; aim assist stayed on low smoothing so it still looks like me. Someone in support answered a FOV question late at night. Pro was worth it for that alone.',
    date: 'Oct 21, 2026',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Omar S.',
    handle: 'jg_gap',
    rating: 5,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'Patch week panic, then a clean build',
    body: 'EAC dropped on a Tuesday and I almost rage-installed the old loader. Site status said wait—I waited. New build landed before the weekend and my presets imported fine. Having ESP and aimbot in one tier beat juggling random add-ons from other sites. They do not promise no bans; they do walk you through sane settings.',
    date: 'Oct 14, 2026',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Hannah L.',
    handle: 'new_squad_acct',
    rating: 5,
    product: 'HWID Spoofer',
    productHref: '/products/squad-hacks/hwid-spoofer/',
    title: 'Laptop worked, desktop did not—this unblocked me',
    body: 'Same account fine on my laptop, flagged on my tower. Not super technical. The restore-point steps felt tedious but they matter. HWID spoofer is follow-every-checkbox work, not one click magic. I missed a step; support replied after I sent my order ID and got me unstuck.',
    date: 'Oct 6, 2026',
    verified: true,
  },
  {
    id: 'r5',
    name: 'Chris D.',
    handle: 'precision_main',
    rating: 4,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'Great once I stopped maxing sliders',
    body: 'Wanted aim profiles for my main role. Cranked smoothing day one and it looked robotic. Rolled back to portal defaults and it’s been solid since. Lite ESP carrying over saved me rebuilding overlays. Only wish the blog had one more public server preset example—hence four stars.',
    date: 'Sep 29, 2026',
    verified: true,
  },
  {
    id: 'r6',
    name: 'Priya K.',
    handle: 'skin_flex',
    rating: 5,
    product: 'Loadout preview',
    productHref: '/products/squad-hacks/unlock-all/',
    title: 'Try skins before you waste crafting metals',
    body: 'I use Loadout preview like a fitting room—local preview only. Friends still see my real skins in lobby. Browsed a bunch of weapon skins before the last event sale. Bought cosmetics separate from combat tier since I don’t run aimbot on public servers. Does exactly what the product page claims.',
    date: 'Sep 22, 2026',
    verified: true,
  },
  {
    id: 'r7',
    name: 'Marco R.',
    handle: 'endless_only',
    rating: 5,
    product: 'Squad ESP',
    productHref: '/products/squad-hacks/lite/',
    title: 'After-work public server without HUD soup',
    body: 'We queue public casually. Lite keeps the overlay readable—turned off loot spam, kept player tags. Sweet spot for teams fights. Cheaper than one battle pass bundle and I actually use it nightly.',
    date: 'Sep 15, 2026',
    verified: true,
  },
  {
    id: 'r8',
    name: 'Elena V.',
    handle: 'ugc_paperwork',
    rating: 4,
    product: 'UGC Recovery',
    productHref: '/products/squad-hacks/ugc/',
    title: 'Organized my appeal, not a miracle unban',
    body: 'They don’t sell guarantees and I’m fine with that. UGC is where I logged dates, what support emailed back, and what I tried next. Paired notes with the HWID blog. Case still open, but I stopped firing random appeals into the void.',
    date: 'Sep 8, 2026',
    verified: true,
  },
  {
    id: 'r9',
    name: 'Noah F.',
    handle: 'lite_to_pro',
    rating: 5,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'Lite first, Pro a month later',
    body: 'Liked Lite ESP, wanted aimbot without redoing setup. Same portal after checkout; new tabs showed up. Lite vs Pro blog matched what I got in game. First public server night I kept the conservative preset and still felt the difference in close fights.',
    date: 'Aug 31, 2026',
    verified: true,
  },
  {
    id: 'r10',
    name: 'Sophie T.',
    handle: 'duo_queue',
    rating: 5,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'My duo stopped roasting my pushes',
    body: 'I used to ego push corners with zero info. Pro ESP plus objective awareness means fewer dumb deaths. Duo public server noticed before I told him I bought anything. Still play careful—this isn’t autopilot—but the data is there when I look.',
    date: 'Aug 24, 2026',
    verified: true,
  },
  {
    id: 'r11',
    name: 'Derek H.',
    handle: 'patch_anxiety',
    rating: 5,
    product: 'Squad Pro',
    productHref: '/products/squad-hacks/pro/',
    title: 'Boring patch ritual that works',
    body: 'I used to force old loaders after updates. Status banner plus patch blog is dull advice that saves time. Waited, downloaded, Jensen’s Range test, then queued—under an hour total. Pro support channel is quieter than Twitch chat and more useful.',
    date: 'Aug 17, 2026',
    verified: true,
  },
  {
    id: 'r12',
    name: 'Aisha N.',
    handle: 'first_buyer',
    rating: 5,
    product: 'Squad ESP',
    productHref: '/products/squad-hacks/lite/',
    title: 'First purchase, glad I read everything',
    body: 'Never bought Squad tools before—paranoid about scam sites. Read reviews here, checked the feature list, started with Lite. Loader email came fast; setup blog was enough. Nobody promises zero risk, but they explain EAC honestly instead of shouting undetected.',
    date: 'Aug 9, 2026',
    verified: true,
  },
];

export function getReviewStats(items: Review[] = reviews) {
  const count = items.length;
  const sum = items.reduce((acc, r) => acc + r.rating, 0);
  const average = count ? Math.round((sum / count) * 10) / 10 : 0;
  const fiveStar = items.filter((r) => r.rating === 5).length;
  return { count, average, fiveStar, verified: items.filter((r) => r.verified).length };
}

export function getRatingBreakdown(items: Review[] = reviews) {
  const total = items.length || 1;
  return ([5, 4, 3, 2, 1] as const).map((stars) => {
    const count = items.filter((r) => r.rating === stars).length;
    return {
      stars,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
}

export function getReviewProducts(items: Review[] = reviews) {
  return [...new Set(items.map((r) => r.product))];
}

/** Stable pill order on /reviews/ (matches product lineup). */
export const reviewProductFilterOrder = [
  'Squad ESP',
  'Squad Pro',
  'HWID Spoofer',
  'Loadout preview',
  'UGC Recovery',
] as const;

export function getReviewProductFilters(items: Review[] = reviews) {
  const present = new Set(items.map((r) => r.product));
  return reviewProductFilterOrder.filter((name) => present.has(name));
}