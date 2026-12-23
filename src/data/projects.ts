import type { ImageKey } from "@/lib/images";

/**
 * status:
 *  - "completed": verified work by Ganpati Sandstone / Ganpati Granite. Add `client`
 *    and `year` only from real records and photographs.
 *  - "concept": design reference created for this website.
 *  - "heritage": existing historic architecture, shown for study, not our work.
 */
export type Project = {
  slug: string;
  ref: string;
  title: string;
  category: string;
  status: "completed" | "concept" | "heritage";
  place: string;
  materials: string;
  materialLinks: string[];
  summary: string;
  description: string[];
  features: string[];
  craft: string;
  craftIds: string[];
  images: ImageKey[];
};

export const statusLabel = {
  completed: "Completed project",
  concept: "Design reference",
  heritage: "Heritage reference",
} as const;

export const projectCategories = ["Residential", "Commercial", "Traditional houses", "Entrance gates", "Elevation details", "Mandir", "Custom elements"];

export const projects: Project[] = [
  {
    slug: "contemporary-jodhpur-sandstone-residence", ref: "GS-PR-01", title: "A Quiet House with One Jharokha", category: "Residential", status: "concept",
    place: "Concept for a Rajasthan site", materials: "Jodhpur sandstone; textured sandstone paving", materialLinks: ["jodhpur-sandstone", "bijoliya-stone"],
    summary: "Broad plain walls, one carved balcony and a cusped verandah. Tradition used once, and used well.",
    description: [
      "This reference answers a question we hear often: how do you use Rajasthani stonework in a modern house without it looking like a hotel? Here the walls stay flat and calm. All the carving goes into a single jharokha and the colonnade below it.",
      "The upper floor steps forward to shade the ground floor. Jali screens cover the west-facing openings, so the house stays private and the light inside softens.",
    ],
    features: ["Large coursed panels in mixed pink and buff", "Carved jharokha on five brackets", "Eight-arch verandah with slender pillars", "Full-height jali screens for shade", "Forecourt paved in the same family of colours"],
    craft: "The jharokha would be made as separate brackets, floor slab, pillars, arches and canopy, dry-fitted on the ground, then lifted in order. The jali panels suit CNC cutting with hand-cleaned edges.",
    craftIds: ["residential-front-elevations", "architectural-stone-pillars"],
    images: ["jodhpur-sandstone-residence", "jodhpur-sandstone-residence-jharokha", "jodhpur-sandstone-residence-colonnade", "jodhpur-sandstone-coursed-wall"],
  },
  {
    slug: "sandstone-commercial-elevation", ref: "GS-PR-02", title: "Stone Fins on a Corner Site", category: "Commercial", status: "concept",
    place: "Concept for a hotel or office", materials: "Jodhpur sandstone with a Rajasthan Black granite plinth", materialLinks: ["jodhpur-sandstone", "rajasthan-black-granite"],
    summary: "Four floors of stone fins and jali over an arched arcade, on a black granite base.",
    description: [
      "Commercial fronts have to look good from across the road and stand up to being touched, leaned on and splashed. This design splits the job: carved warmth above, tough granite at street level.",
      "The upper floors use one repeating module of fin, jali and window. Repetition keeps cutting efficient and gives the building its rhythm.",
    ],
    features: ["Vertical fins that shade the glass", "Jali panels in alternating bays", "Round-arched arcade at ground level", "Polished black granite plinth", "Continuous string courses between floors"],
    craft: "A façade like this depends on a fixed panel module, planned stone lots and an engineered support system. Panels are numbered by floor and bay so they arrive in fixing order.",
    craftIds: ["commercial-elevations", "cnc-stone-designs"],
    images: ["commercial-sandstone-elevation", "commercial-sandstone-arcade-detail", "commercial-sandstone-fins-detail", "rajasthan-black-granite-texture"],
  },
  {
    slug: "carved-sandstone-entrance-gate", ref: "GS-PR-03", title: "Garden Gate with Twin Chhatris", category: "Entrance gates", status: "concept",
    place: "Concept for a private home", materials: "Jodhpur sandstone; coursed sandstone boundary wall", materialLinks: ["jodhpur-sandstone"],
    summary: "A cusped arch between two carved pillars, crowned with a pair of small domed pavilions.",
    description: [
      "The gateway is generous without being grand. Two square pillars carry a carved beam, and the arch beneath keeps the opening intimate.",
      "The boundary wall stays plain and slightly rough, which makes the carved gate read clearly from the street.",
    ],
    features: ["Multi-cusped arch", "Carved beam with floral panels", "Two four-pillared chhatris", "Moulded pillar bases", "Lamp niche in the boundary wall"],
    craft: "The pillars are designed as stone around a structural core, which takes the weight of the iron leaves. The chhatris are made in parts: base, pillars, eave slab, dome and finial.",
    craftIds: ["stone-entrance-gates", "architectural-stone-pillars"],
    images: ["carved-sandstone-entrance-gate", "sandstone-gate-chhatri-detail", "sandstone-gate-pillar-detail"],
  },
  {
    slug: "carved-stone-chaukhat", ref: "GS-PR-04", title: "The Family Doorway", category: "Custom elements", status: "concept",
    place: "Concept for a main entrance", materials: "Jodhpur sandstone with a timber door", materialLinks: ["jodhpur-sandstone"],
    summary: "A full पत्थर की चौखट with vine-carved jambs, a deep cornice and a raised threshold.",
    description: [
      "Everything here is in proportion to the door. The inner border is fine because you see it up close as you enter. The cornice is bold because you see it from the street.",
      "The threshold rises just enough to stop dust and water, and is worn by design: its front edge is softened from the start.",
    ],
    features: ["Vine border on jambs and lintel", "Deep cornice on carved brackets", "Continuous door rebate", "Raised threshold with a separate step"],
    craft: "The border pattern is planned from the corners inward, so no flower is cut in half. Our process page follows a frame like this from block to doorway.",
    craftIds: ["stone-chaukhat", "decorative-stone-carving"],
    images: ["stone-chaukhat-carved-jodhpur-sandstone", "stone-chaukhat-lintel-detail", "stone-chaukhat-jamb-carving", "sandstone-door-frame-in-workshop"],
  },
  {
    slug: "sandstone-window-frame-and-chhajja", ref: "GS-PR-05", title: "A Window That Shades Itself", category: "Elevation details", status: "concept",
    place: "Concept for a modern home", materials: "Jodhpur sandstone around a slim metal window", materialLinks: ["jodhpur-sandstone"],
    summary: "A carved surround, bracketed sill and projecting chhajja around ordinary modern glazing.",
    description: [
      "This is the simplest way to bring stone craft to a plain house. The window itself is standard. The stone frame gives it depth, shade and a proper finish.",
      "Repeat it on every opening for a formal front, or use it once above the entrance.",
    ],
    features: ["Chhajja carried on small brackets", "Floral border with rosette corners", "Moulded sill with drip edge", "Stone wall panels that align with the frame"],
    craft: "The chhajja is a separate slab anchored back to the structure. Its hidden drip groove sends rain clear of the carving below.",
    craftIds: ["stone-window-frames", "residential-front-elevations"],
    images: ["sandstone-window-frame-with-chhajja", "sandstone-window-chhajja-detail", "sandstone-window-sill-and-border"],
  },
  {
    slug: "mehrangarh-fort-stonework", ref: "GS-PR-06", title: "Mehrangarh: Walls That Breathe", category: "Elevation details", status: "heritage",
    place: "Jodhpur, Rajasthan", materials: "Reddish-brown Jodhpur sandstone", materialLinks: ["jodhpur-sandstone"],
    summary: "The palace fronts of Mehrangarh are the best lesson in jali and jharokha we know.",
    description: [
      "The fort's lower walls are sheer and almost blank. Above them, the palaces dissolve into balconies and lattice. Air passes through, glare does not, and the people inside could look out unseen.",
      "We return to these façades whenever a client asks for a traditional elevation, because they show how repetition, not variety, makes ornament feel calm.",
    ],
    features: ["Projecting bays stacked floor over floor", "Finely pierced jali screens", "Curved bangla-style canopies", "Plain masonry set against dense carving"],
    craft: "Each bay is an assembly of brackets, sill, lattice, columns and canopy. The same logic is used to make a jharokha today.",
    craftIds: ["custom-architectural-stonework", "decorative-stone-carving"],
    images: ["mehrangarh-fort-palace-front", "mehrangarh-hanging-balconies", "mehrangarh-carved-window-bay", "mehrangarh-latticed-wall", "mehrangarh-fort-ramparts"],
  },
  {
    slug: "umaid-bhawan-palace-stone", ref: "GS-PR-07", title: "Umaid Bhawan: Chittar Stone at Full Scale", category: "Commercial", status: "heritage",
    place: "Jodhpur, Rajasthan", materials: "Chittar, the creamy-pink variety of Jodhpur sandstone", materialLinks: ["jodhpur-sandstone"],
    summary: "Built between 1929 and 1943, the palace shows what one stone can do across an entire building.",
    description: [
      "Umaid Bhawan was built in local Chittar stone from nearby hills. Its style is Art Deco with Indian detail, and most of its surfaces are surprisingly plain.",
      "That restraint makes it a useful reference for hotels and institutions. Mass, joints and shadow carry the design; ornament appears only where it counts.",
    ],
    features: ["One stone colour family throughout", "Large plain walls with crisp joints", "Ribbed central dome", "Ornament held back for towers and cornices"],
    craft: "Consistent colour selection and accurate block sizes matter more here than carving. The same is true of any large modern façade.",
    craftIds: ["commercial-elevations"],
    images: ["umaid-bhawan-palace-dome", "umaid-bhawan-palace-gardens"],
  },
  {
    slug: "jaisalmer-haveli-facades", ref: "GS-PR-08", title: "The Havelis of Jaisalmer", category: "Traditional houses", status: "heritage",
    place: "Jaisalmer, Rajasthan", materials: "Jaisalmer's golden stone. A similar look can be planned in buff Jodhpur sandstone", materialLinks: ["jodhpur-sandstone"],
    summary: "Merchant houses where the street front is a single, continuous piece of carving.",
    description: [
      "These houses were built by trading families who wanted the street to know it. Balconies lean out over narrow lanes, shading them, and hardly a surface is left plain.",
      "Few homes today need this much carving. But one balcony, one arch or one doorway from this language can lift a whole elevation.",
    ],
    features: ["Balconies on tiered lotus brackets", "Cusped arches in every opening", "Curved canopies above windows", "Moulded door frames with raised steps"],
    craft: "Look closely and you see repeated units with small hand-made differences. CNC for the repeats, with hand finishing, gives a comparable result.",
    craftIds: ["residential-front-elevations", "stone-door-frames"],
    images: ["jaisalmer-haveli-front", "jaisalmer-carved-balcony", "jaisalmer-courtyard-jharokha", "jaisalmer-carved-arch-door-frame", "jaisalmer-plain-stone-doorway"],
  },
  {
    slug: "sandstone-mandir-architecture", ref: "GS-PR-09", title: "Mandir: Plinth, Pillar, Shikhara", category: "Mandir", status: "heritage",
    place: "Rajasthan and Barsana, Uttar Pradesh", materials: "Carved temple stone, including the sandstones of Osian and Bhangarh", materialLinks: ["jodhpur-sandstone", "granite"],
    summary: "A small study of temples old and new, and what they teach about building a mandir in stone.",
    description: [
      "Every temple here follows the same journey: up the steps, through a pillared porch, to a carved doorway, with the shikhara rising directly above the sanctum.",
      "Osian, near Jodhpur, has temples dating from the eighth century. The Rangili Mahal temple in Barsana shows the same tradition continuing in our own time.",
    ],
    features: ["Raised, moulded plinth", "Pillared mandapa with bracket capitals", "Layered shikhara profile", "Carved doorway to the sanctum"],
    craft: "Temple parts are carved to a master drawing and assembled in courses. For a home mandir, the same parts are simplified and scaled to the room.",
    craftIds: ["mandir-stonework", "architectural-stone-pillars"],
    images: ["rangili-mahal-temple-barsana", "gopinath-temple-bhangarh", "osian-temple-shikhara", "red-sandstone-shikhara-temple", "jodhpur-sandstone-temple-interior"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
