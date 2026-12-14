// WebGL2 renderer for one glass. It does what Glisse's glass does in Chromium (MIT,
// https://github.com/0kzh/glisse: the bezel profile, the two-pass pull, the three-channel split,
// the lit rim), but in a shader that reads a picture of the page, so it looks the same in every
// browser. The page picture is blurred once when it is uploaded; a draw is then one triangle
// with three texture reads per pixel, so a moving glass costs almost nothing.

export type GlassLook = {
  /** Reach of the bend, in multiples of `depth`. */
  strength: number;
  /** How far the red and green rays are spread over the blue one (red 1 + 0.2x, green 1 + 0.1x). */
  dispersion: number;
  /** Width of the bending band, as a fraction of the glass's shorter side, and its cap in px. */
  depth: number;
  maxDepth: number;
  /** Gaussian blur of the backdrop, px. */
  blur: number;
  /** Colour laid over the backdrop, straight alpha. */
  tint: [number, number, number, number];
  saturate: number;
  gain: number;
  /** Strength of the white rim light. */
  shine: number;
  /** The hairline along the edge, straight alpha. */
  edge: [number, number, number, number];
};

/** Glisse's "regular" glass for controls in its light theme. */
export const GLASS_LOOK: GlassLook = {
  strength: 2,
  dispersion: 0.6,
  depth: 0.3,
  maxDepth: 36,
  blur: 3,
  tint: [1, 1, 1, 0.6],
  saturate: 1.5,
  gain: 1,
  shine: 0.3,
  edge: [0, 0, 0, 20 / 255],
};

/** Clear glass for small controls that float over a picture: a faint tint, a wider and stronger bend, a
 *  brighter rim and a firmer hairline, so the lens reads even where little lies behind it. */
export const CLEAR_LOOK: GlassLook = {
  ...GLASS_LOOK,
  strength: 3,
  dispersion: 0.9,
  depth: 0.42,
  blur: 2,
  tint: [1, 1, 1, 0.14],
  saturate: 1.4,
  shine: 0.9,
  edge: [0, 0, 0, 34 / 255],
};

/** The page picture: `scale` canvas px to a css px (text is painted at the device's own density, so it has the
 *  weight it has on the page; the blur below brings it down to one texel to a css px). */
export type PageTexture = {
  canvas: HTMLCanvasElement;
  version: number;
  scale: number;
  /** Only this rectangle (css px of the picture) differs from version `from`. */
  dirty?: { from: number; x: number; y: number; w: number; h: number };
};

const VERTEX = `#version 300 es
out vec2 st;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  st = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const BLUR = `#version 300 es
precision highp float;
uniform sampler2D src;
uniform vec2 step_; // one texel along the blur direction
uniform float sigma;
uniform vec4 win; // where the source texture lies in the picture: offset (xy) and picture / texture size (zw)
in vec2 st;
out vec4 colour;
void main() {
  int reach = int(ceil(sigma * 3.0));
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -24; i <= 24; i++) {
    if (i < -reach || i > reach) continue;
    float w = exp(-float(i * i) / (2.0 * sigma * sigma));
    sum += texture(src, (st + step_ * float(i) - win.xy) * win.zw) * w;
    total += w;
  }
  colour = sum / total;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform vec2 size;      // the glass, css px
uniform float radius;   // corner radius, css px
uniform float depth;    // width of the bending band
uniform float round_;   // radius of the turn the pull makes round a corner
uniform float reach;    // strength * depth
uniform float most;     // the bezel profile's peak, to bring it to 0..1
uniform vec3 spectrum;  // reach multiplier for red, green, blue
uniform vec2 origin;    // the glass's top left in the page picture, css px
uniform vec2 span;      // the page picture, css px
uniform float density;  // device px to a css px
uniform vec4 tint;
uniform float saturation;
uniform float gain;
uniform float shine;
uniform vec4 edgeColour;
in vec2 st;
out vec4 colour;

