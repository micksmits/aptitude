import { COLUMNS, MAX_DRIPS, MAX_DROPS } from "@/components/liquid/simulation"

export const vertexShader = `#version 300 es
void main() {
  // One triangle that covers everything.
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`

/** Works in CSS pixels, with y going up from the bottom of the card. */
export const fragmentShader = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uScale;
uniform float uTime;
uniform float uLevel;
uniform float uHeights[${COLUMNS}];
uniform vec3 uDrops[${MAX_DROPS}];
uniform int uDropCount;
// Per drip: x, y of the drop, its radius, and the thickness of the trail.
uniform vec4 uDrips[${MAX_DRIPS}];
uniform int uDripCount;
uniform int uStyle;
// Over the page instead of in a card: no glass, and see-through above it.
uniform bool uOverPage;

out vec4 outColor;

// --- Noise ---

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + 71.7));
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x),
    f.y
  );
}

const mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);

float fbm(vec2 p) {
  float sum = 0.0;
  float size = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += size * noise(p);
    p = turn * p + 17.3;
    size *= 0.5;
  }
  return sum;
}

// --- Shape ---

float surface(float x) {
  float at = clamp(x / uSize.x, 0.0, 1.0) * float(${COLUMNS - 1});
  int i = int(min(floor(at), float(${COLUMNS - 2})));
  float f = at - float(i);
  float a = uHeights[max(i - 1, 0)];
  float b = uHeights[i];
  float c = uHeights[i + 1];
  float d = uHeights[min(i + 2, ${COLUMNS - 1})];
  float wave = b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d
    + f * (3.0 * (b - c) + d - a)));
  return uLevel + wave
    + 1.6 * sin(x * 0.045 + uTime * 1.3)
    + 1.0 * sin(x * 0.083 - uTime * 1.9);
}

// The smallest of two distances, with a smooth corner where they meet.
float melt(float a, float b, float size) {
  float h = clamp(0.5 + 0.5 * (a - b) / size, 0.0, 1.0);
  return mix(a, b, h) - size * h * (1.0 - h) * 0.6;
}

// Distance to what runs down the glass, and to the wet edge it comes from.
float drips(vec2 p) {
  float edge = 3.0 + 2.6 * noise(vec2(p.x / 21.0, uTime * 0.12)) + 1.2 * noise(vec2(p.x / 8.0, 4.0));
  float d = uSize.y - edge - p.y;
  for (int i = 0; i < uDripCount; i++) {
    vec4 drip = uDrips[i];
    // Almost straight, but never quite.
    float x = p.x - drip.x - 0.7 * sin(p.y * 0.021 + drip.x);

    // One thick streak: wide where it leaves the edge, with a rounded end that
    // is only a little wider than the rest.
    float up = max(p.y - drip.y, 0.0);
    float width = drip.w * (0.88 + 0.24 * noise(vec2(drip.x, p.y / 38.0)));
    width += max(drip.z - width, 0.0) * exp(-up / 22.0);
    width += 4.5 * clamp(drip.w / 3.0, 0.0, 1.0) * exp(-max(uSize.y - p.y, 0.0) / 13.0);
    float trail = length(vec2(x, max(drip.y - p.y, 0.0))) - width;

    vec2 to = vec2(x, p.y - drip.y);
    d = melt(d, melt(trail, length(to) - drip.z, 3.0), 7.0);
  }
  return d;
}

// Distance to the liquid: below zero inside. Drops melt into the surface.
float field(vec2 p) {
  float slope = (surface(p.x + 1.5) - surface(p.x - 1.5)) / 3.0;
  float d = (p.y - surface(p.x)) / sqrt(1.0 + slope * slope);
  for (int i = 0; i < uDropCount; i++) {
    float drop = length(p - uDrops[i].xy) - uDrops[i].z;
    d = melt(d, drop, 9.0);
  }
  return uStyle == 3 && !uOverPage ? melt(d, drips(p), 9.0) : d;
}

