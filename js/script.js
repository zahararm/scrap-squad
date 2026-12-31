const $ = (id) => document.getElementById(id),
  L = "#1c0f0c";
const p = (d, f, w = 6) =>
  `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const ln = (d, c, w) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const mir = (d) => {
  let i = 0;
  return d.replace(/\d+/g, (n) => (i++ % 2 ? n : 600 - n));
};
const both = (d, f) => p(d, f) + p(mir(d), f);
const circ = (x, y, r, f, w = 6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${L}" stroke-width="${w}"/>`;
const cloud = (pts, c) =>
  pts.map(([x, y, r]) => circ(x, y, r + 3, L, 6)).join("") +
  pts
    .map(
      ([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>` +
        ln(`M${x - 12} ${y}c0 -18 26 -16 22 2c-3 10-15 8-13 0`, "#8886", 4),
    )
    .join("");
function braid(x, y, end, dx, c) {
  let o = "",
    n = ((end - y) / 19) | 0;
  for (let i = 0; i <= n; i++) {
    const X = x + (dx * i) / n,
      Y = y + i * 19;
    o += `<ellipse cx="${X}" cy="${Y}" rx="11" ry="14" transform="rotate(${i % 2 ? -25 : 25} ${X} ${Y})" fill="${c}" stroke="${L}" stroke-width="3"/>`;
  }
  return o;
}
const loc = (d, c) => ln(d, L, 34) + ln(d, c, 24);
const GH = [
    "Braids",
    "Locs",
    "Curls",
    "Swirl pixie",
    "Spike puffs",
    "Curly fro",
    "Straight",
    "Ponytail",
    "Pigtails",
  ],
  BH = [
    "Buzz",
    "360 waves",
    "Curly top",
    "Short locs",
    "Long locs",
    "Afro",
    "Shaggy",
    "Side flip",
    "Slick back",
  ];
const O = {
  body: ["Girl", "Boy"],
  hair: GH,
  face: ["Chill", "Tired", "Smirk", "Grin", "Shocked", "Eyes closed"],
  top: ["Tee", "Hoodie", "Jacket", "Jersey", "Puffer"],
  bottom: ["Jeans", "Baggy", "Shorts", "Skirt"],
  shoes: ["Sneakers", "Boots", "Slides"],
  hat: ["None", "Cap", "Beanie", "Bucket"],
  glasses: ["None", "Square", "Round"],
  extras: ["Headphones", "Shades", "Hoops", "Chain", "Phone", "Backpack"],
};
const COL = [
  "#17151a",
  "#f7f5f0",
  "#d8343f",
  "#2f6fde",
  "#3f8a4c",
  "#f2c230",
  "#f08ab8",
  "#8a5cd1",
  "#8b6a48",
  "#8d929c",
];
const C = {
  skin: ["#f6d3b3", "#dba67c", "#a9714b", "#80503a", "#56352a"],
  hairColor: [...COL, "#e8c877", "#b5562b"],
  topColor: COL,
  bottomColor: COL,
  shoeColor: COL,
  hatColor: COL,
};
const XD = {
  Headphones: "#f08ab8",
  Shades: "#17151a",
  Hoops: "#f2c230",
  Chain: "#f2c230",
  Phone: "#8a5cd1",
  Backpack: "#2f6fde",
};
C.glassesColor = COL;

// Saved looks come back from localStorage, so only keep values the
// maker itself can produce. Anything else falls back to a default.
const HEX = /^#[0-9a-fA-F]{6}$/;
const cleanColor = (v, fallback) => (typeof v === "string" && HEX.test(v) ? v : fallback);
function cleanLook(s) {
  s = s && typeof s === "object" ? s : {};
  const pick = (list, v) => (list.includes(v) ? v : list[0]);
  const out = {
    body: pick(O.body, s.body),
    face: pick(O.face, s.face),
    top: pick(O.top, s.top),
    bottom: pick(O.bottom, s.bottom),
    shoes: pick(O.shoes, s.shoes),
    hat: pick(O.hat, s.hat),
    glasses: pick(O.glasses, s.glasses),
    extras: Array.isArray(s.extras) ? s.extras.filter((x) => O.extras.includes(x)) : [],
    skin: cleanColor(s.skin, "#a9714b"),
    hairColor: cleanColor(s.hairColor, "#17151a"),
    topColor: cleanColor(s.topColor, "#f08ab8"),
    bottomColor: cleanColor(s.bottomColor, "#2f6fde"),
    shoeColor: cleanColor(s.shoeColor, "#f7f5f0"),
    hatColor: cleanColor(s.hatColor, "#2f6fde"),
    glassesColor: cleanColor(s.glassesColor, "#17151a"),
    xc: {},
  };
  out.hair = pick(
    out.body === "Boy" ? BH : GH,
    s.hair === "Cloud fro" ? "Curly fro" : s.hair,
  );
  if (s.xc && typeof s.xc === "object")
    for (const k of O.extras)
      if (s.xc[k]) out.xc[k] = cleanColor(s.xc[k], XD[k]);
  return out;
}
const O_ = `#3a2430`;
const shade = (d, o = 0.16) => `<path d="${d}" fill="#000" opacity="${o}"/>`;
function hair(st, c) {
  const ring = (x, y, n, dx) => {
      let o = "";
      for (let i = 0; i < n; i++) {
        const X = x + (dx * i) / n + (i % 2 ? 9 : -9),
          Y = y + i * 25;
        o +=
          circ(X, Y, 21, c, 5) +
          ln(`M${X - 11} ${Y - 3}q10 -13 21 0`, "#ffffff44", 4);
      }
      return o;
    },
    sl = (d) => ln(d, L, 27) + ln(d, c, 18),
    cap = p(
      "M186 240C170 50 430 50 414 240C395 165 345 140 300 120C255 140 205 165 186 240Z",
      c,
    ),
    crop = p("M188 215C175 55 425 55 412 215L396 160Q300 130 204 160Z", c),
    shine = ln("M225 130Q260 92 320 96", "#ffffff44", 9);
  let b = "",
    f = "";
  if (st == "Braids") {
    b = [
      [185, 640, -45],
      [208, 690, -30],
      [232, 660, -15],
      [368, 660, 15],
      [392, 690, 30],
      [415, 640, 45],
    ]
      .map(([x, y, d]) => braid(x, 200, y, d, c))
      .join("");
    f =
      cap +
      [
        [250, 100, 190, 205],
        [268, 120, 205, 185],
        [285, 130, 235, 160],
        [350, 100, 410, 205],
        [332, 120, 395, 185],
        [315, 130, 365, 160],
      ]
        .map(([x, y, e, g]) =>
          ln(`M300 122Q${x} ${y} ${e} ${g}`, "#ffffff33", 5),
        )
        .join("") +
      braid(188, 215, 480, -20, c) +
      braid(412, 215, 480, 20, c) +
      [
        [168, 480],
        [432, 480],
      ]
        .map(([x, y]) => circ(x, y, 9, "#e0bd62", 3))
        .join("");
  }
  if (st == "Locs" || st == "Short locs") {
    const s = st == "Short locs";
    if (!s)
      b = [
        [200, 430, -50],
        [215, 480, -35],
        [240, 455, -25],
        [360, 455, 25],
        [385, 480, 35],
        [400, 430, 50],
      ]
        .map(([x, y, d]) => loc(`M${x} 160Q${x + d} 300 ${x + d} ${y}`, c))
        .join("");
    f =
      cap +
      (s
        ? [
            [205, 90, 175, 215],
            [240, 80, 215, 185],
            [270, 70, 258, 180],
            [305, 65, 305, 190],
            [335, 70, 350, 180],
            [365, 80, 390, 185],
            [395, 95, 428, 215],
          ]
        : [
            [215, 100, 185, 285],
            [240, 120, 215, 220],
            [265, 125, 250, 195],
            [300, 140, 300, 185],
            [335, 125, 350, 195],
            [360, 120, 385, 220],
            [385, 100, 415, 285],
          ]
      )
        .map(([a, q, x, y]) => loc(`M300 112Q${a} ${q} ${x} ${y}`, c))
        .join("");
  }
  const scal = (a, o = 26) =>
    a.slice(1).reduce((d, [x, y], i) => {
      const [px, py] = a[i],
        mx = (px + x) / 2,
        my = (py + y) / 2,
        l = Math.hypot(mx - 300, my - 250) || 1;
      return (
        d +
        `Q${mx + ((mx - 300) / l) * o} ${my + ((my - 250) / l) * o} ${x} ${y}`
      );
    }, `M${a[0]}`);
  const sw = (x, y, d, col = L, w = 9) =>
    ln(
      `M${x - 24 * d} ${y + 10}c${-2 * d} -36 ${50 * d} -40 ${48 * d} -6c${-2 * d} 26 ${-32 * d} 24 ${-28 * d} 4`,
      col,
      w,
    );
  const both3 = (x, y) =>
    sw(x, y, 1) +
    sw(600 - x, y, -1) +
    sw(x + 3, y - 7, 1, "#ffffff30", 3) +
    sw(597 - x, y - 7, -1, "#ffffff30", 3);
  if (st == "Curls") {
    b =
      p(
        scal([
          [300, 62],
          [365, 70],
          [418, 108],
          [445, 165],
          [450, 235],
          [478, 295],
          [462, 360],
          [488, 425],
          [448, 478],
          [388, 468],
          [345, 430],
          [255, 430],
          [212, 468],
          [152, 478],
          [112, 425],
          [138, 360],
          [122, 295],
          [150, 235],
          [155, 165],
          [182, 108],
          [235, 70],
          [300, 62],
        ]) + "Z",
        c,
        9,
      ) +
      [
        [145, 300],
        [150, 400],
        [195, 440],
        [455, 300],
        [450, 400],
        [405, 440],
        [170, 200],
        [430, 200],
      ]
        .map(([x, y]) => sw(x, y, x < 300 ? 1 : -1, "#ffffff30", 5))
        .join("");
    f =
      p(
        "M186 250C165 160 185 80 300 72C415 80 435 160 414 250C405 190 372 165 348 115C325 170 265 195 212 188Q196 210 186 250Z",
        c,
        8,
      ) +
      ln("M235 140Q285 135 325 105M380 130Q405 165 408 195", "#ffffff30", 6);
  }
  if (st == "Swirl pixie") {
    b = p(
      scal([
        [300, 70],
        [370, 80],
        [425, 125],
        [448, 195],
        [442, 265],
        [415, 325],
        [372, 330],
        [228, 330],
        [185, 325],
        [158, 265],
        [152, 195],
        [175, 125],
        [230, 80],
        [300, 70],
      ]) + "Z",
      c,
      10,
    );
    f =
      p(
        scal(
          [
            [188, 262],
            [168, 205],
            [175, 135],
            [232, 85],
            [300, 72],
            [368, 85],
            [425, 135],
            [432, 205],
            [412, 262],
          ],
          22,
        ) +
          "C390 250 385 225 400 208C375 222 345 205 352 172C340 200 302 195 300 170C298 195 260 200 248 172C255 205 225 222 200 208C215 225 210 250 188 262Z",
        c,
        9,
      ) +
      both3(200, 205) +
      both3(198, 140) +
      both3(252, 118) +
      both3(268, 162) +
      ln("M300 78q-6 22 8 34", L, 8);
  }
  if (st == "Spike puffs") {
    b = both("M215 140L120 60L140 130L70 140L130 185L85 250L200 225Z", c);
    f =
      both("M300 100C220 90 180 150 188 240C215 190 260 175 300 120Z", c) +
      shine;
  }
  if (st == "Curly fro") {
    b = cloud(
      [
        [300, 130, 95],
        [210, 170, 75],
        [390, 170, 75],
        [175, 260, 70],
        [425, 260, 70],
        [200, 340, 60],
        [400, 340, 60],
      ],
      c,
    );
    f =
      p(
        "M186 225C180 70 420 70 414 190C330 175 260 140 240 115C230 160 215 200 186 225Z",
        c,
      ) + shine;
  }
  if (st == "Buzz") {
    f = crop;
    for (let y = 100; y < 150; y += 13)
      for (let x = 235 + (y % 2) * 6; x < 370; x += 17)
        f += `<circle cx="${x}" cy="${y}" r="2.5" fill="#ffffff55"/>`;
  }
  if (st == "360 waves") {
    f =
      crop +
      [
        [260, 110, 2],
        [240, 124, 3],
        [232, 138, 3],
      ]
        .map(([x, y, n]) =>
          ln(
            `M${x} ${y}` +
              "q10-9 20 0t20 0".repeat(1) +
              "t20 0t20 0".repeat(n - 1),
            "#ffffff55",
            4,
          ),
        )
        .join("");
  }
  if (st == "Curly top") {
    f =
      crop +
      cloud(
        [
          [230, 135, 19],
          [250, 108, 20],
          [282, 92, 21],
          [318, 90, 21],
          [350, 104, 20],
          [370, 132, 19],
          [266, 130, 19],
          [300, 118, 20],
          [334, 128, 19],
        ],
        c,
      );
  }
  if (st == "Long locs") {
    const [x, y] = hair("Locs", c);
    b = x;
    f = y;
  }
  if (st == "Short locs") {
    f =
      crop +
      [
        [190, 235],
        [196, 180],
        [218, 188],
        [245, 176],
        [275, 190],
        [305, 180],
        [335, 188],
        [362, 176],
        [385, 190],
        [404, 180],
        [410, 235],
      ]
        .map(([x, y]) => sl(`M${300 + (x - 300) * 0.25} 100Q${x} 90 ${x} ${y}`))
        .join("");
  }
  if (st == "Afro") {
    b = circ(300, 185, 158, c);
    f =
      `<path d="M188 215C175 45 425 45 412 215Q395 140 300 138Q205 140 188 215Z" fill="${c}"/>` +
      ln("M188 215Q205 140 300 138Q395 140 412 215", L, 6);
  }
  const H = (d) => p(d, c, 8),
    lines = (a) => a.map((d) => ln(d, "#00000040", 4)).join(""),
    gloss = (a) => a.map((d) => ln(d, "#ffffff55", 7)).join("");
  if (st == "Straight") {
    b =
      H(
        "M300 62C190 62 152 135 152 240L140 478Q185 496 238 478L232 250L368 250L362 478Q415 496 460 478L448 240C448 135 410 62 300 62Z",
      ) +
      lines([
        "M175 250L165 465",
        "M205 260L200 470",
        "M425 250L435 465",
        "M395 260L400 470",
      ]);
    f =
      H(
        "M300 62C190 62 152 135 152 240L170 410Q188 420 208 402L200 260C212 195 275 165 300 105C325 165 388 195 400 260L392 402Q412 420 430 410L448 240C448 135 410 62 300 62Z",
      ) +
      lines([
        "M296 90C240 115 195 170 188 250L188 395",
        "M304 90C360 115 405 170 412 250L412 395",
      ]) +
      gloss(["M222 135Q245 108 275 97", "M330 98Q362 110 382 138"]);
  }
  if (st == "Ponytail") {
    b =
      H(
        "M345 92C420 30 505 100 488 205C478 285 512 355 468 445C430 415 418 345 428 275C438 195 415 140 355 128Z",
      ) +
      lines([
        "M395 80C485 120 448 270 470 405",
        "M380 105C445 150 425 260 448 370",
      ]);
    f =
      H(
        "M186 240C165 50 435 50 414 240C405 175 385 140 345 125C300 170 232 158 205 195Q190 210 186 240Z",
      ) +
      lines([
        "M205 185C235 115 300 88 360 95",
        "M250 160C285 125 320 110 362 102",
      ]) +
      gloss(["M225 125Q258 92 305 90"]) +
      `<ellipse cx="370" cy="98" rx="16" ry="27" transform="rotate(42 370 98)" fill="#f08ab8" stroke="${L}" stroke-width="7"/>`;
  }
  if (st == "Pigtails") {
    b =
      both(
        "M210 125C115 85 82 180 112 265C135 330 92 375 98 432C165 415 195 340 175 270C158 205 175 175 225 170Z",
        c,
      ) +
      lines([
        "M150 140C100 210 160 290 122 390",
        "M450 140C500 210 440 290 478 390",
      ]);
    f =
      H(
        "M188 235C168 55 432 55 412 235C400 165 345 140 300 98C255 140 200 165 188 235Z",
      ) +
      lines([
        "M295 102C250 110 212 150 200 195",
        "M305 102C350 110 388 150 400 195",
      ]) +
      gloss(["M228 122Q250 103 278 96", "M322 96Q350 103 372 122"]) +
      [190, 410]
        .map(
          (x) =>
            `<circle cx="${x}" cy="152" r="17" fill="#f08ab8" stroke="${L}" stroke-width="7"/>`,
        )
        .join("");
  }
  if (st == "Shaggy") {
    b = H(
      "M300 60C185 58 148 145 162 245L140 318L176 300L166 356L208 322L222 348L245 300L355 300L378 348L392 322L434 356L424 300L460 318L438 245C452 145 415 58 300 60Z",
    );
    f =
      H(
        "M162 245C148 145 185 58 300 60C415 58 452 145 438 245L418 262L400 205L390 236L372 176L350 208L338 165L305 204L296 162L264 200L258 168L222 214L218 188L198 228Z",
      ) +
      lines([
        "M300 75Q240 100 225 180",
        "M300 75Q285 120 275 180",
        "M305 75Q345 110 350 185",
        "M310 75Q390 100 395 185",
      ]) +
      gloss(["M222 122Q245 95 280 85"]);
  }
  if (st == "Side flip") {
    f =
      H(
        "M188 240C168 130 185 88 245 76C285 18 405 28 435 112C452 150 428 195 414 240C408 185 396 152 372 135C325 182 250 190 212 172Q194 195 188 240Z",
      ) +
      lines([
        "M378 120C340 70 270 80 215 155",
        "M392 108C350 45 285 55 245 100",
        "M372 135C330 120 280 150 245 170",
        "M392 135Q408 170 408 200",
      ]) +
      gloss(["M275 66Q320 40 370 55"]);
  }
  if (st == "Slick back") {
    f =
      H(
        "M188 235C168 110 205 52 300 52C395 52 432 110 412 235L398 165Q375 118 335 126Q300 140 265 126Q225 118 202 165Z",
      ) +
      lines(
        [215, 245, 275, 305, 335, 365, 385].map(
          (x) =>
            `M${x} ${x < 230 || x > 370 ? 140 : 126}Q${x - 8} 80 ${300 + (x - 300) * 0.55} 62`,
        ),
      ) +
      gloss(["M222 108Q250 72 292 66", "M326 66Q358 72 376 98"]);
  }
  return [b, f];
}
function shirt(g, type, c, k) {
  const w = g ? 74 : 98,
    hw = g ? 64 : 76,
    X = 300 - w,
    both2 = (x) => x + `<g transform="matrix(-1 0 0 1 600 0)">${x}</g>`;
  const long = type != "Tee" && type != "Jersey";
  let arm =
    p(
      `M${X + 4} 470Q${X - 14} 480 ${X - 18} 530L${X - 40} 815H${X - 6}L${X + 26} 540Z`,
      k,
    ) +
    p(
      `M${X - 40} 810Q${X - 52} 855 ${X - 30} 880Q${X - 4} 885 ${X - 6} 812Z`,
      k,
    );
  if (type == "Tee")
    arm += p(
      `M${X + 10} 458Q${X - 20} 470 ${X - 24} 540L${X - 28} 610L${X + 20} 620L${X + 34} 510Z`,
      c,
    );
  if (long) {
    const e = type == "Puffer" ? 16 : 8;
    arm += p(
      `M${X + 10} 458Q${X - 18 - e} 470 ${X - 22 - e} 540L${X - 42 - e} 810H${X - 4 + e / 2}L${X + 28} 545L${X + 36} 500Z`,
      c,
    );
  }
  let o =
    type == "Hoodie" ? p("M240 462Q215 395 300 398Q385 395 360 462Z", c) : "";
  o +=
    p(
      `M272 440Q${X} 448 ${X} 495L${300 - hw} 750H${300 + hw}L${600 - X} 495Q${600 - X} 448 328 440Q300 ${type == "Jersey" ? 510 : 478} 272 440Z`,
      c,
    ) + shade(`M300 748H${296 + hw}L${596 - X} 500L345 560Z`);
  if (type == "Tee")
    o += `<path d="M300 545l12 25 27 3-20 19 6 27-25-14-25 14 6-27-20-19 27-3z" fill="#fff" stroke="${L}" stroke-width="4"/>`;
  if (type == "Hoodie")
    o +=
      p("M264 660H336L352 725H248Z", c, 5) +
      ln("M284 472V545M316 472V545", "#fff", 7);
  if (type == "Jacket")
    o +=
      p("M272 440Q300 478 328 440L320 747H280Z", "#f7f5f0", 5) +
      circ(343, 540, 10, "#f2c230", 4);
  if (type == "Jersey")
    o +=
      ln("M272 443Q300 510 328 443", "#fff", 9) +
      ln(`M${304 - hw} 735H${296 + hw}`, "#fff", 10) +
      `<text x="300" y="635" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="92" fill="#fff" stroke="${L}" stroke-width="5">7</text>`;
  if (type == "Puffer")
    o += ln(
      `M${308 - w} 565Q300 580 ${292 + w} 565M${304 - hw} 655Q300 668 ${296 + hw} 655M300 478V747`,
      L,
      5,
    );
  return o + both2(arm);
}
function bottom(g, type, c, sh) {
  const h = g ? 66 : 78,
    a = 300 - h,
    b = 300 + h;
  if (type == "Skirt")
    return (
      p(`M${a} 720H${b}L${b + 45} 920Q300 955 ${a - 45} 920Z`, c) +
      ln("M270 760L245 925M300 760V935M330 760L355 925", L, 4)
    );
  const short = type == "Shorts",
    e = short ? 955 : sh == "Boots" ? 1172 : 1276,
    f = type == "Baggy" ? 42 : short ? 14 : -2,
    i = type == "Baggy" ? 5 : short ? 10 : 16;
  return (
    p(
      `M${a} 720H${b}L${b + f} ${e}H${300 + i}L300 860L${300 - i} ${e}H${a - f}Z`,
      c,
    ) +
    shade(`M300 750H${b - 3}L${b + f - 5} ${e - 5}H${b + f - 30}L320 850Z`) +
    ln(`M${a + 2} 765H${b - 2}M300 765V850`, L, 4) +
    (short
      ? ln(`M${a - 10} 930H${292 - i}M${308 + i} 930H${b + 10}`, L, 4)
      : p(`M${a - f + 6} ${e - 8}H${292 - i}V${e + 18}H${a - f + 14}Z`, c, 5) +
        p(
          `M${308 + i} ${e - 8}H${b + f - 6}L${b + f - 14} ${e + 18}H${308 + i}Z`,
          c,
          5,
        ))
  );
}
function shoes(type, c) {
  const one = {
    Sneakers:
      p(
        "M246 1300H286L290 1385Q270 1415 215 1408Q190 1390 215 1370Q245 1355 246 1300Z",
        c,
      ) +
      p("M200 1388Q250 1400 290 1378V1400Q260 1420 208 1410Z", "#fff", 4) +
      ln("M248 1340l24 8M244 1356l24 8", "#fff", 5),
    Boots:
      p(
        "M238 1215H290V1400Q260 1418 210 1408Q192 1380 228 1362Q240 1350 238 1215Z",
        c,
      ) +
      p("M236 1215H292V1245H236Z", c, 5) +
      ln("M208 1405H288", L, 11),
    Slides:
      p("M205 1390Q245 1378 292 1388V1408H205Z", c) +
      p("M225 1362Q255 1345 286 1362V1390H225Z", c),
  }[type];
  const big = `<g transform="translate(262 1390) scale(1.5 1.3) translate(-262 -1390)">${one}</g>`;
  return big + `<g transform="matrix(-1 0 0 1 600 0)">${big}</g>`;
}
function hat(t, c) {
  if (t == "Cap")
    return (
      p("M180 178C168 30 432 30 420 178Q300 150 180 178Z", c) +
      ln(
        "M300 66V150M300 66Q240 85 228 160M300 66Q360 85 372 160",
        "#0004",
        4,
      ) +
      p(
        "M184 168Q300 132 416 168Q424 196 390 204Q300 180 210 204Q176 196 184 168Z",
        c,
      ) +
      shade("M214 194Q300 170 386 194Q300 182 214 194Z", 0.3) +
      circ(300, 66, 10, c, 5)
    );
  if (t == "Beanie")
    return (
      p("M185 165Q175 30 300 35T415 165Z", c) +
      p("M180 140Q300 115 420 140V185Q300 160 180 185Z", c) +
      ln(
        "M215 145v28M255 136v28M300 133v28M345 136v28M385 145v28",
        "#0004",
        5,
      ) +
      circ(300, 35, 22, c)
    );
  if (t == "Bucket")
    return (
      p("M205 70Q300 45 395 70L415 140L465 195Q300 155 135 195L185 140Z", c) +
      ln("M188 142Q300 112 412 142", L, 5)
    );
  return "";
}
function draw(s) {
  s = cleanLook(s);
  const g = s.body != "Boy",
    k = s.skin,
    list = g ? GH : BH,
    [hb, hf] = hair(list.includes(s.hair) ? s.hair : list[0], s.hairColor);
  const T = O.top.includes(s.top) ? s.top : "Tee",
    B = O.bottom.includes(s.bottom) ? s.bottom : "Jeans";
  let o = "";
  const old = { "Square glasses": "Square", "Round glasses": "Round" };
  const E =
      s.extras ||
      (["Headphones", "Shades", "Hoops"].includes(s.extra) ? [s.extra] : []),
    has = (x) => E.includes(x),
    col = (x) => (s.xc || {})[x] || XD[x],
    G = s.glasses || old[s.extra] || "None";
  if (has("Backpack"))
    o += p(
      "M195 480Q300 420 405 480L425 720Q300 775 175 720Z",
      col("Backpack"),
    );
  o += both(
    "M228 840C225 960 240 1040 244 1100C235 1180 250 1260 252 1340L284 1340C288 1260 298 1180 288 1100C296 1000 300 920 300 850Z",
    k,
  );
  o +=
    p("M268 355H332V470H268Z", k) +
    shade("M268 385Q300 405 332 385V405Q300 425 268 405Z", 0.2);
  o +=
    bottom(g, B, s.bottomColor, s.shoes) +
    shoes(s.shoes || "Sneakers", s.shoeColor || "#f7f5f0") +
    shirt(g, T, s.topColor, k);
  if (has("Backpack"))
    o += both(
      "M236 455Q215 500 222 640L248 640Q240 520 262 450Z",
      col("Backpack"),
    );
  if (has("Chain"))
    o +=
      ln("M270 450Q300 560 330 450", L, 15) +
      ln("M270 450Q300 560 330 450", col("Chain"), 8) +
      circ(300, 510, 17, col("Chain"), 5);
  if (has("Phone")) {
    const x = g ? 372 : 396;
    o +=
      `<g transform="rotate(10 ${x + 22} 850)"><rect x="${x}" y="812" width="46" height="84" rx="9" fill="${col("Phone")}" stroke="${L}" stroke-width="6"/>` +
      circ(x + 14, 828, 6, "#222", 3) +
      "</g>";
  }
  const body = o;
  o = "";
  o +=
    circ(188, 262, 26, k) +
    circ(412, 262, 26, k) +
    ln("M183 250q-12 14 4 28M417 250q12 14-4 28", L, 4);
  const head =
    p(
      "M190 215C185 62 415 62 410 215L404 300L352 378L300 400L248 378L196 300Z",
      k,
      8,
    ) +
    shade(
      "M372 120C420 170 415 250 404 300L352 378L300 400L345 355L374 290Z",
      0.22,
    );
  o += head;
  for (const x of [252, 348]) {
    const d = x < 300 ? -1 : 1;
    o += ln(
      g
        ? `M${x - 28} ${218 + d * 3}Q${x} 200 ${x + 28} ${218 - d * 3}`
        : `M${x - 30} ${212 + d * 7}L${x + 30} ${212 - d * 7}`,
      L,
      g ? 8 : 14,
    );
    if (s.face == "Eyes closed") o += ln(`M${x - 26} 252q26 14 52 0`, L, 8);
    else {
      const lid = s.face == "Shocked" ? 232 : 250;
      o +=
        `<path d="M${x - 29} ${lid}H${x + 29}Q${x + 26} 280 ${x} 281Q${x - 26} 280 ${x - 29} ${lid}Z" fill="#fffdf2" stroke="${L}" stroke-width="6"/><ellipse cx="${x + 5}" cy="263" rx="9" ry="12" fill="${L}"/>` +
        ln(`M${x - 33} ${lid}H${x + 33}`, L, 10) +
        (s.face == "Tired"
          ? ln(`M${x - 22} 291q22 10 44 0M${x - 14} 303q14 6 28 0`, "#0006", 4)
          : "");
    }
    if (g)
      o += ln(
        `M${x + 31 * d} ${s.face == "Shocked" ? 232 : 250}l${16 * d} -12`,
        L,
        7,
      );
  }
  o += ln("M302 266L314 300L294 304", L, 6);
  o +=
    s.face == "Grin"
      ? p("M254 326L350 318Q335 368 300 366Q265 362 254 326Z", "#fffdf2", 7) +
        ln("M262 340L340 334M284 326V362M316 322V360", L, 3)
      : s.face == "Shocked"
        ? `<ellipse cx="300" cy="342" rx="19" ry="25" fill="#7a2638" stroke="${L}" stroke-width="7"/>`
        : s.face == "Tired"
          ? ln("M276 344L324 340", L, 7)
          : g
            ? p(
                "M270 334Q286 322 300 332Q314 322 330 334Q300 362 270 334Z",
                "#9c3550",
                5,
              ) +
              ln(
                s.face == "Smirk" ? "M270 334Q302 342 336 326" : "M270 334H330",
                L,
                5,
              )
            : ln(
                s.face == "Smirk" ? "M274 340Q308 346 332 328" : "M274 340H326",
                L,
                7,
              );
  o += hf + hat(s.hat, s.hatColor || "#5b76b8");
  const bridge = (c) => ln("M289 252h22M217 250L192 246M383 250L408 246", c, 7),
    gc = s.glassesColor || "#17151a";
  if (has("Shades"))
    o +=
      bridge(col("Shades")) +
      [217, 311]
        .map(
          (x) =>
            p(`M${x} 236H${x + 72}L${x + 66} 278H${x + 8}Z`, col("Shades"), 7) +
            ln(`M${x + 14} 247h20`, "#fff", 6),
        )
        .join("");
  else if (G == "Square")
    o +=
      bridge(gc) +
      [217, 311]
        .map(
          (x) =>
            `<rect x="${x}" y="230" width="72" height="50" rx="6" fill="#ffffff22" stroke="${gc}" stroke-width="8"/>`,
        )
        .join("");
  else if (G == "Round")
    o +=
      bridge(gc) +
      [252, 348]
        .map(
          (x) =>
            `<circle cx="${x}" cy="256" r="37" fill="#ffffff22" stroke="${gc}" stroke-width="8"/>`,
        )
        .join("");
  if (has("Headphones")) {
    const c = col("Headphones");
    o +=
      ln("M180 250C150 30 450 30 420 250", L, 28) +
      ln("M180 250C150 30 450 30 420 250", c, 14) +
      [154, 398]
        .map(
          (x) =>
            `<rect x="${x}" y="218" width="48" height="92" rx="22" fill="${c}" stroke="${L}" stroke-width="7"/>` +
            ln(`M${x + 16} 232v62`, "#ffffffaa", 8),
        )
        .join("");
  }
  if (has("Hoops"))
    o += [180, 420]
      .map(
        (x) =>
          `<circle cx="${x}" cy="322" r="24" fill="none" stroke="${col("Hoops")}" stroke-width="9"/>`,
      )
      .join("");
  const big = (x) =>
    `<g transform="translate(300 395) scale(1.2) translate(-300 -395)">${x}</g>`;
  return `<svg viewBox="20 -130 560 1570"><g filter="url(#ink)">${big(hb)}${body}${big(o)}</g></svg>`;
}
const r = (x, y, w, h, f, x_ = 4) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${x_}" fill="${f}" stroke="${O_}" stroke-width="1.5"/>`,
  c = (x, y, R, f) =>
    `<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" stroke="${O_}" stroke-width="1.5"/>`,
  P = (d, f) =>
    `<path d="${d}" fill="${f}" stroke="${O_}" stroke-width="1.5" stroke-linejoin="round"/>`;
const N = (n, f) => [...Array(n)].map((_, i) => f(i)).join("");
const sky = (id, a, b) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="300" height="400" fill="url(#${id})"/>`;
const puff = (x, y) =>
  P(`M${x} ${y}q-2-16 16-15q8-18 28-6q22-4 20 21z`, "#fff");
const sk = ["#f6d3b3", "#dba67c", "#a9714b", "#80503a", "#56352a"];
// no filters on the characters: filters get rasterised small and look blurry
const who = (x, y, w, a, body, hair, t, h, col, o = {}) => {
  const art = draw({
    body,
    hair,
    skin: sk[t],
    hairColor: h,
    topColor: col,
    bottomColor: "#2f6fde",
    face: "Chill",
    top: "Tee",
    extras: [],
    ...o,
  })
    .replace(' filter="url(#ink)"', "")
    .replace(/^<svg[^>]*>|<\/svg>$/g, "");
  const edge = art
    .replace(/<text[^]*?<\/text>/g, "")
    .replace(/stroke-width="([\d.]+)"/g, (m, n) => `stroke-width="${+n + 30}"`)
    .replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#fff"');
  return `<g transform="translate(${x} ${y}) rotate(${a})"><svg x="${-w * 0.6}" y="${-w * 0.65}" width="${w * 1.2}" height="${w * 1.3}" viewBox="0 -90 600 650" shape-rendering="geometricPrecision"><g transform="translate(9 14)" opacity=".28">${edge.replace(/#fff/g, "#000")}</g>${edge}${art}<path d="M222 558H378" stroke="#fff" stroke-width="20"/></svg></g>`;
};
const bit = (x, y, ch, f, z, a) =>
  `<text x="${x}" y="${y}" font-size="${z}" fill="${f}" stroke="#fff" stroke-width="4" paint-order="stroke" transform="rotate(${a} ${x} ${y})">${ch}</text>`;
let seed = 5;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// a ripped-paper outline: points jitter along each edge
const torn = (w, h) =>
  "M" +
  [
    [-w, -h, w, -h],
    [w, -h, w, h],
    [w, h, -w, h],
    [-w, h, -w, -h],
  ]
    .flatMap(([a, b, c, d]) =>
      [0, 1, 2, 3, 4, 5].map(
        (i) =>
          `${a + ((c - a) * i) / 6 + rnd() * 2.4 - 1.2} ${b + ((d - b) * i) / 6 + rnd() * 2.4 - 1.2}`,
      ),
    )
    .join("L") +
  "Z";
const scraps = [
  ["#d93a2b", "#14100f"],
  ["#efe3c8", "#14100f"],
  ["#1c4fa0", "#fffaf0"],
  ["#f6cf2f", "#14100f"],
  ["#e5549a", "#fffaf0"],
  ["#141414", "#fffaf0"],
  ["#f07a22", "#14100f"],
  ["#2aa8c4", "#14100f"],
  ["#7fbf4d", "#14100f"],
];
const word = (list, y, z, off) => {
  const step = z * 0.84,
    x0 = 167 - ((list.length - 1) * step) / 2;
  return [...list]
    .map((ch, i) => {
      const k = i + off,
        [bg, fg] = scraps[k % 9],
        w = z * 0.41,
        h = z * (0.52 + (k % 3) * 0.04);
      return `<g transform="translate(${x0 + i * step} ${y + [0, -4, 3, -2, 4][k % 5]}) rotate(${[-8, 6, -3, 7, -6, 4, -4][k % 7]})"><path d="${torn(w + 2.5, h + 2.5)}" fill="#fffdf6" style="filter:drop-shadow(1px 3px 2px #0007)"/><path d="${torn(w, h)}" fill="${bg}"/><text y="${z * 0.3}" font-family="${["CutA", "CutB", "CutC"][k % 3]},Georgia,serif" font-size="${z * 0.95}" fill="${fg}">${ch}</text></g>`;
    })
    .join("");
};
// washi tape with zig-zag ends
const washi = (x, y, w, a, kind, h = 17) => {
  const W = w / 2,
    H = h / 2,
    zig = (X, d) =>
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `${X + (i % 2 ? 3.5 * d : 0)} ${d > 0 ? -H + (h * i) / 4 : H - (h * i) / 4}`,
        )
        .join("L");
  const shape = `M${zig(-W, 1)}L${zig(W, -1)}Z`;
  return `<g transform="translate(${x} ${y}) rotate(${a})" opacity=".93" style="filter:drop-shadow(1px 2px 1px #0004)"><path d="${shape}" fill="url(#w-${kind})"/><path d="M${-W + 6} ${-H + 3}Q0 ${-H + 6} ${W - 8} ${-H + 2}" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/></g>`;
};
const pat = (id, z, bg, body, rot = 0) =>
  `<pattern id="w-${id}" width="${z}" height="${z}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><rect width="${z}" height="${z}" fill="${bg}"/>${body}</pattern>`;
const pats =
  pat("dots", 9, "#f4a3b8", '<circle cx="3" cy="3" r="1.800" fill="#fff"/>') +
  pat(
    "ging",
    10,
    "#fff3c4",
    '<rect width="5" height="10" fill="#f2a93b" opacity=".55"/><rect width="10" height="5" fill="#f2a93b" opacity=".55"/>',
  ) +
  pat(
    "grid",
    7,
    "#8d6bc4",
    '<path d="M7 0H0V7" fill="none" stroke="#fff" stroke-width=".8"/>',
  ) +
  pat(
    "stripe",
    9,
    "#fffaf0",
    '<rect width="4.500" height="9" fill="#d94b3d"/>',
    45,
  ) +
  pat(
    "stars",
    15,
    "#3157c9",
    '<text x="7" y="11" font-size="9" text-anchor="middle" fill="#ffe27a">★</text>',
  ) +
  pat(
    "polka",
    10,
    "#f7f3ea",
    '<circle cx="5" cy="5" r="2.600" fill="#1d1a1a"/>',
  );
const rc = [
  "#d8343f",
  "#ef7d2d",
  "#f2c230",
  "#3f8a4c",
  "#2f6fde",
  "#8a5cd1",
  "#e8629b",
];
$("cover").innerHTML =
  `<svg viewBox="0 0 300 400" font-family="'Caveat Brush',cursive" text-anchor="middle"><defs>${pats}<clipPath id="cvc"><rect width="300" height="400" rx="12"/></clipPath></defs><g clip-path="url(#cvc)"><rect width="300" height="400" fill="#b7a6e3"/>` +
  rc
    .slice(0, 5)
    .map(
      (f, i) =>
        `<path d="M${40 + i * 11} 190L${58 + i * 9} ${95 + i * 10}L${112 + i * 5} ${38 + i * 11}L${222 - i * 5} ${36 + i * 11}L${278 - i * 9} ${93 + i * 10}L${298 - i * 11} 190" fill="none" stroke="${f}" stroke-width="11"/>`,
    )
    .join("") +
  '<path d="M0 258L60 236L130 252L200 232L300 250V400H0Z" fill="#8cc765"/><path d="M0 318L80 300L170 322L250 302L300 312V400H0Z" fill="#4f9a4a"/>' +
  who(75, 52, 82, -9, "Girl", "Curls", 2, "#17151a", "#f08ab8", {
    extras: ["Hoops"],
  }) +
  who(166, 44, 78, 4, "Boy", "Side flip", 0, "#e8c877", "#2f6fde") +
  who(255, 58, 80, 10, "Girl", "Pigtails", 1, "#b5562b", "#f2c230", {
    face: "Shocked",
  }) +
  who(70, 137, 76, 6, "Boy", "Afro", 3, "#17151a", "#3f8a4c", {
    extras: ["Headphones"],
  }) +
  who(260, 142, 76, -7, "Girl", "Braids", 4, "#17151a", "#8a5cd1", {
    glasses: "Round",
    face: "Eyes closed",
  }) +
  who(68, 285, 84, -6, "Girl", "Straight", 0, "#8b6a48", "#d8343f", {
    face: "Smirk",
  }) +
  who(260, 281, 82, 8, "Boy", "Long locs", 3, "#17151a", "#f7f5f0", {
    extras: ["Shades"],
  }) +
  who(165, 292, 86, -3, "Girl", "Spike puffs", 2, "#17151a", "#2f6fde", {
    face: "Grin",
  }) +
  who(108, 346, 82, 7, "Boy", "Shaggy", 1, "#4a2a1a", "#ef7d2d", {
    top: "Hoodie",
  }) +
  who(218, 347, 82, -8, "Boy", "360 waves", 4, "#17151a", "#e8629b", {
    top: "Jersey",
    face: "Grin",
  }) +
  washi(62, 184, 48, -52, "dots") +
  washi(276, 210, 50, -58, "ging") +
  word("ScRaP", 182, 50, 0) +
  word("SqUaD", 236, 50, 4) +
  washi(62, 265, 44, 30, "grid") +
  washi(272, 270, 48, -24, "stripe") +
  washi(44, 16, 62, -38, "stars", 19) +
  washi(285, 20, 60, 40, "polka", 19) +
  washi(166, 13, 44, -5, "ging") +
  washi(46, 378, 58, 42, "stripe", 19) +
  washi(283, 376, 58, -40, "dots", 19) +
  [
    [50, 108, "★", "#f2c230", 26, -10],
    [122, 100, "♥", "#d8343f", 24, 12],
    [212, 102, "★", "#2f6fde", 24, 8],
    [286, 108, "✿", "#e8629b", 28, 0],
    [44, 328, "✿", "#ef7d2d", 26, 10],
    [287, 218, "★", "#f2c230", 28, 14],
    [118, 282, "★", "#8a5cd1", 22, -8],
    [214, 276, "♥", "#e8629b", 24, 10],
    [52, 388, "✿", "#f08ab8", 30, 0],
    [280, 388, "★", "#f2c230", 30, -12],
    [163, 392, "♥", "#d8343f", 24, 0],
    [120, 24, "★", "#fff1a8", 22, 0],
    [214, 22, "✿", "#ffffff", 22, 0],
  ]
    .map((a) => bit(...a))
    .join("") +
  '<rect width="28" height="400" fill="#f27bab"/>' +
  `<path d="${N(13, (i) => `M14 ${14 + i * 30}v14`)}" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></svg>`;
let pages = [[]],
  n = 0,
  sel = -1;
try {
  const d = JSON.parse(localStorage.getItem("book"));
  if (Array.isArray(d) && d.length)
    pages = d.map((page) =>
      (Array.isArray(page) ? page : [])
        .filter((s) => s && typeof s === "object")
        .map((s) => ({
          look: cleanLook(s.look),
          x: Math.max(0, Math.min(100, +s.x || 0)),
          y: Math.max(0, Math.min(100, +s.y || 0)),
          w: Math.max(12, Math.min(70, +s.w || 30)),
        })),
    );
} catch (e) {}
let cur = {
  body: "Girl",
  hair: "Braids",
  face: "Chill",
  top: "Tee",
  bottom: "Jeans",
  shoes: "Sneakers",
  hat: "None",
  glasses: "None",
  extras: ["Headphones"],
  shoeColor: "#f7f5f0",
  hatColor: "#2f6fde",
  skin: "#a9714b",
  hairColor: "#17151a",
  topColor: "#f08ab8",
  bottomColor: "#2f6fde",
};
const clipHalf = (pts, a, b, t, sign) =>
  pts.flatMap((p, i) => {
    const q = pts[(i + 1) % pts.length],
      f = (v) => sign * (a * v[0] + b * v[1] - t),
      F = f(p),
      G = f(q),
      out = F <= 0 ? [p] : [];
    if (F * G < 0) {
      const u = F / (F - G);
      out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]);
    }
    return out;
  });
const poly = (p) =>
  p.length
    ? `polygon(${p.map(([x, y]) => `${x}px ${y}px`).join(",")})`
    : "polygon(0 0,0 0,0 0)";
function peel(el, off, done) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    done && done();
    return;
  }
  const front = el.querySelector("svg"),
    w = el.offsetWidth,
    h = el.offsetHeight,
    a = 1 / w,
    b = 1 / h,
    k = a * a + b * b,
    box = [
      [-40, -40],
      [w + 40, -40],
      [w + 40, h + 40],
      [-40, h + 40],
    ];
  const flap = document.createElement("div");
  flap.className = "flap";
  flap.append(front.cloneNode(true));
  el.append(flap);
  el.classList.add("peeling");
  let t0;
  const step = (now) => {
    t0 ??= now;
    const p = Math.min(1, (now - t0) / 900),
      e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p),
      t = off ? 2.2 - 2.3 * e : -0.1 + 2.3 * e;
    front.style.clipPath = poly(clipHalf(box, a, b, t, 1));
    flap.style.clipPath = poly(clipHalf(box, a, b, t, -1));
    flap.style.transform = `matrix(${1 - (2 * a * a) / k},${(-2 * a * b) / k},${(-2 * a * b) / k},${1 - (2 * b * b) / k},${(2 * t * a) / k},${(2 * t * b) / k})`;
    flap.style.opacity = Math.min(1, (off ? 1 - p : p) * 4);
    el.style.scale = 1 + 0.1 * (off ? e : 1 - e);
    if (p < 1) requestAnimationFrame(step);
    else {
      flap.remove();
      front.style.clipPath = "";
      el.style.scale = "";
      el.classList.remove("peeling");
      if (off) front.style.visibility = "hidden";
      done && done();
    }
  };
  step(performance.now());
}
const save = () => {
  try {
    localStorage.setItem("book", JSON.stringify(pages));
  } catch (e) {}
};
let bgs = {};
try {
  const rawBgs = JSON.parse(localStorage.getItem("bgs")) || {};
  for (const k in rawBgs)
    if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(rawBgs[k]))
      bgs[k] = rawBgs[k];
} catch (e) {}
const saveBgs = () => {
  try {
    localStorage.setItem("bgs", JSON.stringify(bgs));
  } catch (e) {
    $("note").textContent =
      "This browser is out of space, so your newest picture may not be saved.";
  }
};
$("addpage").onclick = () => {
  pages.push([]);
  n = pages.length - 1;
  sel = -1;
  save();
  render();
};
let armed = 0;
$("delpage").onclick = (e) => {
  const b = e.target;
  if (!armed) {
    b.textContent = "Tap again to delete";
    armed = setTimeout(() => {
      armed = 0;
      b.textContent = "Delete this page";
    }, 3000);
    return;
  }
  clearTimeout(armed);
  armed = 0;
  b.textContent = "Delete this page";
  pages.splice(n, 1);
  const m = {};
  for (const k in bgs) if (+k != n) m[+k > n ? k - 1 : k] = bgs[k];
  bgs = m;
  n = Math.max(0, n - 1);
  sel = -1;
  save();
  saveBgs();
  render();
};
$("nobg").onclick = () => {
  delete bgs[n];
  try {
    localStorage.setItem("bgs", JSON.stringify(bgs));
  } catch (e) {}
  render();
};
$("bg").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (!f.type.startsWith("image/") || f.size > 15 * 1024 * 1024) {
    $("note").textContent = "Please pick a picture under 15 MB.";
    e.target.value = "";
    return;
  }
  const i = new Image();
  i.onerror = () => {
    $("note").textContent = "That picture could not be opened, try another one.";
    URL.revokeObjectURL(i.src);
  };
  i.onload = () => {
    const v = document.createElement("canvas"),
      k = Math.min(1, 900 / Math.max(i.width, i.height));
    v.width = i.width * k;
    v.height = i.height * k;
    v.getContext("2d").drawImage(i, 0, 0, v.width, v.height);
    bgs[n] = v.toDataURL("image/jpeg", 0.8);
    saveBgs();
    URL.revokeObjectURL(i.src);
    render();
  };
  i.src = URL.createObjectURL(f);
  e.target.value = "";
};
function render() {
  $("title").textContent = `Page ${n + 1} of ${pages.length}`;
  $("delpage").hidden = pages.length < 2;
  $("page").innerHTML =
    (bgs[n]
      ? `<img id="scene" src="${bgs[n]}" alt="" style="object-fit:cover">`
      : `<label id="empty" for="bg"><b>＋ Add your picture</b><span>then create your stickers</span></label>`) +
    pages[n]
      .map(
        (s, i) =>
          `<div class="st${i == sel ? " on" : ""}" data-i="${i}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%">${draw(s.look)}</div>`,
      )
      .join("");
  $("tools").hidden = sel < 0;
  $("nobg").hidden = !bgs[n];
}
const turn = (d) => {
  n = (n + d + pages.length) % pages.length;
  sel = -1;
  render();
  const e = $("page");
  e.classList.remove("flip");
  void e.offsetWidth;
  e.classList.add("flip");
};
$("cover").onclick = () => {
  $("cover").hidden = true;
  $("book").hidden = false;
  turn(0);
};
$("close").onclick = () => {
  $("book").hidden = true;
  $("cover").hidden = false;
  sel = -1;
  scrollTo(0, 0);
};
$("prev").onclick = () => turn(-1);
$("next").onclick = () => turn(1);
let drag = null;
$("page").onpointerdown = (e) => {
  const el = e.target.closest(".st");
  sel = el ? +el.dataset.i : -1;
  [...$("page").querySelectorAll(".st")].forEach((x) =>
    x.classList.toggle("on", x === el),
  );
  $("tools").hidden = !el;
  if (el) {
    const s = pages[n][sel],
      b = $("page").getBoundingClientRect();
    drag = { el, s, b, x: e.clientX, y: e.clientY, sx: s.x, sy: s.y };
    el.classList.add("lift");
    $("page").setPointerCapture(e.pointerId);
  }
};
$("page").onpointermove = (e) => {
  if (!drag) return;
  const { el, s, b } = drag,
    lim = (v) => Math.max(0, Math.min(100, v));
  s.x = lim(drag.sx + ((e.clientX - drag.x) / b.width) * 100);
  s.y = lim(drag.sy + ((e.clientY - drag.y) / b.height) * 100);
  el.style.left = s.x + "%";
  el.style.top = s.y + "%";
};
$("page").onpointerup = $("page").onpointercancel = () => {
  drag && drag.el.classList.remove("lift");
  drag = null;
  save();
};
$("tools").onclick = (e) => {
  const t = e.target.dataset.t,
    s = pages[n][sel];
  if (!t || !s) return;
  if (t == "del") {
    const list = pages[n],
      el = $("page").querySelector(`.st[data-i="${sel}"]`);
    if (el.classList.contains("peeling")) return;
    el.classList.remove("on");
    peel(el, true, () => {
      list.splice(list.indexOf(s), 1);
      sel = -1;
      save();
      render();
    });
    return;
  } else s.w = Math.max(12, Math.min(70, s.w + (t == "big" ? 4 : -4)));
  save();
  render();
};
const names = {
  body: "Body",
  hair: "Hair",
  face: "Face",
  top: "Top",
  bottom: "Bottoms",
  shoes: "Shoes",
  hat: "Hat",
  glasses: "Glasses",
  extras: "Extras (pick as many as you like)",
  skin: "Skin",
};
const ck = {
  hair: "hairColor",
  top: "topColor",
  bottom: "bottomColor",
  shoes: "shoeColor",
  hat: "hatColor",
  glasses: "glassesColor",
};
const any = (a) => a[(Math.random() * a.length) | 0];
const random = () => {
  const o = { body: any(O.body) };
  for (const k in O)
    if (k != "body" && k != "extras")
      o[k] = any(k == "hair" ? (o.body == "Boy" ? BH : GH) : O[k]);
  o.extras = O.extras.filter(() => Math.random() < 0.22);
  o.xc = {};
  if (o.extras.includes("Shades")) o.glasses = "None";
  for (const k in C) o[k] = any(C[k]);
  return o;
};
let crew = null;
try {
  crew = JSON.parse(localStorage.getItem("crew2"));
} catch (e) {}
if (Array.isArray(crew)) crew = crew.slice(0, 12).map(cleanLook);
if (!Array.isArray(crew)) {
  crew = [];
  for (let i = 0; i < 6; i++) crew.push(random());
}
function maker() {
  $("preview").innerHTML = draw(cur);
  const btn = (k, x, sw) =>
    `<button data-k="${k}" data-v="${x}" aria-pressed="${k == "extras" ? (cur.extras || []).includes(x) : cur[k] == x}" ${sw ? `class="sw" style="background:${x};${cur[k] == x ? "outline:3px solid var(--ink)" : ""}" aria-label="${k} ${x}"` : ""}>${sw ? "" : x}</button>`;
  $("opts").innerHTML = Object.keys(names)
    .map((k) => {
      const col = k == "skin" ? "skin" : ck[k];
      return (
        (k == "extras"
          ? (cur.extras || [])
              .map(
                (e) =>
                  `<div><b>${e} color</b>${[...COL, "#e0bd62"].map((v) => `<button class="sw" style="background:${v};${((cur.xc || {})[e] || XD[e]) == v ? "outline:3px solid var(--ink)" : ""}" data-k="xc:${e}" data-v="${v}" aria-label="${e} ${v}"></button>`).join("")}</div>`,
              )
              .join("")
          : "") +
        `<div><b>${names[k]}</b>${k == "skin" ? "" : (k == "hair" ? (cur.body == "Boy" ? BH : GH) : O[k]).map((x) => btn(k, x)).join("")}</div>${col ? `<div>${C[col].map((x) => btn(col, x, 1)).join("")}</div>` : ""}`
      );
    })
    .join("");
  $("line").innerHTML = crew
    .map(
      (x, i) =>
        `<span class="slot"><button data-i="${i}" aria-label="Edit character ${i + 1}">${draw(x)}</button><button class="x" data-x="${i}" aria-label="Remove character ${i + 1} from lineup">✕</button></span>`,
    )
    .join("");
}
$("rand").onclick = () => {
  cur = random();
  maker();
};
$("add").onclick = () => {
  crew.push({ ...cur });
  crew = crew.slice(-12);
  try {
    localStorage.setItem("crew2", JSON.stringify(crew));
  } catch (e) {}
  maker();
};
$("line").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.x) {
    crew.splice(+b.dataset.x, 1);
    try {
      localStorage.setItem("crew2", JSON.stringify(crew));
    } catch (e) {}
  } else cur = { ...crew[b.dataset.i] };
  maker();
};
$("create").onclick = () => {
  $("maker").hidden = false;
  maker();
};
$("opts").onclick = (e) => {
  const { k, v } = e.target.dataset;
  if (!k) return;
  if (k == "extras") {
    const a = cur.extras || [];
    cur.extras = a.includes(v) ? a.filter((x) => x != v) : [...a, v];
    if (v == "Shades") cur.glasses = "None";
  } else if (k.startsWith("xc:")) cur.xc = { ...cur.xc, [k.slice(3)]: v };
  else {
    cur[k] = v;
    if (k == "body") cur.hair = (v == "Boy" ? BH : GH)[0];
    if (k == "glasses" && v != "None")
      cur.extras = (cur.extras || []).filter((x) => x != "Shades");
  }
  maker();
};
$("opts").addEventListener("click", (e) => {
  const { k, v } = e.target.dataset;
  if (k) {
    const b = $("opts").querySelector(`[data-k="${k}"][data-v="${v}"]`);
    if (b) b.focus({ preventScroll: true });
  }
});
$("create").addEventListener("click", () => {
  $("maker").scrollTop = 0;
  $("rand").focus({ preventScroll: true });
});
addEventListener("keydown", (e) => {
  if (e.key == "Escape" && !$("maker").hidden) {
    $("maker").hidden = true;
    $("create").focus();
  }
});
$("cancel").onclick = () => ($("maker").hidden = true);
$("stick").onclick = () => {
  pages[n].push({ look: { ...cur }, x: 50, y: 62, w: 30 });
  sel = pages[n].length - 1;
  $("maker").hidden = true;
  save();
  render();
  const el = $("page").querySelector(`.st[data-i="${sel}"]`);
  el.scrollIntoView({ block: "nearest" });
  peel(el, false);
};
