// Shop items, drawn as SVG. "mark" is the print on the garment.
const TONE = { Black: '#1b1b1d', White: '#f4f3f1', Stone: '#b9afa6', Grey: '#8f8c93', Charcoal: '#3c3c42', Purple: '#7258d8' };
const goods = (kind, tone, mark) => {
  const c = TONE[tone], dark = ['Black', 'Charcoal', 'Purple'].includes(tone), ink = tone === 'Purple' ? '#fff' : dark ? '#a493f0' : '#4a35a8', sh = dark ? '#fff' : '#000', fold = d => `<path d="${d}" fill="none" stroke="${sh}" stroke-opacity=".17" stroke-width="1.600" stroke-linecap="round"/>`;
  const word = (y, s = 13) => `<text x="80" y="${y}" text-anchor="middle" font-family="'Courier Prime',Courier,monospace" font-size="${s}" fill="${ink}">outlet.</text>`;
  const step = y => `<g transform="translate(80 ${y})" fill="none" stroke="${ink}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"><circle cy="-19" r="4.500" fill="${ink}" stroke="none"/><path d="M0-11L-2 4M0-9L-13-17M0-9L12-3 19-12M-2 4L-13 12-10 23M-2 4L8 13 18 17"/></g>`;
  const crown = (x, y) => `<path transform="translate(${x} ${y})" d="M-8 5V-5L-4 0 0-7 4 0 8-5V5z" fill="none" stroke="${ink}" stroke-width="1.800" stroke-linejoin="round"/>`;
  const print = mark === 'word' ? word(74) : mark === 'step' ? step(84) : '';
  const G = {
    tee: () => `<path d="M58 28L30 40 16 68l19 10 9-9-2 77h76l-2-77 9 9 19-10-14-28-28-12c-5 10-39 10-44 0z" fill="${c}"/>${fold('M58 28c5 10 39 10 44 0M44 69l3-14M116 69l-3-14M52 138c12 3 20-4 34 0M54 118c8 2 12-2 20 0')}${print}`,
    crop: () => `<path d="M60 40L36 50 24 74l17 8 8-7-1 42h64l-1-42 8 7 17-8-12-24-24-10c-5 9-35 9-40 0z" fill="${c}"/>${fold('M60 40c5 9 35 9 40 0M49 75l3-12M111 75l-3-12M54 110c12 3 20-3 34 0')}${print}`,
    hoodie: () => `<path d="M56 34L34 44 14 118l19 7 14-44-2 65h70l-2-65 14 44 19-7-20-74-22-10z" fill="${c}"/><path d="M54 36C54 10 68 4 80 4s26 6 26 32c-8 12-44 12-52 0z" fill="${c}"/><path d="M62 34c0-17 8-23 18-23s18 6 18 23c-7 8-29 8-36 0z" fill="#000" opacity=".28"/>${fold('M54 36c8 12 44 12 52 0M47 81l4-20M113 81l-4-20M45 138h70M60 136l5-22h30l5 22')}<path d="M73 43v18M87 43v16" stroke="${sh}" stroke-opacity=".4" stroke-width="1.600" stroke-linecap="round"/>${mark === 'step' ? `<g transform="translate(0 6)">${step(84)}</g>` : mark === 'word' ? word(84) : ''}`,
    zip: () => G.hoodie() + `<path d="M80 41v105" stroke="#d9d6de" stroke-width="2.200" stroke-dasharray="1.500 1"/>${crown(98, 68)}`,
    beanie: () => `<path d="M32 104C28 48 52 20 80 20s52 28 48 84z" fill="${c}"/>${fold('M80 20c-2 30-2 50 0 84M56 30c-8 24-10 48-8 74M104 30c8 24 10 48 8 74')}<rect x="25" y="96" width="110" height="44" rx="7" fill="${c}"/><rect x="25" y="96" width="110" height="44" rx="7" fill="${sh}" opacity=".08"/><text x="80" y="127" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-weight="900" font-size="24" letter-spacing="2" fill="${ink}">OUT</text>`,
    cap: () => `<path d="M34 92C34 52 56 36 80 36s46 16 46 56z" fill="${c}"/><path d="M34 90c26-10 66-10 92 0 14 6 20 16 14 20-34-14-86-14-120 0-6-4 0-14 14-20z" fill="${c}"/><path d="M34 90c26-10 66-10 92 0 14 6 20 16 14 20-34-14-86-14-120 0-6-4 0-14 14-20z" fill="${sh}" opacity=".12"/>${fold('M80 36v48M58 42c-6 14-8 28-8 43M102 42c6 14 8 28 8 43')}<circle cx="80" cy="36" r="3" fill="${c}"/>${crown(80, 66)}`,
    legs: () => `<path d="M54 14h52l8 62-8 72H88L80 66l-8 82H54l-8-72z" fill="${c}"/><rect x="53" y="13" width="54" height="13" rx="3" fill="${sh}" opacity=".12"/>${fold('M80 28v38M56 78l6 2M104 78l-6 2')}<text transform="translate(103 92) rotate(86)" font-family="'Courier Prime',Courier,monospace" font-size="11" fill="${ink}">outlet.</text>`
  };
  return `<svg viewBox="0 0 160 160" aria-hidden="true">${G[kind]()}</svg>`;
};