// Glowing specks that rise and twinkle. Each one lives in its own cell.
float specks(vec2 p, float cell, float speed, float radius, float amount) {
  vec2 q = p / cell;
  q.y -= uTime * speed;
  q.x += 0.25 * sin(q.y * 1.7 + uTime * 0.6);
  vec2 id = floor(q);
  vec2 random = hash2(id);
  if (random.x > amount) return 0.0;
  vec2 at = 0.5 + 0.5 * (hash2(id + 9.1) - 0.5);
  float d = length(fract(q) - at) * cell;
  float twinkle = 0.55 + 0.45 * sin(uTime * (2.0 + 4.0 * random.y) + 40.0 * random.y);
  float size = radius * (0.5 + random.y);
  return twinkle * (exp(-d * d / (size * size)) + 0.16 * exp(-d / (size * 2.4)));
}

// --- Lava ---

vec3 heat(float t) {
  vec3 c = mix(vec3(0.035, 0.008, 0.008), vec3(0.36, 0.02, 0.008), smoothstep(0.0, 0.3, t));
  c = mix(c, vec3(0.95, 0.19, 0.015), smoothstep(0.25, 0.55, t));
  c = mix(c, vec3(1.0, 0.58, 0.09), smoothstep(0.5, 0.8, t));
  return mix(c, vec3(1.0, 0.93, 0.62), smoothstep(0.78, 1.05, t));
}

float crust(vec2 q, out float cracks) {
  vec2 warp = vec2(fbm(q + uTime * 0.05), fbm(q + vec2(5.2, 1.3) - uTime * 0.06));
  vec2 r = q + 1.7 * (warp - 0.5);
  float plates = fbm(r * 1.25 + vec2(0.0, -uTime * 0.05));
  float ridge = 1.0 - abs(2.0 * noise(r * 2.3 + 4.0) - 1.0);
  cracks = pow(ridge, 7.0) + 0.6 * pow(1.0 - abs(2.0 * noise(r * 5.1) - 1.0), 9.0);
  return plates;
}

vec3 lava(vec2 p, float d) {
  float inside = smoothstep(0.7, -0.7, d);
  float depth = max(-d, 0.0);
  vec2 q = p / 78.0 + vec2(0.0, uTime * 0.035);
  float cracks;
  float cracksBeside;
  float plates = crust(q, cracks);
  float beside = crust(q + vec2(-0.02, 0.025), cracksBeside);

  float pulse = 0.85 + 0.15 * sin(uTime * 0.9 + plates * 9.0);
  float t = smoothstep(0.36, 0.78, plates) * 0.75 + cracks * 0.55 * pulse;
  t += 0.75 * exp(-depth / 7.0) + 0.22 * exp(-depth / 40.0);
  vec3 liquid = heat(t);
  // Light from above on the cold plates.
  float relief = clamp((plates - beside) * 9.0, -0.4, 1.0);
  liquid += vec3(0.34, 0.12, 0.07) * relief * smoothstep(0.55, 0.1, t);

  float above = max(d, 0.0);
  float flicker = 0.88 + 0.12 * noise(vec2(uTime * 2.2, p.x / 50.0));
  vec3 air = vec3(0.028, 0.022, 0.026);
  air += vec3(1.0, 0.27, 0.05) * (0.5 * exp(-above / 11.0) + 0.2 * exp(-above / 62.0)) * flicker;
  float smoke = fbm(vec2(p.x / 44.0, p.y / 70.0 - uTime * 0.22));
  air += vec3(0.3, 0.07, 0.03) * smoke * smoke * exp(-above / 85.0) * 0.8;
  float embers = specks(p, 34.0, 1.0, 1.0, 0.42) + specks(p + 13.0, 53.0, 0.55, 1.5, 0.42);
  air += vec3(1.0, 0.5, 0.14) * embers * exp(-above / 130.0) * 1.3;
  return mix(air, liquid, inside);
}

// --- Liquid metal ---

float lamp(float distance, float width, float blur) {
  return smoothstep(width + blur, 0.0, abs(distance)) * width / (width + blur);
}

