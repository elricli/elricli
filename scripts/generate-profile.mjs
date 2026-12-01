import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.argv[2] || new URL('../assets', import.meta.url).pathname);
fs.mkdirSync(OUT_DIR, { recursive: true });

const JOIN_DATE = '2015-02-27';
function calcGithubDays(now = new Date()) {
  const shanghaiMs = now.getTime() + 8 * 3600 * 1000;
  const shanghaiDate = new Date(shanghaiMs).toISOString().slice(0, 10);
  const diff = Math.floor(
    (new Date(`${shanghaiDate}T00:00:00Z`) - new Date(`${JOIN_DATE}T00:00:00Z`)) / 86400000
  );
  return String(diff);
}

const PROFILE = {
  githubDays: calcGithubDays(),
  greeting: 'Hi,',
  intro: "I'm Elric Li",
  motto: 'Becoming A Builder With Taste',
  repos: [
    { name: 'skills', desc: 'Agent skills & workflow harness' },
    { name: 'jumpserver-cli', desc: 'CLI client for JumpServer' },
  ],
};

const GLYPHS_5X7 = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  a: ['0000', '0000', '0110', '0001', '0111', '1001', '0111'],
  b: ['1000', '1000', '1110', '1001', '1001', '1001', '1110'],
  c: ['0000', '0000', '0111', '1000', '1000', '1000', '0111'],
  d: ['0001', '0001', '0111', '1001', '1001', '1001', '0111'],
  e: ['0000', '0000', '0110', '1001', '1111', '1000', '0111'],
  f: ['0011', '0100', '1110', '0100', '0100', '0100', '0100'],
  g: ['0000', '0000', '0111', '1001', '0111', '0001', '0110'],
  h: ['1000', '1000', '1110', '1001', '1001', '1001', '1001'],
  i: ['1', '0', '1', '1', '1', '1', '1'],
  j: ['001', '000', '001', '001', '001', '101', '010'],
  k: ['1000', '1000', '1001', '1010', '1100', '1010', '1001'],
  l: ['10', '10', '10', '10', '10', '10', '01'],
  m: ['00000', '00000', '11010', '10101', '10101', '10101', '10001'],
  n: ['0000', '0000', '1110', '1001', '1001', '1001', '1001'],
  o: ['0000', '0000', '0110', '1001', '1001', '1001', '0110'],
  p: ['0000', '0000', '1110', '1001', '1110', '1000', '1000'],
  q: ['0000', '0000', '0111', '1001', '0111', '0001', '0001'],
  r: ['0000', '0000', '1011', '1100', '1000', '1000', '1000'],
  s: ['0000', '0000', '0111', '1000', '0110', '0001', '1110'],
  t: ['010', '010', '111', '010', '010', '010', '001'],
  u: ['0000', '0000', '1001', '1001', '1001', '1001', '0111'],
  v: ['00000', '00000', '10001', '10001', '10001', '01010', '00100'],
  w: ['00000', '00000', '10001', '10001', '10101', '10101', '01010'],
  x: ['0000', '0000', '1001', '0110', '0110', '1001', '1001'],
  y: ['0000', '0000', '1001', '1001', '0111', '0001', '0110'],
  z: ['0000', '0000', '1111', '0010', '0100', '1000', '1111'],
  '0': ['0110', '1001', '1011', '1101', '1001', '1001', '0110'],
  '1': ['010', '110', '010', '010', '010', '010', '111'],
  '2': ['0110', '1001', '0001', '0010', '0100', '1000', '1111'],
  '3': ['1110', '0001', '0001', '0110', '0001', '0001', '1110'],
  '4': ['1001', '1001', '1001', '1111', '0001', '0001', '0001'],
  '5': ['1111', '1000', '1110', '0001', '0001', '1001', '0110'],
  '6': ['0110', '1000', '1110', '1001', '1001', '1001', '0110'],
  '7': ['1111', '0001', '0010', '0100', '0100', '0100', '0100'],
  '8': ['0110', '1001', '1001', '0110', '1001', '1001', '0110'],
  '9': ['0110', '1001', '1001', '0111', '0001', '0001', '0110'],
  "'": ['1', '1', '0', '0', '0', '0', '0'],
  '.': ['0', '0', '0', '0', '0', '0', '1'],
  ',': ['00', '00', '00', '00', '00', '01', '10'],
  '-': ['000', '000', '000', '111', '000', '000', '000'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
};

const GLYPHS_3X5 = {
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '101', '101', '101'],
  N: ['111', '101', '101', '101', '101'],
  O: ['010', '101', '101', '101', '010'],
  P: ['110', '101', '110', '100', '100'],
  Q: ['010', '101', '101', '111', '011'],
  R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '101', '111', '101'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '001', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  '[': ['11', '10', '10', '10', '11'],
  ']': ['11', '01', '01', '01', '11'],
  '&': ['010', '101', '010', '101', '011'],
  '-': ['000', '000', '111', '000', '000'],
  ' ': ['00', '00', '00', '00', '00'],
};

function measurePixelText(text, unit, gap = 1, font = GLYPHS_5X7) {
  let totalUnits = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = font === GLYPHS_3X5 ? text[i].toUpperCase() : text[i];
    const g = font[ch] || font[' '];
    totalUnits += g[0].length;
    if (i < text.length - 1) totalUnits += gap;
  }
  return totalUnits * unit;
}

function renderPixelText(
  text,
  startX,
  startY,
  unit,
  fill,
  { shadowFill = null, gap = 1, align = 'left', font = GLYPHS_5X7 } = {}
) {
  const width = measurePixelText(text, unit, gap, font);
  let cursorX = startX;
  if (align === 'right') cursorX = startX - width;
  else if (align === 'center') cursorX = Math.round(startX - width / 2);

  const shadowRects = [];
  const mainRects = [];
  for (let i = 0; i < text.length; i++) {
    const ch = font === GLYPHS_3X5 ? text[i].toUpperCase() : text[i];
    const g = font[ch] || font[' '];
    const gw = g[0].length;
    for (let r = 0; r < g.length; r++) {
      let c = 0;
      while (c < gw) {
        if (g[r][c] !== '1') {
          c++;
          continue;
        }
        let run = 1;
        while (c + run < gw && g[r][c + run] === '1') run++;
        const rx = cursorX + c * unit;
        const ry = startY + r * unit;
        if (shadowFill) {
          shadowRects.push(
            `<rect x="${rx + unit}" y="${ry + unit}" width="${run * unit}" height="${unit}" fill="${shadowFill}"/>`
          );
        }
        mainRects.push(
          `<rect x="${rx}" y="${ry}" width="${run * unit}" height="${unit}" fill="${fill}"/>`
        );
        c += run;
      }
    }
    cursorX += (gw + gap) * unit;
  }
  return shadowRects.join('') + mainRects.join('');
}

