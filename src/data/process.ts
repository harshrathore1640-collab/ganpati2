import type { ImageKey } from "@/lib/images";

export const journey: { title: string; text: string; image: ImageKey }[] = [
  { title: "Raw material selection", text: "Blocks and slabs are judged for colour, grain, soundness and size before any cutting is planned.", image: "raw-quarried-stone-blocks" },
  { title: "Measurement and planning", text: "Site sizes become a cutting list, with allowances for joints, rebates and plaster.", image: "sandstone-door-frame-tools-detail" },
  { title: "Precision stone cutting", text: "A diamond blade, cooled with water, turns slabs into straight, square blanks.", image: "bridge-saw-cutting-stone-slab" },
  { title: "Stone shaping", text: "Edges, mouldings, rebates and curves are worked into each blank.", image: "artisan-shaping-stone-with-power-tool" },
  { title: "CNC design", text: "The pattern is drawn on screen, scaled to the stone and turned into a tool path.", image: "cnc-carving-sandstone-relief" },
  { title: "Stone carving", text: "Chisels open up the depth, sharpen the corners and give each motif its life.", image: "hammer-and-chisel-stone-carving" },
  { title: "Surface finishing", text: "Honing, sandblasting, bush-hammering or hand tooling sets the texture.", image: "hand-carving-fine-stone-detail" },
  { title: "Polishing", text: "Granite passes through finer and finer abrasives until it reflects.", image: "rajasthan-black-granite-close-up" },
  { title: "Quality inspection", text: "Sizes, diagonals, edges, shade and repeat patterns are checked against the drawing.", image: "sandstone-door-frame-in-workshop" },
  { title: "Final preparation", text: "Pieces are cleaned, numbered in fixing order and packed with their faces protected.", image: "stone-slabs-on-racks" },
];

export type ProcessChapter = {
  id: string;
  title: string;
  lead: string;
  image: ImageKey;
  second: ImageKey;
  items: { id: string; name: string; text: string; suits: string }[];
};