// A dark studio with a few lamps, for the metal to mirror.
vec3 studio(vec3 r) {
  // Where the mirror bends sharply, lamps blur instead of becoming jagged.
  float blur = min(length(fwidth(r.xy)) * 1.5, 0.5);
  vec3 c = mix(vec3(0.05, 0.055, 0.07), vec3(0.4, 0.44, 0.51), smoothstep(-0.8, 0.9, r.y));
  c += vec3(1.0, 0.98, 0.95) * 1.35 * smoothstep(0.36 - blur, 0.56 + blur, r.y)
    * smoothstep(0.92 + blur, 0.7 - blur, r.y) * smoothstep(0.85, 0.1, abs(r.x + 0.1));
  c += vec3(0.6, 0.74, 1.0) * 0.8 * lamp(r.x - 0.6 + r.y * 0.25, 0.17, blur);
  c += vec3(1.0, 0.74, 0.54) * 0.5 * lamp(r.x + 0.68 + r.y * 0.1, 0.17, blur);
  c += vec3(0.6, 0.66, 0.78) * 0.5 * lamp(r.y + 0.38, 0.13, blur);
  return c;
}

float swell(vec2 q) {
  vec2 warp = vec2(noise(q * 0.9 + uTime * 0.13), noise(q * 0.9 + 7.7 - uTime * 0.11));
  q += 1.9 * warp;
  return noise(q * 1.1 + uTime * 0.09) + 0.35 * noise(q * 2.2 - uTime * 0.12);
}