function renderPixelBorder(x, y, w, h, step, borderColor, bgColor, opacity = 1) {
  const op = opacity < 1 ? ` fill-opacity="${opacity}"` : '';
  return `
    <rect x="${x + step}" y="${y + step}" width="${w - step * 2}" height="${h - step * 2}" fill="${bgColor}"${op}/>
    <rect x="${x + step * 2}" y="${y}" width="${w - step * 4}" height="${step}" fill="${borderColor}"/>
    <rect x="${x + step * 2}" y="${y + h - step}" width="${w - step * 4}" height="${step}" fill="${borderColor}"/>
    <rect x="${x}" y="${y + step * 2}" width="${step}" height="${h - step * 4}" fill="${borderColor}"/>
    <rect x="${x + w - step}" y="${y + step * 2}" width="${step}" height="${h - step * 4}" fill="${borderColor}"/>
    <rect x="${x + step}" y="${y + step}" width="${step}" height="${step}" fill="${borderColor}"/>
    <rect x="${x + w - step * 2}" y="${y + step}" width="${step}" height="${step}" fill="${borderColor}"/>
    <rect x="${x + step}" y="${y + h - step * 2}" width="${step}" height="${step}" fill="${borderColor}"/>
    <rect x="${x + w - step * 2}" y="${y + h - step * 2}" width="${step}" height="${step}" fill="${borderColor}"/>
  `;
}

function createPixelCanvas(w, h) {
  const grid = Array.from({ length: h }, () => Array(w).fill(null));
  const set = (x, y, color) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix >= 0 && ix < w && iy >= 0 && iy < h) grid[iy][ix] = color;
  };
  const fillRect = (x, y, rw, rh, color) => {
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) set(x + dx, y + dy, color);
    }
  };
  const fillEllipse = (cx, cy, rx, ry, color) => {
    for (let dy = -ry; dy <= ry; dy++) {
      for (let dx = -rx; dx <= rx; dx++) {
        if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1) set(cx + dx, cy + dy, color);
      }
    }
  };
  const stampSprite = (sprite, x0, y0, colorMap, mul = 2) => {
    for (let r = 0; r < sprite.length; r++) {
      for (let c = 0; c < sprite[r].length; c++) {
        const ch = sprite[r][c];
        const col = colorMap[ch];
        if (col) fillRect(x0 + c * mul, y0 + r * mul, mul, mul, col);
      }
    }
  };
  const toSvg = (offsetX, offsetY, scale) => {
    const rects = [];
    for (let y = 0; y < h; y++) {
      let x = 0;
      while (x < w) {
        const col = grid[y][x];
        if (!col) {
          x++;
          continue;
        }
        let run = 1;
        while (x + run < w && grid[y][x + run] === col) run++;
        rects.push(
          `<rect x="${offsetX + x * scale}" y="${offsetY + y * scale}" width="${run * scale}" height="${scale}" fill="${col}"/>`
        );
        x += run;
      }
    }
    return rects.join('');
  };
  return { w, h, grid, set, fillRect, fillEllipse, stampSprite, toSvg };
}

// Hand-crafted crisp outlined 16-bit sprites inspired by user's reference sheet (image 2)
// Legend: O=outline, L=leafTip/hi, H=leafHi, M=leafMid, D=leafDark, T=trunkHi, B=trunkMid, K=trunkDark
const SPRITE_OAK = [
  '.....OOOOOO.....',
  '...OOLLHHMMOO...',
  '..OLLHHHMMMMMO..',
  '.OLHHHLHHMMMMDO.',
  '.OHHHMMMMMMMDDO.',
  'OOHHMMMMHHMMMDOO',
  'OHHMMMMHHHMMMDDO',
  'OMMMMMMMHHMMMDDO',
  'OMMMMDDMMMMDDDDO',
  '.ODDDDDMMMMDDDO.',
  '..OODDDDDDDDDO..',
  '....OOOKBTOOO...',
  '......OKBTO.....',
  '......OKBTO.....',
  '.....OKBBTKO....',
  '....OOKBBTKOO...',
  '...OOOOOOOOOOO..',
];

const SPRITE_PINE = [
  '.......OO.......',
  '......OLHO......',
  '.....OLHHMO.....',
  '....OLHHMMDO....',
  '...OOHHMMMDOO...',
  '....OOHMMDOO....',
  '...OLHHMMMDO....',
  '..OLHHMMMMDDO...',
  '.OOHHMMHHMDDOO..',
  '...OOHMMMDOO....',
  '..OLHHMMMMDDO...',
  '.OLHHMMMMMMDDO..',
  'OOHHMMMMMMDDDOO.',
  'OODDDDDDDDDDDDO.',
  '.....OOKBTO.....',
  '....OOKBBTKO....',
  '...OOOOOOOOOO...',
];

const SPRITE_BUSH = [
  '....OOOOO.......',
  '..OOLLHHMOO.OO..',
  '.OLHHHMMMMOOHMO.',
  'OOHHMMMMMMHHMMDO',
  'OHHMMMHHMMMMMDDO',
  'OMMMMMHHMMMMDDDO',
  'ODDDMMMMMMDDDDDO',
  '.OODDDDDDDDDDOO.',
  '..OOOOOOOOOOOO..',
];

const SPRITE_LOG = [
  '.OOOOOOOOOOOOOO.',
  'OTBTOOOBBBBBBBBO',
  'OBKBOBTTTTTTTTBO',
  'OTBBOBBBBBBBBBBO',
  'OBKBOBKKKKKKKKBO',
  '.OOOOOOOOOOOOOO.',
];

const SPRITE_DAISY = [
  '..OO..OO..',
  '.OWWOOOWO.',
  'OWWYYYYWWO',
  '.OWWYYWWO.',
  '..OOWWOO..',
  '...OHMO...',
  '..OOHMDO..',
  '...OOOO...',
];

const SPRITE_MUSHROOM = [
  '..OOOO..',
  '.OBCCBO.',
  'OBBCBBBO',
  'OOBBBBOO',
  '..OKTO..',
  '..OKTO..',
  '..OOOO..',
];

const SPRITE_GRASS_TUFT = [
  '..O...O..',
  '.OHO.OHO.',
  'OOHMOOHMO',
  'OMHMOMHMO',
  '.ODMDMDO.',
  '..OOOOO..',
];

function buildOutlinedCloudGroup(x0, y0, scale, pal, cls, mul = 2) {
  const sprite = [
    '.....OOOOOO.....',
    '...OOWWWWWWO....',
    '..OWWWWWWWWWO...',
    '.OOWWWWWWWWWOO..',
    'OWWWWWWWWSSWWWO.',
    'OWWSSWWWWSSWWWO.',
    'OSSSSSSSSSSSSSO.',
    '.OOOOOOOOOOOOO..',
  ];
  const cmap = { O: pal.cloudOutline, W: pal.cloudHi, S: pal.cloudShade };
  const rects = [];
  for (let r = 0; r < sprite.length; r++) {
    for (let c = 0; c < sprite[r].length; c++) {
      const col = cmap[sprite[r][c]];
      if (col) {
        rects.push(
          `<rect x="${(x0 + c * mul) * scale}" y="${(y0 + r * mul) * scale}" width="${mul * scale}" height="${mul * scale}" fill="${col}"/>`
        );
      }
    }
  }
  return `<g class="${cls}">${rects.join('')}</g>`;
}