float distanceTo(vec2 p) {
  vec2 q = abs(p) - size * 0.5 + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

// The way in from the rim, turned smoothly round each corner.
vec2 outward(vec2 p, float turn) {
  vec2 q = abs(p) - size * 0.5 + turn;
  if (q.x > 0.0 && q.y > 0.0) return sign(p) * q / length(q);
  return q.x > q.y ? vec2(sign(p.x), 0.0) : vec2(0.0, sign(p.y));
}

// How far a ray bends at t (0 at the rim, 1 at the band's inner edge): light through a bezel of
// glass (refractive index 1.5), the way Apple's lens does it.
float bezel(float t) {
  float tt = max(clamp(t, 0.0, 1.0), 0.004);
  float surface = pow(1.0 - pow(1.0 - tt, 4.0), 0.25);
  float incident = atan(pow(1.0 - tt, 3.0) / pow(surface, 3.0));
  float refracted = asin(sin(incident) / 1.5);
  return tan(incident - refracted) * (0.6 + surface) / most;
}

float pullAt(vec2 p) {
  float e = distanceTo(p);
  if (e >= 0.0 || depth <= 0.0 || -e >= depth) return 0.0;
  return bezel(-e / depth);
}

void main() {
  vec2 from = st * size - size * 0.5;
  float edge = distanceTo(from);

  // The lens: each channel is read from further in, first along y and then, from where that
  // landed, along x (as the two displacement maps follow each other), by its own reach.
  vec3 seen;
  for (int c = 0; c < 3; c++) {
    float scale = reach * spectrum[c];
    float dy = -0.5 * scale * pullAt(from) * outward(from, round_).y;
    vec2 mid = vec2(from.x, from.y + dy);
    float dx = -0.5 * scale * pullAt(mid) * outward(mid, round_).x;
    vec2 at = vec2(mid.x + dx, mid.y);
    seen[c] = texture(under, (origin + at + size * 0.5) / span)[c];
  }

  vec3 lit = min(seen * gain, 1.0);
  float s = saturation;
  mat3 sat = mat3(
    0.213 + 0.787 * s, 0.213 - 0.213 * s, 0.213 - 0.213 * s,
    0.715 - 0.715 * s, 0.715 + 0.285 * s, 0.715 - 0.715 * s,
    0.072 - 0.072 * s, 0.072 - 0.072 * s, 0.072 + 0.928 * s);
  vec3 base = clamp(sat * lit, 0.0, 1.0);
  base = base * (1.0 - tint.a) + tint.rgb * tint.a;

  // The rim: a white line along the edge, brightest where the edge faces the upper left or the
  // lower right, and a hairline of the edge colour (Glisse's rimMap).
  float rim = 1.22;
  float hairline = 0.5;
  float half_ = 0.5 / density;
  float d = -edge;
  if (d >= -half_ && d <= 2.0 * rim) {
    vec2 n = outward(from, clamp(radius, 0.0, min(size.x, size.y) * 0.5));
    float facing = abs(n.x + n.y);
    float along = max(0.0, d) / (rim * sqrt(max(1.0, facing)));
    float cover = clamp((d + half_) * density, 0.0, 1.0);
    float lined = clamp((min(hairline, d + half_) - max(0.0, d - half_)) * density, 0.0, 1.0);
    float light = along < 1.0 ? shine * pow(min(1.0, facing), 1.5) * (1.0 - pow(along, 1.5)) * cover : 0.0;
    float line = edgeColour.a * lined * (1.0 - light);
    float a = light + line;
    if (a > 0.0) base = base * (1.0 - a) + (vec3(light) + edgeColour.rgb * line) / a * a;
  }

  float inside = clamp(0.5 - edge, 0.0, 1.0);
  colour = vec4(base * inside, inside);
}`;

/** The bending band is this fraction of `depth` wide (measured against Glisse in Chromium: its rays
 *  stop bending by about two thirds of the nominal depth), though the rim bends them by the full reach. */
const BAND = 0.65;

/** The bezel profile's peak, found the way the profile itself is (256 samples, from t = 0.004). */
const BEZEL_PEAK = (() => {
  let most = 0;
  for (let i = 0; i < 256; i++) {
    const t = Math.max(0.004, i / 255);
    const surface = (1 - (1 - t) ** 4) ** 0.25;
    const incident = Math.atan((1 - t) ** 3 / surface ** 3);
    const refracted = Math.asin(Math.sin(incident) / 1.5);
    most = Math.max(most, Math.tan(incident - refracted) * (0.6 + surface));
  }
  return most;
})();

function compile(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

type Target = { texture: WebGLTexture; framebuffer: WebGLFramebuffer };

/** The drawing buffer starts this big (device px) and grows by this step: large enough for every card here. */
const MIN_BUFFER = { width: 640, height: 320 };
const STEP = 64;

export class GlassRenderer {
  private readonly gl: WebGL2RenderingContext;
  private readonly main: WebGLProgram;
  private readonly blur: WebGLProgram;
  private source: WebGLTexture | null = null;
  private halfway: Target | null = null;
  private blurred: Target | null = null;
  private version = -1;
  private blurredFor = 0;
  private crop: HTMLCanvasElement | null = null;
  private shownAt = "";
  private picture = { width: 1, height: 1 };
  lost = false;

  private constructor(
    readonly canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext,
    main: WebGLProgram,
    blur: WebGLProgram,
  ) {
    this.gl = gl;
    this.main = main;
    this.blur = blur;
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.lost = true;
    });
  }

  static create(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    });
    if (!gl) return null;
    const main = compile(gl, VERTEX, FRAGMENT);
    const blur = compile(gl, VERTEX, BLUR);
    return main && blur ? new GlassRenderer(canvas, gl, main, blur) : null;
  }

  private target(width: number, height: number): Target {
    const { gl } = this;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [name, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ] as const)
      gl.texParameteri(gl.TEXTURE_2D, name, value);
    const framebuffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, framebuffer };
  }

  private newSource() {
    const { gl } = this;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const [name, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ] as const)
      gl.texParameteri(gl.TEXTURE_2D, name, value);
    return texture;
  }

  /** One blur pass over a rectangle of `to` (all of it when `area` is null), reading `from`, which
   *  lies at `win` (see the shader) in the picture. */
  private pass(
    from: WebGLTexture,
    to: Target,
    step: [number, number],
    win: [number, number, number, number],
    area: [number, number, number, number] | null,
  ) {
    const { gl } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.framebuffer);
    gl.bindTexture(gl.TEXTURE_2D, from);
    gl.uniform2f(gl.getUniformLocation(this.blur, "step_"), ...step);
    gl.uniform4f(gl.getUniformLocation(this.blur, "win"), ...win);
    if (area) gl.scissor(...area);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /**
   * Takes just `dirty` of the picture (the rest of the blurred picture is still right): the part of the
   * canvas under it and a blur's reach around it goes to the GPU, and only the rectangle is blurred again.
   * Same result as a full `load`, for a fraction of the upload (the poster strip is about a sixth of the
   * picture at 2x). False when it cannot (the caller then loads the whole picture).
   */
  private update(page: PageTexture, dirty: NonNullable<PageTexture["dirty"]>, blur: number) {
    const { gl } = this;
    const { width, height } = this.picture;
    const { halfway, blurred } = this;
    if (!halfway || !blurred) return false;
    const reach = Math.ceil(Math.max(blur, 0.01) * 3) + 1; // what the blur shader reads on each side
    const x0 = Math.max(0, Math.floor(dirty.x));
    const x1 = Math.min(width, Math.ceil(dirty.x + dirty.w));
    const y0 = Math.max(0, Math.floor(dirty.y));
    const y1 = Math.min(height, Math.ceil(dirty.y + dirty.h));
    if (x1 <= x0 || y1 <= y0) return true; // none of it lies in the picture
    const sx0 = Math.max(0, x0 - reach);
    const sx1 = Math.min(width, x1 + reach);
    const sy0 = Math.max(0, y0 - reach);
    const sy1 = Math.min(height, y1 + reach);
    // The part of the canvas to upload, in whole canvas pixels.
    const { canvas } = page;
    const cx = Math.round((sx0 / width) * canvas.width);
    const cy = Math.round((sy0 / height) * canvas.height);
    const cw = Math.round((sx1 / width) * canvas.width) - cx;
    const ch = Math.round((sy1 / height) * canvas.height) - cy;
    const crop = (this.crop ??= document.createElement("canvas"));
    const ctx = crop.getContext("2d");
    if (!ctx || cw < 1 || ch < 1) return false;
    crop.width = cw;
    crop.height = ch;
    ctx.drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);

    const source = this.newSource();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, crop);
    gl.useProgram(this.blur);
    gl.uniform1i(gl.getUniformLocation(this.blur, "src"), 0);
    gl.uniform1f(gl.getUniformLocation(this.blur, "sigma"), Math.max(blur, 0.01));
    gl.viewport(0, 0, width, height);
    gl.disable(gl.BLEND);
    gl.enable(gl.SCISSOR_TEST);
    // Rows of `halfway` run bottom up and hold picture row height - 1 - r; `blurred`'s hold picture row r.
    const win: [number, number, number, number] = [
      cx / canvas.width,
      cy / canvas.height,
      canvas.width / cw,
      canvas.height / ch,
    ];
    this.pass(source, halfway, [1 / width, 0], win, [x0, height - sy1, x1 - x0, sy1 - sy0]);
    this.pass(halfway.texture, blurred, [0, 1 / height], [0, 0, 1, 1], [x0, y0, x1 - x0, y1 - y0]);
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteTexture(source);
    return true;
  }

  /** Whether the next draw can go ahead without loading (uploading and blurring) a new page picture. */
  ready(page: PageTexture) {
    return this.version === page.version && !!this.blurred;
  }

  /** Loads the page picture ahead of the first draw (see `warm` in manager.ts). */
  prepare(page: PageTexture, blur: number) {
    if (!this.lost) this.load(page, blur);
  }

  /** Takes the page picture and blurs it (once; draws only read the result). */
  private load(page: PageTexture, blur: number) {
    if (this.version === page.version && this.blurredFor === blur && this.blurred) return true;
    const { gl } = this;
    const largest = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if (page.canvas.width > largest || page.canvas.height > largest) return false;
    const width = Math.round(page.canvas.width / page.scale);
    const height = Math.round(page.canvas.height / page.scale);
    const started = performance.now();
    const same = this.picture.width === width && this.picture.height === height && !!this.blurred;
    const { dirty } = page;
    if (same && dirty && dirty.from === this.version && this.blurredFor === blur) {
      if (this.update(page, dirty, blur)) {
        this.version = page.version;
        performance.measure("glass-load-partial", { start: started, end: performance.now() });
        return true;
      }
    }
    if (!same) {
      for (const t of [this.halfway, this.blurred]) {
        if (!t) continue;
        gl.deleteTexture(t.texture);
        gl.deleteFramebuffer(t.framebuffer);
      }
      this.halfway = this.target(width, height);
      this.blurred = this.target(width, height);
      this.picture = { width, height };
    }
    this.source ??= this.newSource();
    gl.bindTexture(gl.TEXTURE_2D, this.source);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page.canvas);

    gl.useProgram(this.blur);
    gl.uniform1i(gl.getUniformLocation(this.blur, "src"), 0);
    gl.uniform1f(gl.getUniformLocation(this.blur, "sigma"), Math.max(blur, 0.01));
    gl.viewport(0, 0, width, height);
    gl.disable(gl.BLEND);
    if (!this.halfway || !this.blurred) return false;
    this.pass(this.source, this.halfway, [1 / width, 0], [0, 0, 1, 1], null);
    this.pass(this.halfway.texture, this.blurred, [0, 1 / height], [0, 0, 1, 1], null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    // Draws read only the blurred picture; the full-density one is not kept on the GPU.
    gl.deleteTexture(this.source);
    this.source = null;
    this.version = page.version;
    this.blurredFor = blur;
    performance.measure("glass-load-full", { start: started, end: performance.now() });
    return true;
  }

  /**
   * Draws the glass: `width` x `height` css px with `radius` corners, whose top left is at
   * (`x`, `y`) in the page picture (css px).
   */
  draw(
    page: PageTexture,
    box: { width: number; height: number; radius: number; x: number; y: number; density: number },
    look: GlassLook = GLASS_LOOK,
  ) {
    const { gl, canvas } = this;
    if (this.lost || !this.load(page, look.blur)) return false;
    const width = Math.max(1, Math.round(box.width * box.density));
    const height = Math.max(1, Math.round(box.height * box.density));
    // The drawing buffer only ever grows, in steps, and the glass is drawn in its top left corner: resizing
    // a WebGL canvas reallocates its GPU surface and stalled the main thread (0.2 s and more) each time a
    // card changed size, as the poster caption does from one poster to the next. The canvas element is
    // sized to the buffer (one buffer pixel to `density` per css px), so nothing is scaled; what lies
    // beyond the glass is transparent.
    if (canvas.width < width || canvas.height < height) {
      canvas.width = Math.max(canvas.width, MIN_BUFFER.width, Math.ceil(width / STEP) * STEP);
      canvas.height = Math.max(canvas.height, MIN_BUFFER.height, Math.ceil(height / STEP) * STEP);
    }
    if (this.shownAt !== `${canvas.width}x${canvas.height}@${box.density}`) {
      this.shownAt = `${canvas.width}x${canvas.height}@${box.density}`;
      canvas.style.width = `${canvas.width / box.density}px`;
      canvas.style.height = `${canvas.height / box.density}px`;
    }
    const radius = Math.min(box.radius, box.width / 2, box.height / 2);
    const depth = Math.min(look.depth * Math.min(box.width, box.height), look.maxDepth);
    const turn = Math.min(Math.max(radius, depth), Math.min(box.width, box.height) / 2);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, canvas.height - height, width, height);
    gl.useProgram(this.main);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.blurred?.texture ?? null);
    const at = (name: string) => gl.getUniformLocation(this.main, name);
    gl.uniform1i(at("under"), 0);
    gl.uniform2f(at("size"), box.width, box.height);
    gl.uniform1f(at("radius"), radius);
    gl.uniform1f(at("depth"), depth * BAND);
    gl.uniform1f(at("round_"), turn);
    gl.uniform1f(at("reach"), look.strength * depth);
    gl.uniform1f(at("most"), BEZEL_PEAK);
    gl.uniform3f(at("spectrum"), 1 + 0.2 * look.dispersion, 1 + 0.1 * look.dispersion, 1);
    gl.uniform2f(at("origin"), box.x, box.y);
    gl.uniform2f(at("span"), this.picture.width, this.picture.height);
    gl.uniform1f(at("density"), box.density);
    gl.uniform4f(at("tint"), ...look.tint);
    gl.uniform1f(at("saturation"), look.saturate);
    gl.uniform1f(at("gain"), look.gain);
    gl.uniform1f(at("shine"), look.shine);
    gl.uniform4f(at("edgeColour"), ...look.edge);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }

  destroy() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
