import type { ImageKey } from "@/lib/images";

export type CraftCategory = {
  id: string;
  name: string;
  hindi?: string;
  line: string;
  image: ImageKey;
  description: string[];
  materials: string;
  applications: string;
  possibilities: string;
  options: string;
  making: string;
};

export const craftCategories: CraftCategory[] = [
  {
    id: "stone-chaukhat",
    name: "Stone Chaukhat",
    hindi: "पत्थर की चौखट",
    line: "The full traditional frame: two jambs, a lintel and a threshold.",
    image: "stone-chaukhat-carved-jodhpur-sandstone",
    description: [
      "A chaukhat is the complete stone surround of a doorway. The word points to its four members: two uprights, the lintel above and the dehleez, or threshold, below. In Rajasthan the main chaukhat is often the first piece of stone a family chooses, and the one it decorates most.",
      "Because stone does not swell, warp or feed termites, a good chaukhat outlives several doors.",
    ],
    materials: "Jodhpur sandstone for carved work, Bijoliya for plain sturdy frames, granite where water is a concern.",
    applications: "Main entrances, courtyard doors, puja rooms, haveli restoration.",
    possibilities: "Lotus or Ganesh centre on the lintel, vine borders, cusped inner arch, stepped mouldings, or a completely plain profile.",
    options: "Opening size, jamb width and depth, rebate for the shutter, carving depth, threshold height.",
    making: "The rebate must suit the actual door thickness and hinges. Heavy lintels need proper bearing on both sides and lifting arrangements on site.",
  },
  {
    id: "stone-door-frames",
    name: "Stone Door Frames",
    hindi: "ग्रेनाइट चौखट",
    line: "Three- and four-sided frames for every door in the house.",
    image: "jaisalmer-plain-stone-doorway",
    description: [
      "Not every door needs ornament. Internal doors, bathrooms, shops and service entrances call for frames that are straight, square and quick to fix.",
      "Three-sided frames leave the floor level through the opening. Four-sided frames add a threshold, which is useful where water or dust needs stopping.",
    ],
    materials: "Granite for wet areas and slim sections. Sandstone where the frame should match the wall.",
    applications: "Bedrooms, bathrooms, kitchens, shops, schools and apartment buildings.",
    possibilities: "Square, chamfered, half-round or grooved edges. Polished black frames give a sharp modern line.",
    options: "Single or double rebate, hinge and lock cut-outs, matching architraves, repeat sizes for bulk orders.",
    making: "Consistent plaster thickness and finished floor level must be settled first. A frame cut to the wrong floor level cannot be corrected easily.",
  },
  {
    id: "stone-window-frames",
    name: "Stone Window Frames",
    hindi: "पत्थर की खिड़की",
    line: "Sills, surrounds and chhajjas that keep out sun and rain.",
    image: "sandstone-window-frame-with-chhajja",
    description: [
      "A stone window frame does more than decorate. The sill throws water clear of the wall, the surround protects the plaster edge, and the chhajja shades the glass in the hottest hours.",
      "Frames can be a simple border around a modern aluminium window or a full jharokha with brackets, columns and a carved canopy.",
    ],
    materials: "Jodhpur sandstone for carved surrounds, Bijoliya for plain sills, granite for exposed sills.",
    applications: "House fronts, stair windows, haveli-style balconies, shopfronts.",
    possibilities: "Moulded borders, bracketed sills, cusped heads, jali panels above the glass, projecting chhajjas.",
    options: "Clear opening, wall thickness, projection, grill and shutter recess, drip groove.",
    making: "Projecting pieces need anchoring into the structure, not only into mortar. Leave a small movement gap between stone and window system.",
  },
  {
    id: "residential-front-elevations",
    name: "Residential Front Elevations",
    line: "House fronts composed as one piece, from plinth to parapet.",
    image: "jodhpur-sandstone-residence",
    description: [
      "A front elevation works when its parts belong together: wall stone, frames, pillars, balcony railing and parapet, all drawn to one set of proportions.",
      "Contemporary homes often use broad, plain stone walls with one carved feature. Traditional fronts layer jharokhas, brackets and cornices. Both begin with a scaled drawing.",
    ],
    materials: "Jodhpur sandstone as the main stone, with a granite plinth. Bijoliya for textured bands and boundary walls.",
    applications: "Independent houses, villas, farmhouses and façade renovation.",
    possibilities: "Coursed ashlar, thin cladding panels, vertical grooves, jali screens, cusped verandahs, carved cornices.",
    options: "Stone size and joint pattern, colour range, carved features, lighting recesses, parapet and railing design.",
    making: "Decide the fixing method early. Tall or heavy cladding usually needs mechanical support designed by a structural engineer.",
  },
  {
    id: "commercial-elevations",
    name: "Commercial Elevations",
    line: "Façades planned for scale, repetition and hard daily use.",
    image: "commercial-sandstone-elevation",
    description: [
      "Hotels, offices, showrooms and institutions need stone that looks deliberate across hundreds of square metres. Repeated modules keep both the design and the cost under control.",
      "Stone fins and jali screens also cut glare and heat, which matters in Rajasthan more than almost any other design decision.",
    ],
    materials: "Jodhpur sandstone or P White for wall panels, Rajasthan Black for plinths, counters and entrances.",
    applications: "Hotels, offices, showrooms, schools, hospitals and wedding venues.",
    possibilities: "Vertical fins, perforated screens, arcaded ground floors, large-format panels, contrasting bands.",
    options: "Panel module, thickness, finish, corner detail, signage zone, phased delivery.",
    making: "Large areas should be cut from planned lots, dry-laid in sections and numbered. Fixing design belongs with the façade engineer.",
  },
  {
    id: "stone-entrance-gates",
    name: "Stone Entrance Gates",
    line: "Gate pillars, arches and chhatris that announce the house.",
    image: "carved-sandstone-entrance-gate",
    description: [
      "The gate sets expectations. It can be as simple as two well-proportioned pillars with moulded caps, or a full arched gateway with small chhatris above.",
      "The best gates borrow a detail from the building behind, such as a moulding or a jali pattern, so the two read as one design.",
    ],
    materials: "Jodhpur sandstone for pillars and arches, granite for the base course and name plate.",
    applications: "Homes, farmhouses, resorts, temples, colonies and institutions.",
    possibilities: "Cusped or plain arch, square or fluted pillars, chhatris, lamp niches, carved name panels.",
    options: "Vehicle width and height, pillar size, gate leaf weight, conduit for lights and intercom.",
    making: "Hinge loads belong on a concealed steel or concrete core. The stone is the finish, not the hinge support.",
  },
  {
    id: "architectural-stone-pillars",
    name: "Architectural Stone Pillars",
    line: "Base, shaft and capital, turned, square, fluted or carved.",
    image: "patan-carved-stone-pillars",
    description: [
      "Pillars give a verandah its rhythm. Traditional Rajasthani pillars taper from a carved base through a faceted or fluted shaft to a bracketed capital that carries the arch.",
      "Modern pillars often keep the proportions and drop the ornament.",
    ],
    materials: "Jodhpur sandstone for carved shafts, granite for plain or turned columns.",
    applications: "Verandahs, porches, temples, courtyards, pergolas and gazebos.",
    possibilities: "Round, square, octagonal or fluted shafts. Lotus bases, bracket capitals, matching cusped arches.",
    options: "Height, diameter, number of segments, solid or cladding around an RCC column.",
    making: "Load-bearing pillars need an engineer's check. Segmented shafts are aligned with dowels and numbered before dispatch.",
  },
  {
    id: "mandir-stonework",
    name: "Mandir Stonework",
    line: "Home shrines, temple pillars, doorways and shikhara parts.",
    image: "rangili-mahal-temple-barsana",
    description: [
      "Temple work has its own grammar. The plinth, pillared mandapa, sanctum doorway and shikhara follow proportion systems that a sthapati or temple architect will guide.",
      "For homes, the same vocabulary comes down to a small platform, two or four pillars, a cusped arch and a modest dome or shikhara.",
    ],
    materials: "Jodhpur sandstone for carved parts. Granite for platforms, steps and floors.",
    applications: "Home mandirs, village temples, community shrines, repair and extension of older temples.",
    possibilities: "Carved garbhagriha doorway, bell motifs, toran arches, jali sides, stepped shikhara.",
    options: "Overall size, facing direction, deity niche size, storage, lamp and bell provision.",
    making: "Pieces are made in assembly order and test-fitted. Weight on an upper floor slab must be checked before a home mandir is planned.",
  },
  {
    id: "cnc-stone-designs",
    name: "CNC Stone Designs",
    line: "Repeatable relief, jali and lettering cut from a digital file.",
    image: "cnc-carving-sandstone-relief",
    description: [
      "CNC carving moves a diamond tool along a programmed path. It is the right method when a pattern repeats, when both sides of a door must mirror each other, or when a jali needs identical openings.",
      "Hand finishing still matters. A craftsman cleans the corners, softens tool marks and adds undercuts a vertical spindle cannot reach.",
    ],
    materials: "Sandstone for relief and jali. Black granite for etched lettering and line art.",
    applications: "Jali screens, wall panels, door borders, name plates, logos and lintel panels.",
    possibilities: "Floral relief, geometric jali, calligraphy, family names, religious motifs, custom artwork.",
    options: "Panel size, relief depth, pattern scale, open or closed jali, framed or frameless edges.",
    making: "Clean vector or 3D artwork saves time. Thin jali bars need enough stone left between openings to survive handling.",
  },
  {
    id: "decorative-stone-carving",
    name: "Decorative Stone Carving",
    line: "Hand-worked borders, brackets, panels and motifs.",
    image: "artisan-carving-floral-stone-panel",
    description: [
      "Hand carving gives a surface that machines do not. Small changes in angle and depth catch light differently from leaf to leaf, and that is what makes old work feel alive.",
      "It suits focal points: a lintel centre, a bracket, a medallion, a panel at eye level.",
    ],
    materials: "Fine-grained Jodhpur sandstone. Bijoliya for bolder, simpler motifs.",
    applications: "Lintels, brackets, cornices, wall panels, fountains and garden pieces.",
    possibilities: "Lotus, vine, peacock, elephant, kalash and geometric borders, in low or high relief.",
    options: "Motif, depth, size, finish left tooled or smoothed, hand only or CNC plus hand.",
    making: "Depth decides time. A sample piece or full-size drawing is worth approving before the main work begins.",
  },
  {
    id: "custom-architectural-stonework",
    name: "Custom Architectural Stonework",
    line: "Everything else your drawing asks for, cut to size.",
    image: "jaisalmer-courtyard-jharokha",
    description: [
      "Many projects need pieces that sit in no catalogue: a curved step, a matching bracket for an old haveli, a fountain, a bench, a fireplace surround, a run of railing.",
      "Send a drawing, a photograph or a broken original. We will tell you what is practical in stone and what would be better changed.",
    ],
    materials: "Chosen piece by piece for strength, exposure and look.",
    applications: "Staircases, railings, fountains, benches, planters, copings, restoration replacements.",
    possibilities: "Curves, inlay lines, mixed stones, matched mouldings and one-off sculptural parts.",
    options: "Dimensions, stone, finish, joint positions, packing sequence.",
    making: "Curved and very long pieces depend on block size. Splitting them at sensible joints reduces cost and breakage.",
  },
];