function drawArchedWindow2x(cv, wx, wy, pal) {
  cv.fillRect(wx + 5, wy, 8, 2, pal.outline);
  cv.fillRect(wx + 3, wy + 2, 12, 2, pal.outline);
  cv.fillRect(wx + 1, wy + 4, 16, 2, pal.outline);
  cv.fillRect(wx, wy + 6, 18, 14, pal.outline);
  cv.fillRect(wx + 5, wy + 1, 8, 2, pal.trim);
  cv.fillRect(wx + 3, wy + 3, 12, 2, pal.trim);
  cv.fillRect(wx + 1, wy + 5, 16, 14, pal.trim);
  cv.fillRect(wx + 5, wy + 3, 8, 2, pal.winWarm);
  cv.fillRect(wx + 3, wy + 5, 12, 12, pal.winWarm);
  cv.fillRect(wx + 4, wy + 6, 10, 10, pal.winCore);
  cv.fillRect(wx + 8, wy + 3, 2, 14, pal.trimDark);
  cv.fillRect(wx + 3, wy + 8, 12, 2, pal.trimDark);
  cv.fillRect(wx + 3, wy + 13, 12, 1, pal.trimDark);
  cv.fillRect(wx - 2, wy + 19, 22, 2, pal.trim);
  cv.fillRect(wx - 2, wy + 21, 22, 1, pal.outline);
}

function drawBrickChimney2x(cv, cx, topY, bottomY, w, pal) {
  for (let y = topY; y < bottomY; y++) {
    const brickRow = Math.floor((y - topY) / 4);
    const mortarY = (y - topY) % 4 === 0;
    for (let x = 0; x < w; x++) {
      if (x === 0 || x === w - 1) {
        cv.set(cx + x, y, pal.outline);
        continue;
      }
      const mortarX = (x + (brickRow % 2) * 4) % 8 === 0;
      if (mortarY || mortarX) {
        cv.set(cx + x, y, pal.brickMortar);
      } else {
        let col = pal.brickMid;
        if (x >= w - 5) col = pal.brickDark;
        else if ((brickRow + Math.floor(x / 8)) % 3 === 0) col = pal.brickHi;
        cv.set(cx + x, y, col);
      }
    }
  }
  cv.fillRect(cx - 2, topY - 4, w + 4, 4, pal.brickDark);
  cv.fillRect(cx - 1, topY - 3, w + 2, 2, pal.brickHi);
  cv.fillRect(cx - 2, topY - 5, w + 4, 1, pal.outline);
  cv.fillRect(cx - 2, topY, w + 4, 1, pal.outline);
  cv.fillRect(cx - 1, topY + 6, w + 2, 2, pal.brickDark);
}

