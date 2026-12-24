import { picture } from "./pictures";

/** Two strands over the box, in the photo's 900 x 600 pixels: how many lights, and where the ornaments hang
 *  ([place along the wire 0 to 1, picture, width, length of the hook]). */
const STRANDS: { path: string; lights: number; hung: [number, string, number, number][] }[] = [
  {
    path: "M361 200 Q485 298 613 213 Q748 309 859 203",
    lights: 14,
    hung: [
      [0.105, "ruby", 72, 31],
      [0.34, "star", 68, 26],
      [0.56, "gold", 57, 14],
      [0.79, "ruby", 82, 37],
    ],
  },
  {
    path: "M360 416 Q586 515 858 379",
    lights: 12,
    hung: [
      [0.14, "gold", 57, 11],
      [0.51, "ruby", 62, 12],
      [0.84, "star", 75, 20],
    ],
  },
];

/** Draws the wires and hangs every light and ornament from its own point on them; the ornaments sway, each its own way. */
export function hangGarlands(garland: HTMLElement) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 900 600");
  svg.setAttribute("fill", "none");
  garland.append(svg);
  // The lights twinkle in three groups. One animation per light, 24 of them, made the graphics card draw them all in
  // every frame and cost a scroll up to 58 of its 126 frames; at 3px each nobody can tell.
  const groups = [0, 1, 2].map(() => {
    const group = document.createElement("span");
    group.className = "lights";
    return group;
  });
  const ornaments: HTMLElement[] = [];
  let order = 0;
  for (const { path, lights, hung } of STRANDS) {
    const wire = document.createElementNS(ns, "path");
    wire.setAttribute("d", path);
    wire.setAttribute("stroke", "#1b1a14");
    wire.setAttribute("stroke-width", "6.2");
    const shine = document.createElementNS(ns, "path");
    shine.setAttribute("d", path);
    shine.setAttribute("stroke", "#b8975f");
    shine.setAttribute("stroke-width", "1.85");
    shine.setAttribute("transform", "translate(0 -1.9)");
    svg.append(wire, shine);
    const length = wire.getTotalLength();

    const hang = (at: number, ornament: string | null, width: number, drop: number) => {
      const { x, y } = wire.getPointAtLength(length * at);
      const node = document.createElement("i");
      node.className = ornament ? "bauble" : "lamp";
      const vars = {
        "--x": `${x / 9}%`,
        "--y": `${y / 6}%`,
        "--w": `${width / 9}%`,
        "--drop": `${drop / 9}cqw`,
        "--t": `${5.9 + Math.sin(order * 12.6) * 0.9 + drop / 36}s`,
        "--d": `-${order * 0.23 + at * 0.55}s`,
        "--tilt": `${ornament ? 0 : Math.cos(order * 3.2) * 18}deg`,
      };
      for (const [name, value] of Object.entries(vars)) node.style.setProperty(name, value);
      if (ornament) {
        const img = new Image();
        img.alt = "";
        img.draggable = false;
        img.src = picture(`bauble-${ornament}`);
        node.append(img);
        ornaments.push(node);
      } else {
        const bulb = node.cloneNode() as HTMLElement;
        bulb.className = "bulb";
        groups[order % 3]?.append(bulb);
        garland.append(node);
      }
      order++;
    };
    for (let i = 0; i < lights; i++) {
      const at = (i + 0.5) / lights;
      if (hung.every(([place]) => Math.abs(at - place) * length > 23)) hang(at, null, 15.8, 0);
    }
    hung.forEach((piece) => hang(...piece));
  }
  garland.append(...groups, ...ornaments);
}