vec3 metal(vec2 p, float d, vec2 slope) {
  float inside = smoothstep(0.7, -0.7, d);
  float depth = max(-d, 0.0);
  vec2 q = p / 74.0;
  float e = 0.03;
  float h = swell(q);
  vec2 tilt = vec2(swell(q + vec2(e, 0)) - h, swell(q + vec2(0, e)) - h) / e;
  // Curves away at the edge, so it looks thick and round.
  vec3 n = normalize(vec3(-tilt * 0.62 + slope * 2.4 * exp(-depth / 6.5), 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float edge = pow(1.0 - n.z, 1.6);

  vec3 liquid = studio(r);
  vec3 film = 0.5 + 0.5 * cos(6.283 * (vec3(0.0, 0.33, 0.67) + h * 0.9 + edge));
  liquid *= mix(vec3(1.0), 0.65 + 0.7 * film, 0.16 + 0.3 * edge);
  liquid += vec3(0.7, 0.78, 0.9) * 0.4 * exp(-depth / 1.6);
  liquid *= 0.72 + 0.28 * exp(-depth / 120.0);

  float above = max(d, 0.0);
  vec3 air = vec3(0.026, 0.028, 0.034);
  air += vec3(0.3, 0.36, 0.46) * (0.2 * exp(-above / 9.0) + 0.1 * exp(-above / 55.0));
  return mix(air, liquid, inside);
}

// --- Elvish light ---

float star(vec2 p, float size) {
  float d = length(p);
  vec2 a = abs(p);
  float rays = exp(-a.x / (size * 0.35)) * exp(-a.y / (size * 2.6))
    + exp(-a.y / (size * 0.35)) * exp(-a.x / (size * 2.6));
  return exp(-d * d / (size * size * 0.35)) + 0.75 * rays;
}

float stars(vec2 p) {
  float cell = 62.0;
  vec2 q = p / cell;
  q.y -= uTime * 0.13;
  vec2 id = floor(q);
  vec2 random = hash2(id + 3.3);
  float life = pow(max(0.0, sin(uTime * (0.5 + random.x) + 50.0 * random.y)), 6.0);
  vec2 at = 0.5 + 0.4 * (hash2(id + 21.0) - 0.5);
  return life * star((fract(q) - at) * cell, 3.0 + 2.5 * random.x);
}

vec3 starlight(vec2 p, float d) {
  float inside = smoothstep(1.2, -1.2, d);
  float depth = max(-d, 0.0);
  float down = depth / max(uLevel, 1.0);

  vec2 q = p / 62.0;
  vec2 warp = vec2(fbm(q * 0.8 + uTime * 0.07), fbm(q * 0.8 + 9.0 - uTime * 0.08)) - 0.5;
  float veil = fbm(q * 1.1 + warp * 2.6 + vec2(0.0, -uTime * 0.09));
  float silk = pow(1.0 - abs(2.0 * fbm(q * 0.9 + warp * 3.2 + 3.0) - 1.0), 7.0);
  float silk2 = pow(1.0 - abs(2.0 * fbm(q * 1.5 - warp * 2.8 + 11.0) - 1.0), 10.0);

  vec3 teal = vec3(0.16, 0.86, 0.76);
  vec3 silver = vec3(0.86, 0.97, 1.0);
  vec3 gold = vec3(1.0, 0.84, 0.5);
  vec3 liquid = mix(vec3(0.03, 0.25, 0.3), vec3(0.025, 0.045, 0.17), smoothstep(0.0, 1.0, down));
  liquid += mix(vec3(0.1, 0.16, 0.48), teal, veil) * veil * veil * 1.0;
  liquid += mix(teal, silver, silk) * silk * 0.62;
  liquid += mix(silver, gold, 0.75) * silk2 * 0.5;
  liquid += silver * 0.85 * exp(-depth / 2.2) + teal * 0.5 * exp(-depth / 16.0);

  float above = max(d, 0.0);
  vec3 air = vec3(0.014, 0.022, 0.036);
  air += teal * (0.42 * exp(-above / 8.0) + 0.16 * exp(-above / 58.0));
  // Curtains of light, like an aurora standing on the surface.
  float curtain = fbm(vec2(p.x / 34.0 + 0.6 * sin(p.y / 70.0 + uTime * 0.3), uTime * 0.16));
  air += mix(teal, vec3(0.45, 0.5, 1.0), clamp(above / 130.0, 0.0, 1.0))
    * pow(curtain, 3.0) * 1.7 * exp(-above / 80.0);

  vec3 c = mix(air, liquid, inside);
  float reach = mix(exp(-above / 150.0), 0.75, inside);
  float dust = specks(p, 23.0, 0.45, 0.8, 0.5) + specks(p + 7.0, 41.0, 0.3, 1.25, 0.5);
  c += mix(silver, gold, hash(floor(p / 41.0))) * dust * reach * 0.8;
  c += mix(silver, gold, 0.3) * stars(p) * reach * 1.1;
  c += silver * stars(p.yx * vec2(1.0, -1.0) + vec2(31.0, uTime * 9.0)) * reach * 0.7;
  return c;
}

// --- Blood ---

// Red blood cells: soft discs with a dent, tumbling as they drift by.
vec2 cells(vec2 p, float cell, float speed) {
  vec2 q = p / cell;
  q += vec2(uTime * speed, 0.3 * sin(q.x * 0.9 + uTime * 0.4));
  vec2 id = floor(q);
  vec2 random = hash2(id + cell);
  if (random.x > 0.62) return vec2(0.0);
  vec2 at = (fract(q) - 0.5 - 0.22 * (hash2(id + 5.0) - 0.5)) * cell;
  float angle = random.y * 6.283 + uTime * (random.x - 0.3) * 0.9;
  at = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * at;
  at.y /= 0.5 + 0.5 * abs(sin(uTime * 0.35 + random.x * 20.0));
  float r = length(at) / (cell * 0.31);
  float disc = smoothstep(1.0, 0.86, r);
  float rim = exp(-pow((r - 0.68) / 0.2, 2.0));
  return vec2(disc, rim * disc);
}

vec3 blood(vec2 p, float d, vec2 slope) {
  float inside = smoothstep(0.7, -0.7, d);
  float depth = max(-d, 0.0);
  // Two beats close together, then a pause.
  float beat = fract(uTime * 0.85);
  float pulse = exp(-pow((beat - 0.12) / 0.055, 2.0)) + 0.65 * exp(-pow((beat - 0.33) / 0.07, 2.0));

  vec2 q = p / 92.0 + vec2(uTime * 0.02, 0.0);
  float e = 0.03;
  float h = swell(q);
  vec2 tilt = vec2(swell(q + vec2(e, 0)) - h, swell(q + vec2(0, e)) - h) / e;
  vec3 n = normalize(vec3(-tilt * 0.36 + slope * 2.2 * exp(-depth / 7.0), 1.0));

  // Light only gets through where it's thin.
  float thin = exp(-depth / 20.0);
  vec3 liquid = mix(vec3(0.15, 0.002, 0.01), vec3(0.42, 0.008, 0.022), smoothstep(0.35, 1.0, h));
  liquid += vec3(0.5, 0.02, 0.025) * thin;
  liquid += vec3(0.3, 0.008, 0.018) * pulse * (0.25 + 0.6 * smoothstep(0.4, 1.1, h));

  vec2 far = cells(p + n.xy * 6.0 + 40.0, 27.0, 0.13);
  vec2 near = cells(p + n.xy * 9.0, 45.0, 0.24);
  float below = smoothstep(4.0, 34.0, depth);
  liquid = mix(liquid, liquid * 0.8 + vec3(0.09, 0.0, 0.006), far.x * 0.6 * below);
  liquid += vec3(0.24, 0.018, 0.022) * far.y * below;
  liquid = mix(liquid, liquid * 0.65 + vec3(0.13, 0.002, 0.01), near.x * 0.8 * below);
  liquid += vec3(0.46, 0.05, 0.05) * near.y * below;

  // Wet and glossy.
  vec3 toLight = normalize(vec3(-0.35, 0.62, 0.75));
  float gloss = max(dot(reflect(vec3(0.0, 0.0, -1.0), n), toLight), 0.0);
  liquid += vec3(1.0, 0.78, 0.76) * (0.75 * pow(gloss, 60.0) + 0.09 * pow(gloss, 9.0));
  liquid += vec3(1.0, 0.36, 0.34) * 0.4 * exp(-depth / 1.5);

  // On the glass it's a thin, dark thread, with light on the upper left side.
  float onGlass = smoothstep(1.0, 16.0, p.y - surface(p.x));
  float lit = max(dot(slope, vec2(-0.78, 0.62)), 0.0);
  vec3 thread = mix(vec3(0.42, 0.012, 0.026), vec3(0.23, 0.004, 0.013), smoothstep(0.0, 4.0, depth));
  thread += vec3(1.0, 0.5, 0.48) * 0.55 * lit * lit * smoothstep(0.3, 1.4, depth) * exp(-depth / 2.6);
  liquid = mix(liquid, thread, onGlass);

  // Only the pool glows, not what runs down the glass.
  float above = max(p.y - surface(p.x), 0.0);
  vec3 air = vec3(0.028, 0.018, 0.021);
  air += vec3(0.5, 0.02, 0.035) * (0.28 * exp(-above / 12.0) + (0.16 + 0.12 * pulse) * exp(-above / 75.0));
  float mist = fbm(p / vec2(58.0, 42.0) + vec2(uTime * 0.05, -uTime * 0.04));
  air += vec3(0.26, 0.01, 0.022) * mist * mist * exp(-above / 110.0);
  return mix(air, liquid, inside);
}

vec3 paint(int style, vec2 p, float d, vec2 slope) {
  if (style == 0) return lava(p, d);
  if (style == 1) return metal(p, d, slope);
  if (style == 2) return starlight(p, d);
  return blood(p, d, slope);
}

void main() {
  vec2 p = gl_FragCoord.xy / uScale;
  float d = field(p);
  vec2 slope = vec2(field(p + vec2(1, 0)) - d, field(p + vec2(0, 1)) - d);

  vec3 c = paint(uStyle, p, d, slope);

  // The glass: darker at the sides, with a soft reflection.
  float cover = 1.0;
  if (uOverPage) {
    cover = max(smoothstep(0.7, -0.7, d), 0.85 * exp(-max(d, 0.0) / 26.0));
  } else {
    vec2 side = min(p, uSize - p);
    c *= 0.72 + 0.28 * smoothstep(0.0, 26.0, min(side.x, side.y));
    c += 0.022 * smoothstep(0.0, 1.0, p.y / uSize.y) * smoothstep(0.05, 0.0, abs(p.x / uSize.x - 0.13 - 0.06 * p.y / uSize.y));
  }

  // Bright colors run towards white, and noise hides color bands.
  c = mix(c, 1.0 - exp(-c * 1.5), 0.45);
  c += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) / 160.0;
  outColor = vec4(clamp(c, 0.0, 1.0) * cover, cover);
}`
