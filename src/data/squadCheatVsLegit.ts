export interface SquadCheatVsLegitRow {
  id: string;
  feature: string;
  withCheat: string;
  vanilla: string;
}

export const squadCheatVsLegit = {
  eyebrow: 'Squad hacks vs vanilla Squad',
  titlePrimary: 'Squad hacks',
  titleAccentLines: ['With more', 'information'] as const,
  colCheat: 'With Squad hacks (Lite / Pro)',
  colVanilla: 'Standard Squad',
  footnote:
    'External loader overlays—Lite for ESP and radar, Pro for script and recoil control modules. Ban risk always applies; check live status before you queue.',
  rows: [
    {
      id: 'aiming',
      feature: 'Aiming',
      withCheat:
        'Pro script and movement assist can help target acquisition with configurable FOV, smoothing, and target priority.',
      vanilla: 'Manual aiming and crosshair placement only.',
    },
    {
      id: 'awareness',
      feature: 'Player awareness',
      withCheat:
        'Player ESP shows boxes, names, health, and distance—plus spawn timer callouts on Lite and Pro.',
      vanilla: 'Sight, audio, and the default HUD only.',
    },
    {
      id: 'cover',
      feature: 'Cover',
      withCheat:
        'ESP-style overlays can keep tracked player info visible through walls and terrain (when enabled in your preset).',
      vanilla: 'Enemies and objectives disappear behind cover as normal.',
    },
    {
      id: 'movement',
      feature: 'Movement awareness',
      withCheat: '2D radar and FOV helper give a supported top-down picture of nearby threats and rotations.',
      vanilla: 'Standard camera, minimap, and map knowledge.',
    },
    {
      id: 'config',
      feature: 'Configuration',
      withCheat: 'Portal profiles, hotkeys, and cloud config backups store Lite and Pro feature combinations.',
      vanilla: 'Only in-game settings and keybinds—no overlay presets.',
    },
  ] satisfies SquadCheatVsLegitRow[],
} as const;