export type Design = { ref: string; title: string; cat: string; image: ImageKey; stone: string };

const d = (ref: string, title: string, cat: string, image: ImageKey, stone: string): Design => ({ ref, title, cat, image, stone });

/** Gallery of design references. Every ref can be quoted in an enquiry. */
export const designs: Design[] = [
  d("GS-CH-01", "Vine-bordered chaukhat with studded door", "stone-chaukhat", "stone-chaukhat-carved-jodhpur-sandstone", "Jodhpur sandstone"),
  d("GS-CH-02", "Carved lintel with bracketed cornice", "stone-chaukhat", "stone-chaukhat-lintel-detail", "Jodhpur sandstone"),
  d("GS-CH-03", "Pale chaukhat with cusped inner arch", "stone-chaukhat", "jaisalmer-carved-arch-door-frame", "Jodhpur sandstone, pale selection"),
  d("GS-CH-04", "Temple doorway with twin pillars", "stone-chaukhat", "temple-doorway-with-carved-pillars", "Jodhpur sandstone"),
  d("GS-DF-01", "Plain moulded frame with step", "stone-door-frames", "jaisalmer-plain-stone-doorway", "Bijoliya or Jodhpur sandstone"),
  d("GS-DF-02", "Arched doorway under a balcony", "stone-door-frames", "jodhpur-carved-stone-doorway", "Jodhpur sandstone"),
  d("GS-DF-03", "Floral jamb border", "stone-door-frames", "stone-chaukhat-jamb-carving", "Jodhpur sandstone"),
  d("GS-DF-04", "Raised threshold with step", "stone-door-frames", "stone-chaukhat-threshold", "Bijoliya or Jodhpur sandstone"),
  d("GS-WF-01", "Window surround with chhajja and sill", "stone-window-frames", "sandstone-window-frame-with-chhajja", "Jodhpur sandstone"),
  d("GS-WF-02", "Projecting chhajja on brackets", "stone-window-frames", "sandstone-window-chhajja-detail", "Jodhpur sandstone"),
  d("GS-WF-03", "Small jali window in a coursed wall", "stone-window-frames", "jodhpur-stone-jali-window", "Jodhpur sandstone"),
  d("GS-WF-04", "Twin lattice windows with balcony", "stone-window-frames", "pink-stone-lattice-window", "Jodhpur sandstone"),
  d("GS-WF-05", "Bracketed sill with rosette corner", "stone-window-frames", "sandstone-window-sill-and-border", "Jodhpur sandstone"),
  d("GS-RE-01", "Contemporary house with one jharokha", "residential-front-elevations", "jodhpur-sandstone-residence", "Jodhpur sandstone"),
  d("GS-RE-02", "Jharokha and jali wall", "residential-front-elevations", "jodhpur-sandstone-residence-jharokha", "Jodhpur sandstone"),
  d("GS-RE-03", "Symmetrical haveli front", "residential-front-elevations", "jaisalmer-haveli-front", "Buff sandstone"),
  d("GS-RE-04", "Red haveli with stacked jharokhas", "residential-front-elevations", "red-sandstone-jharokha-facade", "Red-brown sandstone"),
  d("GS-CE-01", "Hotel or office front with stone fins", "commercial-elevations", "commercial-sandstone-elevation", "Jodhpur sandstone, Rajasthan Black"),
  d("GS-CE-02", "Arched ground-floor arcade", "commercial-elevations", "commercial-sandstone-arcade-detail", "Jodhpur sandstone, Rajasthan Black"),
  d("GS-CE-03", "Fin and jali façade module", "commercial-elevations", "commercial-sandstone-fins-detail", "Jodhpur sandstone"),
  d("GS-CE-04", "Palace-style hotel elevation", "commercial-elevations", "jaisalmer-palace-elevation", "Buff sandstone"),
  d("GS-GT-01", "Cusped gateway with chhatris", "stone-entrance-gates", "carved-sandstone-entrance-gate", "Jodhpur sandstone"),
  d("GS-GT-02", "Chhatri pair on a carved beam", "stone-entrance-gates", "sandstone-gate-chhatri-detail", "Jodhpur sandstone"),
  d("GS-GT-03", "Tall carved gateway with studded door", "stone-entrance-gates", "carved-sandstone-gate-jaisalmer", "Buff sandstone"),
  d("GS-GT-04", "Deep pointed gateway", "stone-entrance-gates", "nahargarh-fort-gateway", "Red-brown sandstone"),
  d("GS-PL-01", "Cusped verandah colonnade", "architectural-stone-pillars", "jodhpur-sandstone-residence-colonnade", "Jodhpur sandstone"),
  d("GS-PL-02", "Fully carved square pillar", "architectural-stone-pillars", "patan-carved-stone-pillars", "Jodhpur sandstone"),
  d("GS-PL-03", "Lathe-turned round columns", "architectural-stone-pillars", "belur-lathe-turned-columns", "Granite"),
  d("GS-PL-04", "Repeating bracket-capital pillars", "architectural-stone-pillars", "temple-pillar-colonnade", "Granite or sandstone"),
  d("GS-PL-05", "Domed pavilion on slender pillars", "architectural-stone-pillars", "jodhpur-fort-stone-pavilion", "Jodhpur sandstone"),
  d("GS-MD-01", "Mandir with pillared porch", "mandir-stonework", "rangili-mahal-temple-barsana", "Jodhpur sandstone"),
  d("GS-MD-02", "Twin-shikhara temple", "mandir-stonework", "red-sandstone-shikhara-temple", "Red-brown sandstone"),
  d("GS-MD-03", "Compact temple on a stepped plinth", "mandir-stonework", "gopinath-temple-bhangarh", "Jodhpur or Bijoliya sandstone"),
  d("GS-MD-04", "Carved shikhara study", "mandir-stonework", "osian-temple-shikhara", "Jodhpur sandstone"),
  d("GS-MD-05", "Two-storey pillared hall", "mandir-stonework", "jodhpur-sandstone-temple-interior", "Jodhpur sandstone"),
  d("GS-CN-01", "Circular floral medallion", "cnc-stone-designs", "cnc-carved-sandstone-relief-detail", "Jodhpur sandstone"),
  d("GS-CN-02", "Machine-cut relief panel", "cnc-stone-designs", "cnc-carving-sandstone-relief", "Jodhpur sandstone"),
  d("GS-CN-03", "Latticed wall with niches", "cnc-stone-designs", "mehrangarh-latticed-wall", "Jodhpur sandstone"),
  d("GS-CV-01", "Floral arch panel", "decorative-stone-carving", "artisan-carving-floral-stone-panel", "Jodhpur sandstone"),
  d("GS-CV-02", "Layered temple mouldings", "decorative-stone-carving", "jaisalmer-temple-carving", "Jodhpur sandstone"),
  d("GS-CV-03", "Carved balcony canopy", "decorative-stone-carving", "jaisalmer-carved-balcony", "Buff sandstone"),
  d("GS-CU-01", "Projecting courtyard jharokha", "custom-architectural-stonework", "jaisalmer-courtyard-jharokha", "Buff sandstone"),
  d("GS-CU-02", "Courtyard façade with hanging balconies", "custom-architectural-stonework", "jodhpur-carved-courtyard-facade", "Jodhpur sandstone"),
  d("GS-CU-03", "Gate pillar with boundary wall", "custom-architectural-stonework", "sandstone-gate-pillar-detail", "Jodhpur sandstone"),
  d("GS-CU-04", "Broad granite steps", "custom-architectural-stonework", "granite-steps-in-sunlight", "Granite, flamed"),
];

export const categoryName = (id: string) => craftCategories.find((c) => c.id === id)?.name ?? id;