export const chapters: ProcessChapter[] = [
  {
    id: "cutting",
    title: "Cutting and machining",
    lead: "Everything that follows depends on a blank that is flat, square and the right size.",
    image: "stone-cutting-gantry-machine",
    second: "bridge-saw-cutting-stone-slab",
    items: [
      { id: "natural-stone-processing", name: "Natural stone processing", text: "The overall route from quarry block to usable slab. Granite blocks are sawn with multi-blade or wire machines. Splittable sandstones such as Bijoliya are lifted along their beds, then sawn or dressed to thickness.", suits: "All slabs, tiles and blanks" },
      { id: "precision-stone-cutting", name: "Precision stone cutting", text: "Bridge saws run a water-cooled diamond blade along a guided rail. Water keeps the blade cool, reduces dust and protects the edge from chipping.", suits: "Door jambs, treads, cladding panels, counters" },
      { id: "precision-stone-machining", name: "Precision stone machining", text: "Profiling wheels and milling heads cut rebates, grooves, bullnoses and drip channels to a repeatable shape, so ten frames share one profile.", suits: "Door rebates, sill drips, step nosings" },
    ],
  },
  {
    id: "digital",
    title: "Digital carving and CNC",
    lead: "Computer control brings accuracy and repetition. It does not replace the person who decides what looks right.",
    image: "cnc-carving-sandstone-relief",
    second: "cnc-carved-sandstone-relief-detail",
    items: [
      { id: "digital-stone-shaping", name: "Digital stone shaping", text: "Measurements or scans become a drawing or 3D model. Proportions are adjusted on screen, where a change costs minutes rather than stone.", suits: "Matching old mouldings, curved parts" },
      { id: "cnc-stone-fabrication", name: "CNC stone fabrication", text: "Computer Numerical Control moves the tool along programmed coordinates. A typical job runs in passes: rough removal, shaping, then a fine finishing pass.", suits: "Batches of identical components" },
      { id: "cnc-stone-engraving", name: "CNC stone engraving", text: "A narrow bit cuts shallow lines and letters to an even depth. Suitable for sandstone and granite, with bit and speed chosen for each.", suits: "Name plates, borders, inscriptions" },
      { id: "computerized-stone-etching", name: "Computerised stone etching", text: "A laser or impact tool marks only the polished surface. On black granite the marked area turns pale, so images and text appear without paint.", suits: "Portraits, logos, memorials on black granite" },
      { id: "automated-stone-carving", name: "Automated stone carving", text: "Multi-axis machines or long unattended runs carve deeper relief and part-round forms. The programme does the repetitive removal; undercuts and faces are left for hand work.", suits: "Repeated brackets, capitals, relief panels" },
      { id: "cnc-masonry-artistry", name: "CNC masonry artistry", text: "Several machined pieces are designed to join as one pattern, such as a jali wall or a long frieze. The joints are drawn into the motif so they disappear.", suits: "Jali screens, friezes, arches" },
    ],
  },
  {
    id: "hand",
    title: "Hand carving and sculpture",
    lead: "The tools are simple: hammer, chisels, rasps and a trained eye.",
    image: "stonemason-chiselling-red-stone",
    second: "artisan-carving-floral-stone-panel",
    items: [
      { id: "stone-sculpting", name: "Stone sculpting", text: "Working in the round means removing stone from every side while protecting what must remain. The carver blocks out large masses first and leaves fragile details until last.", suits: "Figures, finials, fountains" },
      { id: "decorative-architectural-carving", name: "Decorative architectural carving", text: "Borders, brackets and capitals are set out with templates, then cut in stages: outline, ground, modelling and final sharpening. The best carving is planned for the shadow it will cast.", suits: "Lintels, cornices, jharokhas, mandir doorways" },
    ],
  },
  {
    id: "finish",
    title: "Finishing and quality control",
    lead: "The finish decides how a stone looks, how it feels and how safe it is to walk on.",
    image: "stone-slabs-on-racks",
    second: "worker-sorting-stone-pieces",
    items: [
      { id: "surface-treatment-and-finishing", name: "Surface treatment and finishing", text: "Granite can be polished, honed, leathered, flamed or bush-hammered. Sandstone is usually left natural, sawn, honed, sandblasted or hand tooled, since it does not take a true mirror polish.", suits: "Every visible face" },
      { id: "quality-control-processes", name: "Quality control processes", text: "Checks cover length, width, thickness, diagonals, edge damage, open cracks, shade within a set and fit between matching parts. Assemblies are dry-fitted on the ground before packing where size allows.", suits: "Every order before dispatch" },
    ],
  },
];

/** Worked example: one block becomes a chaukhat for a 3½ × 7 ft clear opening. */
export const doorFrame: { title: string; text: string; image: ImageKey }[] = [
  { title: "Read the opening", text: "Say the finished opening is 3½ ft wide and 7 ft high. We note wall thickness, plaster, floor level, door thickness and which way the door swings.", image: "stone-chaukhat-threshold" },
  { title: "Choose the stone", text: "A Jodhpur sandstone block is checked for even grain and hidden cracks. The jambs need lengths over 7 ft with no weak bedding lines across them.", image: "jodhpur-sandstone-coursed-wall" },
  { title: "Cut the blanks", text: "The block is sawn into two jambs, one lintel and one threshold, each slightly oversize. The lintel is longer than the opening so it can bear on both sides.", image: "bridge-saw-cutting-stone-slab" },
  { title: "Machine the rebate", text: "A continuous step is cut along the inner edge of the jambs and lintel. This is where the door will close, so it must stay straight along its full length.", image: "sandstone-door-frame-tools-detail" },
  { title: "Set out the pattern", text: "The border is drawn so the motif turns the corners neatly and the lotus lands exactly at the lintel's centre.", image: "cnc-carved-sandstone-relief-detail" },
  { title: "Carve", text: "CNC removes the bulk of repeated relief where that suits the design. Chisels then sharpen the leaves, clean the corners and add undercuts.", image: "hammer-and-chisel-stone-carving" },
  { title: "Assemble on the ground", text: "All four parts are laid out dry. The width is measured at top, middle and bottom. If the two diagonals match, the frame is square.", image: "sandstone-door-frame-in-workshop" },
  { title: "Number, pack and fix", text: "Each piece is marked and its carved face padded. On site the threshold is levelled first, then the jambs, then the lintel.", image: "stone-chaukhat-carved-jodhpur-sandstone" },
];
