import { blogPostPath, productPath } from '../utils/path';

export interface ProductHubCompareSection {
  id: string;
  heading: string;
  /** HTML with internal links */
  html: string;
}

export const productHubIntroHtml = `Everything you can buy for Squad on Windows 10 and 11 lives here. Lite and Pro are the combat tiers: ESP and radar first, then aim help on Pro. <a href="${productPath('hwid-spoofer')}">HWID Spoofer</a>, <a href="${productPath('ugc')}">UGC recovery</a>, <a href="${productPath('unlock-all')}">Loadout preview</a>, and <a href="${productPath('cloud-dma')}">Cloud DMA</a> are separate when you need hardware, appeals, skins, or DMA instead of a tier upgrade.`;

export const productHubCompareSections: ProductHubCompareSection[] = [
  {
    id: 'lite-walkthrough',
    heading: 'ESP and radar: Lite tier walkthrough',
    html: `<a href="${productPath('lite')}">Squad Lite</a> is the awareness package: player ESP, spawn timer callouts, objective markers, and a 2D radar for invasion and public servers. No aim automation, so you still play your own game. Plans, loader status, and setup notes are on the Lite page before you checkout.`,
  },
  {
    id: 'pro-walkthrough',
    heading: 'Combat: Pro tier walkthrough',
    html: `<a href="${productPath('pro')}">Squad Pro</a> is Lite plus fight tools: movement assist, target priority, FOV caps, and recoil profiles when you want help winning trades, not just seeing them. The Pro page walks through presets and what patch days usually look like.`,
  },
  {
    id: 'lite-vs-pro',
    heading: 'Lite vs Pro: which tier fits your queues?',
    html: `Pick Lite if you mostly need callouts and rotate reads. Pick Pro if you see fights coming but still lose them. A lot of squads live on Lite daily; solo players who fight every zone often move to Pro. Both checkout through <a href="/go/squad/">combat access</a>. Still torn? The <a href="${blogPostPath('lite-vs-pro')}">Lite vs Pro guide</a> lists modules side by side.`,
  },
];