function drawTwinGableCabin25D(cv, baseX, groundY, pal) {
  const w = 132;
  const gableW = 48;
  const ridgeTop = groundY - 120;
  const gableWallTop = groundY - 70;
  const awningTop = groundY - 45;

  cv.fillRect(baseX + 6, groundY - 2, w + 16, 7, pal.groundShadow);

  const chimX = baseX + w;
  const chimTop = groundY - 108;
  drawBrickChimney2x(cv, chimX, chimTop, groundY - 1, 19, pal);

  cv.fillRect(baseX + 48, ridgeTop + 18, 36, 44, pal.roofShade);
  for (let x = baseX + 50; x < baseX + 84; x += 5) {
    cv.fillRect(x, ridgeTop + 18, 1, 44, pal.roofLine);
  }
  cv.fillRect(baseX + 48, ridgeTop + 17, 36, 1, pal.outline);
  cv.fillRect(baseX + 48, ridgeTop + 30, 36, 3, pal.trim);

  const drawGable = (gx) => {
    const ridgeX = gx + Math.floor(gableW / 2);
    const roofDepth = 50;
    for (let dy = 0; dy < roofDepth; dy++) {
      const y = ridgeTop + dy;
      const spread = Math.min(Math.floor(gableW / 2), Math.floor((dy / 26) * (gableW / 2)) + 2);
      for (let x = ridgeX - spread; x < ridgeX - 1; x++) {
        const stripe = (x + Math.floor(dy * 0.72)) % 6 === 0;
        cv.set(x, y, stripe ? pal.roofLine : pal.roofLight);
      }
      for (let x = ridgeX + 2; x <= ridgeX + spread; x++) {
        const stripe = (x - Math.floor(dy * 0.72)) % 6 === 0;
        cv.set(x, y, stripe ? pal.roofDarkLine : pal.roofMid);
      }
      cv.fillRect(ridgeX - 1, y, 3, 1, pal.trim);
      cv.set(ridgeX + 1, y, pal.trimDark);
      cv.set(ridgeX - spread - 1, y, pal.outline);
      cv.set(ridgeX + spread + 1, y, pal.outline);
    }
    const pedH = 24;
    for (let r = 0; r < pedH; r++) {
      const y = gableWallTop - r;
      const half = Math.max(0, Math.floor(((pedH - r) / pedH) * (gableW / 2)));
      cv.fillRect(ridgeX - half, y, half * 2 + 1, 1, r % 5 === 0 ? pal.wallLine : pal.wall);
      cv.fillRect(ridgeX - half - 2, y, 3, 1, pal.trim);
      cv.fillRect(ridgeX + half, y, 3, 1, pal.trimDark);
      cv.set(ridgeX - half - 3, y, pal.outline);
      cv.set(ridgeX + half + 3, y, pal.outline);
    }
  };
  drawGable(baseX);
  drawGable(baseX + 84);

  cv.fillRect(baseX, gableWallTop, w, 26, pal.wall);
  for (let y = gableWallTop + 4; y < gableWallTop + 26; y += 5) {
    cv.fillRect(baseX, y, w, 1, pal.wallLine);
  }
  cv.fillRect(baseX, gableWallTop, 3, 26, pal.wallShade);
  cv.fillRect(baseX + w - 3, gableWallTop, 3, 26, pal.wallShade);

  drawArchedWindow2x(cv, baseX + 15, gableWallTop - 7, pal);
  drawArchedWindow2x(cv, baseX + 99, gableWallTop - 7, pal);

  const awningH = 16;
  for (let y = awningTop; y < awningTop + awningH; y++) {
    for (let x = baseX - 4; x < baseX + w + 4; x++) {
      const stripe = (x - baseX) % 8 < 4;
      let col = stripe ? pal.roofLight : pal.roofMid;
      if (y === awningTop || y === awningTop + awningH - 1) col = pal.outline;
      else if (y === awningTop + 1 || y === awningTop + awningH - 2) col = pal.trimDark;
      else if (y === awningTop + awningH - 3) col = pal.roofShade;
      cv.set(x, y, col);
    }
  }
  cv.fillRect(baseX - 4, awningTop, 1, awningH, pal.outline);
  cv.fillRect(baseX + w + 3, awningTop, 1, awningH, pal.outline);

  const porchTop = awningTop + awningH;
  const porchH = groundY - porchTop;
  cv.fillRect(baseX + 2, porchTop, w - 4, porchH, pal.porchBg);
  for (let py = porchTop + 3; py < groundY; py += 5) {
    cv.fillRect(baseX + 2, py, w - 4, 1, pal.porchLine);
  }

  const lwX = baseX + 12;
  const lwY = porchTop + 4;
  cv.fillRect(lwX, lwY, 30, 17, pal.outline);
  cv.fillRect(lwX + 1, lwY + 1, 28, 15, pal.trim);
  cv.fillRect(lwX + 3, lwY + 3, 24, 11, pal.winWarm);
  cv.fillRect(lwX + 4, lwY + 4, 22, 9, pal.winCore);
  cv.fillRect(lwX + 10, lwY + 3, 2, 11, pal.trimDark);
  cv.fillRect(lwX + 18, lwY + 3, 2, 11, pal.trimDark);
  cv.fillRect(lwX + 3, lwY + 8, 24, 2, pal.trimDark);
  cv.fillRect(lwX - 1, lwY + 16, 32, 2, pal.trim);

  const doorX = baseX + 55;
  const doorY = porchTop + 3;
  cv.fillRect(doorX, doorY, 20, porchH - 3, pal.outline);
  cv.fillRect(doorX + 2, doorY + 2, 16, porchH - 5, pal.door);
  cv.fillRect(doorX + 6, doorY + 5, 8, 8, pal.trimDark);
  cv.fillRect(doorX + 7, doorY + 6, 6, 6, pal.winWarm);
  cv.fillRect(doorX + 8, doorY + 7, 4, 4, pal.winCore);
  cv.fillRect(doorX + 15, doorY + 15, 2, 2, pal.winCore);
  for (const fx of [doorX - 5, doorX + 22]) {
    cv.fillRect(fx, doorY + 7, 3, 2, pal.flower);
    cv.fillRect(fx, doorY + 9, 3, 2, pal.leafHi);
    cv.fillRect(fx + 1, doorY + 11, 1, 2, pal.trim);
  }

  const trX = baseX + 86;
  const trY = porchTop + 3;
  const trW = 34;
  const trH = porchH - 4;
  for (let tx = trX; tx <= trX + trW; tx += 5) cv.fillRect(tx, trY, 1, trH, pal.trim);
  for (let ty = trY; ty <= trY + trH; ty += 5) cv.fillRect(trX, ty, trW + 1, 1, pal.trim);
  const vineClusters = [
    [2, 19], [5, 15], [8, 11], [11, 17], [14, 9], [17, 14],
    [20, 7], [23, 13], [26, 18], [29, 10], [31, 15], [12, 20],
    [19, 19], [25, 6], [6, 20], [28, 20],
  ];
  for (const [vx, vy] of vineClusters) {
    if (vy < trH) {
      cv.fillRect(trX + vx, trY + vy, 3, 3, (vx + vy) % 2 === 0 ? pal.leafHi : pal.leafMid);
      cv.set(trX + vx + 1, trY + vy, pal.leafTip);
    }
  }

  const posts = [baseX + 2, baseX + 47, baseX + 80, baseX + w - 6];
  for (const px of posts) {
    cv.fillRect(px, porchTop, 4, porchH, pal.trim);
    cv.fillRect(px, porchTop, 1, porchH, pal.outline);
    cv.fillRect(px + 3, porchTop, 1, porchH, pal.trimDark);
  }
  cv.fillRect(baseX + 2, groundY - 9, 46, 2, pal.trim);
  cv.fillRect(baseX + 2, groundY - 10, 46, 1, pal.outline);
  cv.fillRect(baseX + 2, groundY - 3, 46, 3, pal.trimDark);
  for (let rx = baseX + 7; rx < baseX + 46; rx += 5) {
    cv.fillRect(rx, groundY - 7, 2, 4, pal.trim);
  }

  cv.fillRect(baseX + 49, groundY - 5, 32, 2, pal.roofMid);
  cv.fillRect(baseX + 49, groundY - 3, 32, 2, pal.trimDark);
  cv.fillRect(baseX + 48, groundY - 1, 34, 2, pal.trim);
  cv.fillRect(baseX + 48, groundY + 1, 34, 2, pal.outline);
  cv.fillRect(baseX + 47, groundY + 3, 36, 2, pal.roofMid);
  cv.fillRect(baseX + 47, groundY + 5, 36, 1, pal.outline);

  return { chimX: chimX + 8, chimTop: chimTop - 5 };
}

