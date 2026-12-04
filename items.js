/* Items and weapons Henry can carry.
   n: name   k: kind (weapon | tool | keepsake | map | food | token | disguise)   d: description
   i: line icon, drawn on a 48x48 grid
   img: optional painted picture, e.g. img:'assets/items/nail.png'. When set, it replaces the drawn art
        on the item card (dark navy background, object centred, transparent or dark backdrop works best). */
window.ITEMS={
  amulet:{n:'Atticus’s Amulet',k:'keepsake',d:'A tiny bronze sword on a string. The only thing Henry has from home.',
    i:'<path d="M14 5 24 17 34 5"/><circle cx="24" cy="18.6" r="1.8"/><path d="M24 20.4v3.1M18.5 23.8h11"/><path d="M22 24.4h4v13l-2 4.6-2-4.6z"/><path d="M24 26.5v10" opacity=".5"/>'},
  nail:{n:'Bent Nail',k:'tool',d:'Pried from a wagon board. A key for any lock, if you are patient.',
    i:'<path d="M10.5 9h14"/><path d="M15 9.2v2.3h5V9.2"/><path d="M17.5 11.5v13c0 6 3.2 9 9 10.8l10 3.6"/><path d="M20.5 11.5v12.5c0 4.4 2.4 6.6 6.8 8l8.6 3.2" opacity=".5"/>'},
  bead:{n:'Lucia’s Bead',k:'keepsake',d:'Green glass with a hairline crack. A gift from a sick woman on the Ash Road.',
    i:'<path d="M5 11c6 9.5 32 9.5 38 0"/><path d="M24 18.2v-3"/><circle cx="24" cy="27.5" r="9.2"/><circle cx="24" cy="27.5" r="2.3"/><path d="M28 19.6l-2 4.2 2.2 2.1-1.5 3.2"/><path d="M18.5 23.5a6.5 6.5 0 0 1 3-3" opacity=".5"/>'},
  sword:{n:'Sword & Shield',k:'weapon',d:'Henry’s arms from the ludus. The shield is a door, not a wall.',
    i:'<path d="M31.5 16.5 43 5l.6 3.6-3.6-.6"/><path d="M27.6 14.2l6.2 6.2M30 18l-3.6 3.6"/><circle cx="19" cy="29" r="12.5"/><circle cx="19" cy="29" r="3.2"/><circle cx="19" cy="29" r="9.5" opacity=".45"/>'},
  net:{n:'Net & Trident',k:'weapon',d:'Henry’s arms from the ludus. Throw at the feet, not the face.',
    i:'<path d="M31 45V18"/><path d="M23 5.5v7c0 3.2 3.5 5.5 8 5.5s8-2.3 8-5.5v-7"/><path d="M31 3.5V18"/><path d="M21.6 8 23 5.5 24.4 8M37.6 8 39 5.5 40.4 8M29.6 6 31 3.5 32.4 6"/><path d="M4 24l20 20M4 32l12 12M4 40l4 4M12 24 4 32M18 26 4 40M22 30 8 44M24 36l-8 8" opacity=".75"/>'},
  knives:{n:'Twin Knives',k:'weapon',d:'Henry’s arms from the ludus. Fast, close and unforgiving.',
    i:'<path d="M21 27 38.5 7c1.2 3.3.2 6.6-2.8 9.6L24 30"/><path d="M19.6 25.6l5.8 5.8"/><path d="M22.5 28.5 12 39l-3-3 10.5-10.5"/><path d="M27 27 9.5 7c-1.2 3.3-.2 6.6 2.8 9.6L24 30"/><path d="M28.4 25.6l-5.8 5.8"/><path d="M25.5 28.5 36 39l3-3-10.5-10.5"/>'},
  figs:{n:'Dried Figs',k:'food',d:'Eleven figs from Titus. Worth more than coin on the road.',
    i:'<path d="M18 14.5c-5.5 3.8-9 9-9 15a9.6 9.6 0 0 0 19.2 0c0-6-3.5-11.2-9-15z"/><path d="M18.6 14.5V10l3-2.5"/><path d="M14 31c.6 2.6 2.4 4 4.6 4.2" opacity=".5"/><path d="M33 19c-4 2.8-6.5 6.6-6.5 11a7 7 0 0 0 14 0c0-4.4-2.5-8.2-6.5-11z"/><path d="M33.5 19v-3.4l2.3-1.8"/>'},
  whetstone:{n:'Whetstone',k:'tool',d:'A sharp blade is a short fight.',
    i:'<path d="M7.5 30.5 32 16.4c2.2-1.3 5-.8 6.3 1.4l2.6 4.5c1.3 2.2.5 5-1.7 6.3L14.7 42.7c-2.2 1.3-5 .5-6.3-1.7l-2.6-4.5c-1.3-2.2-.5-4.7 1.7-6z"/><path d="M12.5 34.6 33.5 22.5M16 38.4l17-9.8" opacity=".5"/><path d="M35 9l2 3M40 8.5l-.5 3.5M43.5 12l-3 1.5" opacity=".75"/>'},
  prybar:{n:'Iron Pry Bar',k:'tool',d:'Short, heavy and made for things that do not want to open.',
    i:'<path d="M14 40 34 11"/><path d="M16.5 41.5 36 13.3" opacity=".45"/><path d="M34 11c2.2-4.2 7.3-4.6 8.5-1.3 1 2.8-1 5.2-3.6 5.1"/><path d="M14 40l-6.5 1.2M14 40l1.2-6.5M15.2 41.2l-5 3"/>'},
  sketch:{n:'Water Gate Sketch',k:'map',d:'Bars, guards and rust, scratched onto bark outside Calder.',
    i:'<path d="M8 39V21a16 14 0 0 1 32 0v18"/><path d="M16 39V11M24 39V7M32 39V11"/><path d="M8 25h32M8 32h32" opacity=".55"/><path d="M4 44c4-2.2 6.5-2.2 10 0s6.5 2.2 10 0 6.5-2.2 10 0 6.5 2.2 10 0"/><path d="M14 36l4 3M31 35l3 4" opacity=".6"/>'},
  ring:{n:'Legate’s Ring',k:'token',d:'The Legate’s gold ring. Soldiers step aside for it.',
    i:'<circle cx="24" cy="30.5" r="11.5"/><circle cx="24" cy="30.5" r="8.3"/><path d="M18.5 19.6 24 11l5.5 8.6z"/><path d="M18.5 19.6h11M24 11v8.6" opacity=".55"/><path d="M33 9.5l1.6-2.5M37 13l2.6-1M36 17.5l2.8.6" opacity=".7"/>'},
  gladius:{n:'Gladius',k:'weapon',d:'A real legionary sword. No more wood.',
    i:'<path d="M24 3.5 27.6 10v19.5h-7.2V10z"/><path d="M24 7.5v21" opacity=".5"/><path d="M14.5 29.5h19c0 1.8-1.4 2.6-3 2.6h-13c-1.6 0-3-.8-3-2.6z"/><path d="M21.8 32.1v7.4h4.4v-7.4"/><path d="M21.8 34.6h4.4M21.8 37h4.4" opacity=".5"/><circle cx="24" cy="42.2" r="2.7"/>'},
  cloak:{n:'Cloak & Helmet',k:'disguise',d:'A red cloak and a helmet that smells of feet. Close enough to pass.',
    i:'<path d="M12 33c0-10 5.2-16 12-16s12 6 12 16"/><path d="M8 33h32"/><path d="M14.5 33v7.5l5 2.5M33.5 33v7.5l-5 2.5"/><path d="M17 19C18.5 10 30.5 7.5 35 13.5"/><path d="M19.5 14.5 17.5 10M23.5 11.5l-1-4.2M27.5 10.5l.8-4.3M31.5 11.5l2.4-3.6" opacity=".7"/><path d="M24 17v16" opacity=".45"/>'},
  tunnelmap:{n:'Aurora’s Tunnel Map',k:'map',d:'Her father’s secret passages under Calder, drawn on linen.',
    i:'<path d="M5 12l12-4 14 4 12-4v28l-12 4-14-4-12 4z"/><path d="M17 8v28M31 12v28" opacity=".5"/><path d="M10 31c4-2 4-8 9-9s7 4 11 2 6-6 8-9" stroke-dasharray="2.2 2.6"/><path d="M35.5 12.5l4 4M39.5 12.5l-4 4"/><circle cx="10" cy="31" r="1.4"/>'},
  token:{n:'Broken-Chain Token',k:'token',d:'Iron, stamped with a broken chain. The gladiators will know it.',
    i:'<circle cx="24" cy="24" r="18.5"/><circle cx="24" cy="24" r="15" opacity=".45"/><rect x="10.5" y="20" width="10.5" height="8" rx="4"/><rect x="27" y="20" width="10.5" height="8" rx="4"/><path d="M23.2 17.5l.8 2.6M24.8 30.5l-.8-2.6M22.5 24h3" opacity=".7"/>'}
};