function drawAnchoredPierAndBoat(cv, pierX, pierTopY, pal) {
  // Pier firmly anchored on land (y = pierTopY .. pierTopY+14 is ON LAND overlapping the dirt path,
  // then projects south over the shoreline cliff into the water down to pierTopY + 34!)
  const pierW = 28;
  const pierLen = 32;
  const pierBotY = pierTopY + pierLen;

  // Water shadow cast beneath overhanging front of pier
  cv.fillRect(pierX + 4, pierBotY - 2, pierW, 7, pal.waterDeep);

  // Two front support pilings descending into water with foam collars
  for (const px of [pierX + 2, pierX + pierW - 6]) {
    cv.fillRect(px, pierBotY, 4, 10, pal.outline);
    cv.fillRect(px + 1, pierBotY, 2, 9, pal.trunkDark);
    cv.fillRect(px - 1, pierBotY + 9, 6, 1, pal.waterFoam);
  }

  // Main wooden pier deck (horizontal planks, crisp dark pixel outline)
  cv.fillRect(pierX, pierTopY, pierW, pierLen, pal.outline);
  cv.fillRect(pierX + 1, pierTopY + 1, pierW - 2, pierLen - 2, pal.pier);
  // Plank seams & sunlit edge highlights
  for (let py = pierTopY + 5; py < pierBotY - 2; py += 5) {
    cv.fillRect(pierX + 1, py, pierW - 2, 1, pal.trunkDark);
    cv.fillRect(pierX + 1, py + 1, pierW - 2, 1, pal.trunkHi);
  }
  // Thickness edge on the front face of the pier (2.5D depth!)
  cv.fillRect(pierX + 1, pierBotY - 3, pierW - 2, 2, pal.trunkDark);

  // Four corner mooring posts rising above the deck (two on land, two at water end)
  const posts = [
    [pierX - 1, pierTopY - 3],
    [pierX + pierW - 4, pierTopY - 3],
    [pierX - 1, pierBotY - 8],
    [pierX + pierW - 4, pierBotY - 8],
  ];
  for (const [px, py] of posts) {
    cv.fillRect(px, py, 5, 7, pal.outline);
    cv.fillRect(px + 1, py + 1, 3, 5, pal.trunkMid);
    cv.fillRect(px + 1, py + 1, 3, 1, pal.roofLight);
  }

  // Mooring rope connecting front-right post to moored wooden rowboat
  const bx = pierX + pierW + 10;
  const by = pierBotY - 6;
  cv.set(pierX + pierW + 1, pierBotY - 3, pal.roofLight);
  cv.set(pierX + pierW + 3, pierBotY - 2, pal.roofLight);
  cv.set(pierX + pierW + 5, pierBotY - 1, pal.roofLight);
  cv.set(pierX + pierW + 7, pierBotY - 1, pal.roofLight);
  cv.set(pierX + pierW + 9, pierBotY - 1, pal.roofLight);

  // Crisp outlined 2.5D pointed wooden rowboat floating cleanly in water
  const boatSprite = [
    '....OOOOOOOOOO....',
    '..OOBBTTBBTTBBOO..',
    '.OBBKKBTKKBTKKBBO.',
    'OBKKBBBTKKBTBBBKKO',
    '.OBBKKBTKKBTKKBBO.',
    '..OOBBTTBBTTBBOO..',
    '....OOOOOOOOOO....',
  ];
  // Soft water shadow & white water-line ripple under boat
  cv.fillEllipse(bx + 18, by + 13, 18, 5, pal.waterDeep);
  cv.fillRect(bx + 5, by + 14, 26, 1, pal.waterFoam);
  cv.stampSprite(
    boatSprite,
    bx,
    by,
    {
      O: pal.outline,
      B: pal.boat,
      T: pal.trunkHi,
      K: pal.trunkDark,
    },
    2
  );
}

function generateFull25D(mode) {
  const dark = mode === 'dark';
  const viewW = 1680;
  const viewH = 816;
  const scale = 3;
  const gw = viewW / scale; // 560
  const gh = viewH / scale; // 272

  const pal = dark
    ? {
        skyTop: '#080D1B',
        skyLow: '#14223D',
        star: '#F8FAFC',
        starDim: '#64748B',
        moon: '#FEF3C7',
        moonGlow: '#374B6B',
        cloudOutline: '#0D1729',
        cloudHi: '#273D63',
        cloudShade: '#192945',
        // 2.5D night meadow
        grassBase: '#162C22',
        grassMid: '#1C382A',
        grassHi: '#274E39',
        grassDark: '#0E1F18',
        groundShadow: '#0C1A14',
        // Winding path
        pathBase: '#453428',
        pathEdge: '#32241C',
        pathHi: '#5A4535',
        stone: '#6B7280',
        stoneHi: '#94A3B8',
        // 2.5D outlined grass/dirt shoreline cliff (matching image 2 top tiles!)
        bankDirt: '#452E22',
        bankDirtHi: '#593C2C',
        bankDark: '#2B1C14',
        waterFoam: '#4E7A9E',
        waterShallow: '#1E3C5C',
        waterMid: '#152B46',
        waterDeep: '#0D1C30',
        waterRipple: '#335982',
        waterWarm: '#E3953D',
        // Outlined sprite foliage & trunks
        outline: '#0A0D14',
        trunkDark: '#2B1B13',
        trunkMid: '#4A3022',
        trunkHi: '#6B4631',
        leafDark: '#102B1E',
        leafMid: '#1C4A32',
        leafHi: '#2C6E46',
        leafTip: '#469962',
        // Cottage
        wall: '#58483E',
        wallLine: '#44372F',
        wallShade: '#362B24',
        roofLight: '#8B8174',
        roofMid: '#6C6359',
        roofShade: '#504942',
        roofLine: '#5B534A',
        roofDarkLine: '#423C36',
        trim: '#7D5438',
        trimDark: '#4D3220',
        door: '#613E26',
        porchBg: '#1D181A',
        porchLine: '#282022',
        winWarm: '#FFB84D',
        winCore: '#FFF5C4',
        brickHi: '#7C4B47',
        brickMid: '#5E3836',
        brickDark: '#422726',
        brickMortar: '#34292B',
        flower: '#F472B6',
        daisyWhite: '#E2E8F0',
        daisyYellow: '#FBBF24',
        mushBlue: '#38BDF8',
        mushCyan: '#7DD3FC',
        smoke: '#64748B',
        pier: '#573927',
        boat: '#6B452F',
        // HUD
        frame: '#FFB84D',
        hudBg: '#09101D',
        hudBorder: '#4A6585',
        hudAccent: '#FFB84D',
        hudGreen: '#4ADE80',
        text: '#F8FAFC',
        subText: '#CBD5E1',
        muted: '#94A3B8',
        shadow: '#04070F',
      }
    : {
        skyTop: '#6BA4D0',
        skyLow: '#A8CFE6',
        sun: '#FFF8E1',
        sunGlow: '#F5E4C3',
        cloudOutline: '#2C4257',
        cloudHi: '#FFFFFF',
        cloudShade: '#C7DFEE',
        // 2.5D daylight meadow
        grassBase: '#58823D',
        grassMid: '#679448',
        grassHi: '#80B058',
        grassDark: '#3E612B',
        groundShadow: '#3A5928',
        // Winding path
        pathBase: '#C7A97E',
        pathEdge: '#9E815B',
        pathHi: '#DBBF97',
        stone: '#A8A29E',
        stoneHi: '#D6D3D1',
        // 2.5D outlined grass/dirt cliff (matching image 2!)
        bankDirt: '#8C5B38',
        bankDirtHi: '#A87047',
        bankDark: '#5E3B22',
        waterFoam: '#D8F0FA',
        waterShallow: '#6BB0CF',
        waterMid: '#5497BA',
        waterDeep: '#427EA1',
        waterRipple: '#BCE0F0',
        waterWarm: '#E5A852',
        // Outlined sprite foliage & trunks
        outline: '#1E2421',
        trunkDark: '#59361F',
        trunkMid: '#7D4E2E',
        trunkHi: '#A1683F',
        leafDark: '#24522A',
        leafMid: '#37783A',
        leafHi: '#57A349',
        leafTip: '#84C95E',
        // Cottage
        wall: '#C8B49E',
        wallLine: '#AE9881',
        wallShade: '#967F69',
        roofLight: '#E8DEC8',
        roofMid: '#C5B49E',
        roofShade: '#9B8976',
        roofLine: '#B3A28C',
        roofDarkLine: '#8D7B68',
        trim: '#9C623E',
        trimDark: '#633B22',
        door: '#8F5A38',
        porchBg: '#5C4438',
        porchLine: '#4E392E',
        winWarm: '#F5B951',
        winCore: '#FFF8D6',
        brickHi: '#A86259',
        brickMid: '#8A4D47',
        brickDark: '#663834',
        brickMortar: '#8A7E78',
        flower: '#EF4444',
        daisyWhite: '#FFFFFF',
        daisyYellow: '#FACC15',
        mushBlue: '#2563EB',
        mushCyan: '#60A5FA',
        smoke: '#E2E8F0',
        pier: '#91603E',
        boat: '#A36842',
        // HUD
        frame: '#2C4A3B',
        hudBg: '#F7F5ED',
        hudBorder: '#537360',
        hudAccent: '#B45309',
        hudGreen: '#1F5C3A',
        text: '#16241C',
        subText: '#2F4639',
        muted: '#4A6254',
        shadow: '#CFD8CE',
      };

  const cv = createPixelCanvas(gw, gh);
  const skyCutY = 92;

  // 1. Curved 2.5D Walden Pond shoreline with crisp image-2 style overhanging grass lip + blocky dirt cliff + dark outline
  const lakeEdgeY = (x) => {
    if (x < 306) return 999;
    const t = Math.min(1, (x - 306) / 140);
    return Math.round(272 - Math.pow(t, 0.72) * 74 + Math.sin(x * 0.04) * 3);
  };

  for (let y = skyCutY; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const shoreY = lakeEdgeY(x);
      // Scalloped grass overhang matching top tile in image 2
      const overhang = (x % 6 < 3 ? 2 : 0) + (x % 4 === 0 ? 1 : 0);
      if (y < shoreY - 4) {
        continue;
      } else if (y < shoreY + overhang) {
        if (y === shoreY + overhang - 1) cv.set(x, y, pal.outline);
        else if (y >= shoreY - 1) cv.set(x, y, pal.leafDark);
        else cv.set(x, y, pal.leafHi);
      } else if (y < shoreY + 9) {
        if (y === shoreY + 8) cv.set(x, y, pal.outline);
        else {
          const brick = ((Math.floor(x / 5) + Math.floor((y - shoreY) / 3)) % 3);
          cv.set(x, y, brick === 0 ? pal.bankDirtHi : brick === 1 ? pal.bankDirt : pal.bankDark);
        }
      } else if (y < shoreY + 12) {
        cv.set(x, y, y === shoreY + 9 && x % 4 < 3 ? pal.waterFoam : pal.waterShallow);
      } else if (y < shoreY + 26) {
        cv.set(x, y, pal.waterShallow);
      } else if (y < shoreY + 46) {
        cv.set(x, y, pal.waterMid);
      } else {
        cv.set(x, y, pal.waterDeep);
      }
    }
  }

  // 2. Winding 2.5D dirt path connecting cabin stairs -> anchored pier land entrance -> left meadow
  const cabinX = 368;
  const cabinGroundY = 170;

  const paintPathCircle = (cx, cy, r) => {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const d2 = dx * dx + dy * dy;
        const px = Math.round(cx + dx);
        const py = Math.round(cy + dy);
        if (py >= lakeEdgeY(px) - 3) continue;
        if (d2 <= r * r) {
          let col = pal.pathBase;
          if (d2 > (r - 2) * (r - 2)) col = pal.pathEdge;
          else if ((px * 7 + py * 11) % 13 === 0) col = pal.pathHi;
          cv.set(px, py, col);
        }
      }
    }
  };

  // Path from cabin stairs (433, 176) down to pier entrance on land (382, 206)
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const px = 433 - t * 51 - Math.sin(t * Math.PI) * 6;
    const py = 175 + t * 30;
    paintPathCircle(px, py, 10);
  }
  // Branching path heading west into the meadow
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    const px = 394 - t * 108;
    const py = 194 + Math.sin(t * Math.PI) * 10;
    paintPathCircle(px, py, 8);
  }

  const stones = [
    [429, 180, 7, 4], [417, 187, 6, 4], [403, 194, 7, 4],
    [388, 199, 7, 4], [358, 196, 6, 4], [332, 201, 6, 4],
  ];
  for (const [sx, sy, sw, sh] of stones) {
    cv.fillRect(sx, sy, sw, sh, pal.outline);
    cv.fillRect(sx + 1, sy + 1, sw - 2, sh - 2, pal.stone);
    cv.fillRect(sx + 1, sy + 1, sw - 2, 1, pal.stoneHi);
  }

  // Sprite color maps matching image 2
  const foliageMap = {
    O: pal.outline,
    L: pal.leafTip,
    H: pal.leafHi,
    M: pal.leafMid,
    D: pal.leafDark,
    T: pal.trunkHi,
    B: pal.trunkMid,
    K: pal.trunkDark,
  };

  // 3. Outlined 2.5D Pine & Oak Woodland rising cleanly against the wide sky (roots grounded at y >= 92)
  const midRowTrees = [
    ['pine', 298, 64, 2],
    ['pine', 324, 60, 2],
    ['oak', 348, 64, 2],
    ['oak', 304, 98, 2],
    ['pine', 336, 90, 2],
    ['pine', 504, 62, 2],
    ['oak', 528, 68, 2],
  ];
  for (const [kind, tx, ty, mul] of midRowTrees) {
    cv.fillEllipse(tx + 16, ty + 33, 13, 4, pal.groundShadow);
    cv.stampSprite(kind === 'oak' ? SPRITE_OAK : SPRITE_PINE, tx, ty, foliageMap, mul);
  }

  // Stacked firewood log (image 2 style!) & blue mushroom on left lawn
  cv.fillEllipse(346, 174, 15, 4, pal.groundShadow);
  cv.stampSprite(SPRITE_LOG, 330, 162, foliageMap, 2);
  cv.stampSprite(
    SPRITE_MUSHROOM,
    312,
    158,
    { O: pal.outline, B: pal.mushBlue, C: pal.mushCyan, K: pal.trunkMid, T: pal.roofLight },
    2
  );

  // 4. Hero 2.5D Twin-Gable Cottage
  const cabinMeta = drawTwinGableCabin25D(cv, cabinX, cabinGroundY, pal);

  // Foreground woodland & bush on right side of chimney
  cv.fillEllipse(538, 138, 13, 4, pal.groundShadow);
  cv.stampSprite(SPRITE_PINE, 522, 104, foliageMap, 2);

  cv.fillEllipse(548, 174, 13, 4, pal.groundShadow);
  cv.stampSprite(SPRITE_PINE, 532, 140, foliageMap, 2);

  cv.fillEllipse(518, 172, 13, 4, pal.groundShadow);
  cv.stampSprite(SPRITE_BUSH, 502, 156, foliageMap, 2);

  // Outlined grass tufts & daisy clusters on the meadow (image 2 style!)
  cv.stampSprite(SPRITE_GRASS_TUFT, 306, 176, foliageMap, 2);
  cv.stampSprite(SPRITE_GRASS_TUFT, 488, 178, foliageMap, 2);
  cv.stampSprite(SPRITE_BUSH, 304, 212, foliageMap, 2);

  const daisyMap = {
    O: pal.outline,
    W: pal.daisyWhite,
    Y: pal.daisyYellow,
    H: pal.leafHi,
    M: pal.leafMid,
    D: pal.leafDark,
  };
  cv.stampSprite(SPRITE_DAISY, 336, 216, daisyMap, 2);
  cv.stampSprite(SPRITE_DAISY, 456, 176, daisyMap, 2);

  // 5. Pier solidly anchored into land path (y=200 on land -> overhangs water to y=232) & moored boat
  drawAnchoredPierAndBoat(cv, 368, 200, pal);

  // Moon / Sun in upper-right wide sky
  const orbX = 510;
  const orbY = 26;
  if (dark) {
    for (let dy = -12; dy <= 12; dy++) {
      for (let dx = -12; dx <= 12; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= 144 && d2 > 70 && ((dx + dy) & 1) === 0) cv.set(orbX + dx, orbY + dy, pal.moonGlow);
      }
    }
    for (let dy = -8; dy <= 8; dy++) {
      for (let dx = -8; dx <= 8; dx++) {
        const d2 = dx * dx + dy * dy;
        const cut = (dx - 4) * (dx - 4) + (dy + 1.5) * (dy + 1.5);
        if (d2 <= 64 && cut > 40) cv.set(orbX + dx, orbY + dy, pal.moon);
      }
    }
  } else {
    for (let dy = -13; dy <= 13; dy++) {
      for (let dx = -13; dx <= 13; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= 169 && d2 > 64 && ((dx + dy) & 1) === 0) cv.set(orbX + dx, orbY + dy, pal.sunGlow);
        else if (d2 <= 64) cv.set(orbX + dx, orbY + dy, pal.sun);
      }
    }
  }

  // Animated outlined clouds drifting across the wide upper sky
  const cloudsSvg =
    buildOutlinedCloudGroup(324, 18, scale, pal, 'cloud-slow', 2) +
    buildOutlinedCloudGroup(422, 26, scale, pal, 'cloud-mid', 2) +
    buildOutlinedCloudGroup(380, 44, scale, pal, 'cloud-slow', 2);

  // Animated chimney smoke
  const smokeSvg = `
    <g class="smoke-1"><rect x="${cabinMeta.chimX * scale}" y="${(cabinMeta.chimTop - 7) * scale}" width="${6 * scale}" height="${6 * scale}" fill="${pal.smoke}"/></g>
    <g class="smoke-2"><rect x="${(cabinMeta.chimX + 4) * scale}" y="${(cabinMeta.chimTop - 15) * scale}" width="${5 * scale}" height="${5 * scale}" fill="${pal.smoke}"/></g>
    <g class="smoke-3"><rect x="${(cabinMeta.chimX + 7) * scale}" y="${(cabinMeta.chimTop - 23) * scale}" width="${4 * scale}" height="${4 * scale}" fill="${pal.smoke}"/></g>
  `;

  // Animated water warm light reflections & ripples
  const waterGlowRects = [
    [456, 214, 22], [464, 222, 18], [460, 231, 15], [466, 240, 12],
    [496, 216, 16], [500, 226, 13], [498, 236, 10],
  ]
    .map(
      ([rx, ry, rw], i) =>
        `<rect class="${i % 2 === 0 ? 'water-shimmer-a' : 'water-shimmer-b'}" x="${rx * scale}" y="${ry * scale}" width="${rw * scale}" height="${2 * scale}" fill="${pal.waterWarm}"/>`
    )
    .join('');

  const rippleLines = [
    [354, 254, 14], [392, 258, 16], [438, 254, 14], [482, 252, 16], [520, 244, 14], [526, 262, 12],
  ]
    .map(
      ([rx, ry, rw], idx) =>
        `<rect class="${idx % 2 === 0 ? 'ripple-a' : 'ripple-b'}" x="${rx * scale}" y="${ry * scale}" width="${rw * scale}" height="${2 * scale}" fill="${pal.waterRipple}"/>`
    )
    .join('');

  let twinkleStars = '';
  if (dark) {
    const crossStars = [
      [318, 16, 'star-a'], [376, 22, 'star-b'], [438, 14, 'star-c'],
      [476, 32, 'star-d'], [540, 18, 'star-a'], [352, 48, 'star-c'], [466, 54, 'star-b'],
    ];
    const dotStars = [
      [308, 10, 'star-b'], [364, 34, 'star-d'], [404, 12, 'star-a'], [460, 18, 'star-c'],
      [486, 12, 'star-b'], [530, 42, 'star-d'], [548, 10, 'star-a'], [418, 38, 'star-c'],
      [314, 52, 'star-d'], [392, 56, 'star-a'], [488, 52, 'star-c'], [546, 56, 'star-b'],
    ];
    const s2 = scale * 2;
    twinkleStars =
      crossStars
        .map(
          ([sx, sy, cls]) =>
            `<g class="${cls}">
              <rect x="${sx * scale}" y="${sy * scale}" width="${s2}" height="${s2}" fill="${pal.star}"/>
              <rect x="${(sx - 2) * scale}" y="${sy * scale}" width="${s2}" height="${s2}" fill="${pal.starDim}"/>
              <rect x="${(sx + 2) * scale}" y="${sy * scale}" width="${s2}" height="${s2}" fill="${pal.starDim}"/>
              <rect x="${sx * scale}" y="${(sy - 2) * scale}" width="${s2}" height="${s2}" fill="${pal.starDim}"/>
              <rect x="${sx * scale}" y="${(sy + 2) * scale}" width="${s2}" height="${s2}" fill="${pal.starDim}"/>
            </g>`
        )
        .join('') +
      dotStars
        .map(
          ([sx, sy, cls]) =>
            `<rect class="${cls}" x="${sx * scale}" y="${sy * scale}" width="${s2}" height="${s2}" fill="${pal.star}"/>`
        )
        .join('');
  }

  // Left pixel HUD card
  const hudX = 40;
  const hudY = 40;
  const hudW = 888;
  const hudH = 736;
  const hudCenterX = hudX + hudW / 2;

  const repoPixelBlocks = PROFILE.repos
    .map((repo, idx) => {
      const y = 564 + idx * 88;
      return `
        <rect x="88" y="${y + 8}" width="12" height="12" fill="${pal.hudGreen}"/>
        ${renderPixelText(repo.name, 116, y, 4, pal.text, { shadowFill: pal.shadow })}
        ${renderPixelText(repo.desc, 116, y + 40, 4, pal.muted, { font: GLYPHS_3X5 })}
      `;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="408" viewBox="0 0 ${viewW} ${viewH}" shape-rendering="crispEdges" role="img" aria-label="ElricLi Walden Pond Full 2.5D Outlined Pixel Profile">
  <defs>
    <clipPath id="scene-clip">
      <rect x="8" y="8" width="${viewW - 16}" height="${viewH - 16}"/>
    </clipPath>
    <pattern id="sky-dither" width="${scale * 2}" height="${scale * 2}" patternUnits="userSpaceOnUse">
      <rect width="${scale * 2}" height="${scale * 2}" fill="${pal.skyTop}"/>
      <rect x="0" y="0" width="${scale}" height="${scale}" fill="${pal.skyLow}"/>
      <rect x="${scale}" y="${scale}" width="${scale}" height="${scale}" fill="${pal.skyLow}"/>
    </pattern>
    <pattern id="grass-tex" width="${scale * 8}" height="${scale * 8}" patternUnits="userSpaceOnUse">
      <rect width="${scale * 8}" height="${scale * 8}" fill="${pal.grassBase}"/>
      <rect x="${scale * 1}" y="${scale * 2}" width="${scale}" height="${scale}" fill="${pal.grassMid}"/>
      <rect x="${scale * 5}" y="${scale * 1}" width="${scale}" height="${scale}" fill="${pal.grassHi}"/>
      <rect x="${scale * 3}" y="${scale * 5}" width="${scale}" height="${scale}" fill="${pal.grassMid}"/>
      <rect x="${scale * 6}" y="${scale * 6}" width="${scale}" height="${scale}" fill="${pal.grassDark}"/>
      <rect x="${scale * 2}" y="${scale * 7}" width="${scale}" height="${scale}" fill="${pal.grassHi}"/>
    </pattern>
    <style>
      @keyframes cloudDriftSlow {
        0% { transform: translateX(0px); }
        50% { transform: translateX(48px); }
        100% { transform: translateX(0px); }
      }
      @keyframes cloudDriftMid {
        0% { transform: translateX(0px); }
        50% { transform: translateX(-36px); }
        100% { transform: translateX(0px); }
      }
      @keyframes smokeRise {
        0% { transform: translate(0px, 0px); opacity: 0.85; }
        100% { transform: translate(16px, -36px); opacity: 0; }
      }
      @keyframes waterSwayA {
        0%, 100% { transform: translateX(0px); opacity: 0.92; }
        50% { transform: translateX(8px); opacity: 0.65; }
      }
      @keyframes waterSwayB {
        0%, 100% { transform: translateX(0px); opacity: 0.68; }
        50% { transform: translateX(-8px); opacity: 0.95; }
      }
      @keyframes rippleMove {
        0%, 100% { transform: translateX(0px); opacity: 0.8; }
        50% { transform: translateX(16px); opacity: 0.35; }
      }
      @keyframes starBlink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.15; }
      }
      .cloud-slow { animation: cloudDriftSlow 34s ease-in-out infinite; }
      .cloud-mid { animation: cloudDriftMid 26s ease-in-out infinite; }
      .smoke-1 { animation: smokeRise 4.2s linear infinite; }
      .smoke-2 { animation: smokeRise 4.2s linear 1.4s infinite; }
      .smoke-3 { animation: smokeRise 4.2s linear 2.8s infinite; }
      .water-shimmer-a { animation: waterSwayA 3.2s ease-in-out infinite; }
      .water-shimmer-b { animation: waterSwayB 3.6s ease-in-out infinite; }
      .ripple-a { animation: rippleMove 5s ease-in-out infinite; }
      .ripple-b { animation: rippleMove 6.4s ease-in-out 1.2s infinite; }
      .star-a { animation: starBlink 2.0s ease-in-out infinite; }
      .star-b { animation: starBlink 2.8s ease-in-out 0.6s infinite; }
      .star-c { animation: starBlink 3.4s ease-in-out 1.3s infinite; }
      .star-d { animation: starBlink 2.4s ease-in-out 1.8s infinite; }
      @media (prefers-reduced-motion: reduce) {
        .cloud-slow, .cloud-mid, .smoke-1, .smoke-2, .smoke-3,
        .water-shimmer-a, .water-shimmer-b, .ripple-a, .ripple-b,
        .star-a, .star-b, .star-c, .star-d { animation: none; }
      }
    </style>
  </defs>

  <g clip-path="url(#scene-clip)">
    <rect x="0" y="0" width="${viewW}" height="${44 * scale}" fill="${pal.skyTop}"/>
    <rect x="0" y="${44 * scale}" width="${viewW}" height="${22 * scale}" fill="url(#sky-dither)"/>
    <rect x="0" y="${66 * scale}" width="${viewW}" height="${28 * scale}" fill="${pal.skyLow}"/>
    <rect x="0" y="${skyCutY * scale}" width="${viewW}" height="${(gh - skyCutY) * scale}" fill="url(#grass-tex)"/>
    ${twinkleStars}
    ${cloudsSvg}
    ${cv.toSvg(0, 0, scale)}
    ${smokeSvg}
    ${waterGlowRects}
    ${rippleLines}
  </g>

  ${renderPixelBorder(hudX, hudY, hudW, hudH, 8, pal.hudBorder, pal.hudBg, dark ? 0.88 : 0.92)}

  <g>
    ${renderPixelText(`ON GITHUB ${PROFILE.githubDays} DAYS`, hudX + hudW - 44, 76, 4, pal.muted, { align: 'right', font: GLYPHS_3X5 })}
    ${renderPixelText(PROFILE.greeting, 88, 116, 10, pal.hudAccent, { shadowFill: pal.shadow })}
    ${renderPixelText(PROFILE.intro, hudCenterX, 220, 10, pal.text, { shadowFill: pal.shadow, align: 'center' })}
    ${renderPixelText(PROFILE.motto, hudCenterX, 348, 6, pal.subText, { align: 'center' })}

    <line x1="88" y1="468" x2="${hudX + hudW - 48}" y2="468" stroke="${pal.hudBorder}" stroke-width="4" stroke-dasharray="8 8"/>
    ${renderPixelText('[ PUBLIC PROJECTS ]', 88, 508, 4, pal.hudAccent, { font: GLYPHS_3X5 })}
    ${repoPixelBlocks}
  </g>

  <rect x="0" y="0" width="${viewW}" height="8" fill="${pal.frame}"/>
  <rect x="0" y="${viewH - 8}" width="${viewW}" height="8" fill="${pal.frame}"/>
  <rect x="0" y="0" width="8" height="${viewH}" fill="${pal.frame}"/>
  <rect x="${viewW - 8}" y="0" width="8" height="${viewH}" fill="${pal.frame}"/>
</svg>`;
}

const variants = [
  ['profile-dark.svg', generateFull25D('dark')],
  ['profile-light.svg', generateFull25D('light')],
];

for (const [filename, content] of variants) {
  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8');
}

console.log(`Generated ${variants.length} profile SVGs (On GitHub ${PROFILE.githubDays} Days) in ${OUT_DIR}`);
