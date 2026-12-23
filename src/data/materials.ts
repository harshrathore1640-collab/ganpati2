import type { ImageKey } from "@/lib/images";

export type Material = {
  slug: string;
  ref: string;
  name: string;
  fullName: string;
  hindi: string;
  line: string;
  seoTitle: string;
  seoDescription: string;
  answer: string;
  intro: string[];
  geology: { title: string; body: string[] };
  look: { title: string; text: string }[];
  properties: [string, string][];
  residential: string[];
  commercial: string[];
  stonework: { label: string; id: string; why: string }[];
  finishes: { name: string; text: string }[];
  care: string[];
  choose: string[];
  caution: string;
  faqs: { q: string; a: string }[];
  hero: ImageKey;
  texture: ImageKey;
  textures: ImageKey[];
  applications: { image: ImageKey; text: string }[];
  related: string[];
  finishSet?: "rajasthan-black" | "p-white" | "grey";
};

export const materials: Material[] = [
  {
    slug: "bijoliya-stone",
    ref: "GS-M01",
    name: "Bijoliya Stone",
    fullName: "Bijoliya Stone (Bhilwara Stone)",
    hindi: "बिजोलिया पत्थर",
    line: "Hard, sandy-grained slabs in grey-buff, brown and soft pink, split along their natural beds.",
    seoTitle: "Bijoliya Stone Supplier | Bhilwara Sandstone Slabs",
    seoDescription:
      "Bijoliya stone, also called Bhilwara stone, explained: colours, grain, properties, finishes and uses. Retail and wholesale supply from Parbatsar, Rajasthan.",
    answer:
      "Bijoliya stone is a natural sandstone quarried around Bijoliya in the Bhilwara district of Rajasthan. It splits into flat slabs, has a fine sandy grain, and comes in grey-buff, brown, pink and greenish-grey shades. It is used for flooring, paving, roofing slabs, cladding, steps, lintels and plain stone frames.",
    intro: [
      "Ask for Bhilwara stone in most Rajasthan stone markets and you will be shown Bijoliya. The two names describe the same family of sandstone: Bijoliya is the quarry town, Bhilwara the district it belongs to. In Hindi it is simply बिजोलिया पत्थर.",
      "It is a working stone. Slabs lift from the bed with a flat, slightly rippled face that grips underfoot, so a good deal of it goes into floors, courtyards, steps and roofs with very little further processing. Dressed and moulded, the same slab becomes a window sill, a lintel or a plain door frame.",
    ],
    geology: {
      title: "A plateau of ancient sand",
      body: [
        "The Bijoliya region sits on a sandstone plateau belonging to the Vindhyan Supergroup, one of India's great sedimentary basins. The sand was laid down in shallow water more than half a billion years ago, then buried and cemented into rock. Ripple marks from that water still show on some slab faces.",
        "The Indian Bureau of Mines lists Bijoliya among the main quarrying centres for the splittable sandstones of south-eastern Rajasthan, alongside the neighbouring Bundi belt. That even, layered bedding is what lets quarry workers lift large slabs with wedges.",
        "Its durability is on public display. The temples at Menal and Bijoliya were built from local sandstone, and rock inscriptions dated to 1170 CE can still be read at Bijoliya today.",
      ],
    },
    look: [
      { title: "Surface", text: "Granular to the touch, with a natural cleft face that is gently uneven rather than smooth." },
      { title: "Colour", text: "Grey-buff and brown lead. Soft pink, chocolate and greenish-grey occur in the same quarry belt, sometimes in the same stack." },
      { title: "Pattern", text: "Mostly quiet. Some slabs carry bedding lines, ripple marks or fern-like mineral growths called dendrites." },
      { title: "Weathering", text: "Outdoors the tone mellows and evens out. Iron-rich slabs can warm in colour over the years." },
    ],
    properties: [
      ["Rock type", "Sedimentary sandstone, quartz-rich"],
      ["Grain", "Fine to medium, evenly sandy"],
      ["Typical density", "About 2.3–2.6 g/cm³"],
      ["Water absorption", "Low to moderate for sandstone; varies by bed"],
      ["Splitting", "Splits cleanly along natural beds"],
      ["Slip resistance", "Good on natural and textured faces"],
      ["Carving detail", "Suited to bold mouldings more than very fine relief"],
    ],
    residential: ["Courtyard, terrace and parking floors", "Garden paths and pool surrounds", "Stair treads and risers", "Roof and shelf slabs", "Window sills, lintels and plain door frames", "Compound wall coping and cladding"],
    commercial: ["Resort and hotel walkways", "Temple and school courtyards", "Public plazas and footpaths", "Boundary and retaining wall facing", "Large-area paving in calibrated sizes", "Steps, kerbs and drainage covers"],
    stonework: [
      { label: "Stone door frames", id: "stone-door-frames", why: "Strong and economical for plain or lightly moulded frames" },
      { label: "Stone window frames", id: "stone-window-frames", why: "Holds clean straight edges on sills and chhajjas" },
      { label: "Residential elevations", id: "residential-front-elevations", why: "Rock-face and sawn cladding in earthy tones" },
      { label: "Custom stonework", id: "custom-architectural-stonework", why: "Steps, copings, benches and cut-to-size slabs" },
    ],
    finishes: [
      { name: "Natural cleft", text: "The face as it splits from the bed. Good grip, rustic look." },
      { name: "Sawn", text: "Flat, fine saw texture. A base for frames and cladding." },
      { name: "Honed", text: "Smooth and matt. Best kept indoors or under cover." },
      { name: "Sandblasted", text: "Even, lightly roughened face for outdoor paving." },
      { name: "Bush-hammered", text: "Pitted texture with strong grip for steps and ramps." },
      { name: "Hand-dressed edge", text: "Chiselled edges for a traditional profile." },
    ],
    care: [
      "Sweep regularly and wash with water and a neutral cleaner. Avoid acid and strong bleach.",
      "Lay on a well-drained bed with joints filled, so water does not sit beneath the slab.",
      "In kitchens, parking areas and around planters, a breathable penetrating sealer helps limit oil and leaf stains. Test it on a spare piece first.",
      "White powder after laying is usually salt from the mortar. Dry brush it off before you wash or seal.",
    ],
    choose: [
      "Look at several slabs together, dry and wet. One sample will not show the full colour range.",
      "Ask whether you need natural or calibrated thickness. Calibrated slabs lay faster and use less mortar.",
      "Tap the slab. A clear ring suggests a sound piece; a dull note can point to a hidden split.",
      "For frames and lintels, choose thicker beds without open bedding lines.",
    ],
    caution: "Not our first suggestion for very fine figurative carving. Jodhpur sandstone takes that detail better.",
    faqs: [
      { q: "Is Bijoliya stone the same as Bhilwara stone?", a: "In everyday trade, yes. Bijoliya is a quarry town in Bhilwara district, so the same sandstone is sold under both names. If a supplier uses only the name Bhilwara, ask which quarry area and colour you are being quoted for." },
      { q: "Is Bijoliya stone good for outdoor flooring?", a: "Yes. Its natural cleft surface has good grip and the stone handles sun and rain well when it is laid with proper drainage. For driveways, use a thicker slab on a solid concrete base." },
      { q: "Can Bijoliya stone be used for a chaukhat?", a: "It can, especially for plain or simply moulded frames. For deep floral carving, Jodhpur sandstone is usually the better choice." },
      { q: "Why do Bijoliya slabs vary in colour?", a: "The colour comes from iron and other minerals in each bed of sand. Beds change within a quarry, so variation is natural. Laying from several stacks at once blends the tones evenly." },
    ],
    hero: "bijoliya-sandstone-slabs",
    texture: "bijoliya-sandstone-slab-edges",
    textures: ["bijoliya-sandstone-slab-edges", "bijoliya-sandstone-stacked-layers", "cream-sandstone-cleft-texture"],
    applications: [
      { image: "menal-mahanaleshwar-temple", text: "The Mahanal temples at Menal stand within the Bijoliya sandstone region and show how local stone weathers over centuries." },
      { image: "temple-doorway-with-carved-pillars", text: "Pillars, lintel and threshold worked from sandstone: the basic parts of a frame have barely changed." },
    ],
    related: ["jodhpur-sandstone", "granite"],
  },
  {
    slug: "granite",
    ref: "GS-M02",
    name: "Granite",
    fullName: "Granite",
    hindi: "ग्रेनाइट",
    line: "Dense, crystalline and slow to wear. The practical choice for floors, counters, steps and frames.",
    seoTitle: "Granite Supplier in Parbatsar, Rajasthan | Ganpati Granite",
    seoDescription:
      "Natural granite for flooring, countertops, stairs, door frames and façades. Compare varieties, finishes and care, including Rajasthan Black and P White.",
    answer:
      "Granite is a hard, dense natural stone formed from slowly cooled magma. It is made mostly of quartz and feldspar, absorbs very little water, and resists scratches and everyday acids far better than marble. In buildings it is used for floors, kitchen platforms, stairs, door frames and exterior cladding.",
    intro: [
      "Granite does the hard jobs in a house: the kitchen platform, the staircase, the threshold everyone steps on. It is one of the toughest stones in common building use, and it takes a mirror polish that keeps its look with ordinary cleaning.",
      "Ganpati Granite, our associated firm in the same RIICO industrial area, looks after this side of the work. The two varieties we are asked for most are Rajasthan Black and P White. Other colours can be discussed against your drawing and quantity.",
    ],
    geology: {
      title: "Crystals that cooled slowly",
      body: [
        "Granite begins as molten rock that never reaches the surface. Cooling slowly at depth gives its minerals time to grow into the visible, interlocking crystals that make the stone both strong and decorative.",
        "Rajasthan is one of India's major granite states, with quarrying spread across districts such as Jalore, Pali, Ajmer, Barmer, Udaipur and Tonk. Much of it is processed in nearby industrial towns before it travels to sites across the country.",
        "The stone trade uses the word granite generously. Many dark stones sold as black granite are, to a geologist, gabbro or dolerite. They are cut, polished and used in the same way, and the trade name is well understood.",
      ],
    },
    look: [
      { title: "Surface", text: "Tight and crystalline. Polished faces reflect light; flamed faces sparkle with exposed crystals." },
      { title: "Colour", text: "White, grey, black, pink, red, brown and gold, set by the balance of feldspar, quartz and dark minerals." },
      { title: "Pattern", text: "Usually an even speckle. Some varieties show flowing movement or larger crystals." },
      { title: "Consistency", text: "More uniform than sandstone, though every quarry lot still has its own tone." },
    ],
    properties: [
      ["Rock type", "Igneous; crystalline"],
      ["Main minerals", "Quartz, feldspar, mica and dark minerals"],
      ["Hardness", "About 6–7 on the Mohs scale"],
      ["Typical density", "About 2.6–2.8 g/cm³"],
      ["Water absorption", "Very low, typically under 0.5%"],
      ["Heat", "Handles normal kitchen heat well; still use a trivet"],
      ["Household acids", "Good resistance to lemon, vinegar and similar"],
    ],
    residential: ["Kitchen platforms and islands", "Staircase treads and risers", "Living room and passage floors", "Bathroom vanities and shelves", "Granite door frames (ग्रेनाइट चौखट)", "Thresholds and window sills"],
    commercial: ["Lobby and corridor floors", "Shopfronts and counters", "Exterior cladding and plinths", "Lift surrounds", "Hospital and school staircases", "Outdoor steps in textured finishes"],
    stonework: [
      { label: "Stone door frames", id: "stone-door-frames", why: "Clean, straight frames that shrug off water and knocks" },
      { label: "Commercial elevations", id: "commercial-elevations", why: "Low-absorption panels for busy public buildings" },
      { label: "CNC designs", id: "cnc-stone-designs", why: "Etched lines, lettering and geometric patterns" },
      { label: "Custom stonework", id: "custom-architectural-stonework", why: "Counters, treads, plinths and name plates" },
    ],
    finishes: [
      { name: "Polished", text: "Mirror gloss, deepest colour. For counters, walls and dry floors." },
      { name: "Honed", text: "Smooth and matt, with a softer tone." },
      { name: "Leathered", text: "Gently rippled with a low sheen. Hides fingerprints well." },
      { name: "Flamed", text: "Heat-textured and slip resistant. For outdoor steps and paving." },
      { name: "Bush-hammered", text: "Pitted, pale and grippy. For ramps, plinths and contrast bands." },
    ],
    care: [
      "Wipe daily with a soft cloth and neutral cleaner. Skip acid toilet cleaner and abrasive powder.",
      "Clean oil, turmeric and wine promptly, particularly on lighter granite.",
      "Drop water on the surface. If it darkens within minutes, a penetrating sealer is worth applying.",
      "Use felt under heavy items. Grit under a chair leg does more harm than the chair.",
    ],
    choose: [
      "Start with where it goes. Wet or outdoor areas need a textured finish, whatever the colour.",
      "See the actual slab. Shade and grain shift from lot to lot.",
      "Buy the full quantity, plus an allowance for cutting, from one lot where you can.",
      "Check thickness against use. Unsupported counters and treads need more than wall panels do.",
    ],
    caution: "Polished granite is slippery when wet. Choose flamed or bush-hammered faces for outdoor steps.",
    faqs: [
      { q: "Which granite is best for a kitchen platform?", a: "Any sound, dense granite in a polished or leathered finish works well. Dark granite hides stains better; pale granite makes a small kitchen feel brighter but may need sealing." },
      { q: "Is granite good for door frames?", a: "Yes. A granite chaukhat does not swell, rot or attract termites, and it copes with wet bathrooms and mopped floors. Keep the profile simple, since granite is hard to carve in deep relief." },
      { q: "What is the difference between Rajasthan Black and P White granite?", a: "Rajasthan Black is a dark charcoal stone with fine pale flecks. P White has a white to light grey base with dark speckles. They are often paired, for example P White treads with black risers or borders." },
      { q: "Does granite need sealing?", a: "Not always. Dense dark granite often needs none. Lighter varieties may benefit from a penetrating sealer in kitchens. The water-drop test will tell you." },
    ],
    hero: "granite-steps-in-sunlight",
    texture: "grey-granite-texture",
    textures: ["grey-granite-texture", "black-and-white-granite-texture", "coarse-granite-crystals-texture", "pale-granite-texture"],
    applications: [
      { image: "speckled-granite-kitchen-counter", text: "A light speckled granite counter with a cut-out for an undermounted sink." },
      { image: "textured-granite-steps", text: "Textured granite steps. The roughened face gives grip in the rain." },
      { image: "dark-grey-granite-kitchen-island", text: "A polished dark grey island brings out the depth of the crystals." },
    ],
    related: ["rajasthan-black-granite", "p-white-granite"],
    finishSet: "grey",
  },
  {
    slug: "rajasthan-black-granite",
    ref: "GS-M03",
    name: "Rajasthan Black Granite",
    fullName: "Rajasthan Black Granite",
    hindi: "राजस्थान ब्लैक ग्रेनाइट",
    line: "Deep charcoal with a fine scatter of pale mineral flecks. It polishes to a dark mirror.",
    seoTitle: "Rajasthan Black Granite | Colour, Finishes & Uses",
    seoDescription:
      "Rajasthan Black granite in detail: charcoal-black tone, pale mineral flecks, finishes, care and best uses for counters, stairs, frames and façades.",
    answer:
      "Rajasthan Black Granite, often shortened to R Black, is a dark charcoal to black stone from Rajasthan with a fine, even grain and small pale mineral flecks. It takes a deep polish and is used for kitchen counters, stair borders, door frames, plinths, shopfronts and cladding.",
    intro: [
      "At arm's length Rajasthan Black looks almost solid. Step closer and it opens up: a fine crystalline grain with small grey and white flecks that catch the light. That little bit of life is what separates it from a flat, manufactured black.",
      "It is as useful as an accent as it is a main material. A black plinth grounds a sandstone façade. A black border gives a pale floor an edge. A black door frame needs no ornament at all.",
    ],
    geology: {
      title: "Dark minerals, tightly packed",
      body: [
        "Black stones get their colour from iron- and magnesium-rich minerals. Where pale granite is dominated by quartz and light feldspar, a dark stone like this carries far more of those dense minerals.",
        "Rajasthan Black is a trade name for dark granites from the state's quarry belts, not a single deposit. Tone and fleck size therefore differ between lots, from near black to a softer charcoal.",
        "If a very uniform black matters to your design, say so early. Slabs can then be compared side by side in daylight before anything is cut.",
      ],
    },
    look: [
      { title: "Base", text: "Charcoal to near black. The polish decides how deep it reads." },
      { title: "Flecks", text: "Small grey and white minerals, scattered evenly." },
      { title: "Veins", text: "Normally none. Strong white veining usually points to a marble or another stone." },
      { title: "In daylight", text: "Slightly greyer outdoors than under indoor lighting. View samples in both." },
    ],
    properties: [
      ["Trade name", "Rajasthan Black, R Black"],
      ["Hardness", "About 6–7 on the Mohs scale"],
      ["Typical density", "About 2.65–2.9 g/cm³"],
      ["Water absorption", "Very low, typically under 0.5%"],
      ["Polish", "Takes a high gloss"],
      ["Best lines", "Crisp straight edges, grooves and etching"],
      ["In the sun", "Absorbs heat. Hot underfoot in summer"],
    ],
    residential: ["Kitchen platforms and backsplashes", "Stair risers, borders and skirting", "Main door frames and thresholds", "Bathroom vanities", "Temple room platforms", "House name plates"],
    commercial: ["Reception desks and lobby walls", "Shopfronts and showroom floors", "Building plinths and column bases", "Lift door surrounds", "Etched signage and memorial slabs", "Bands and contrast lines in paving"],
    stonework: [
      { label: "Stone door frames", id: "stone-door-frames", why: "A slim, dark frame suits contemporary houses" },
      { label: "Commercial elevations", id: "commercial-elevations", why: "Plinths and panels that hide splash marks" },
      { label: "CNC designs", id: "cnc-stone-designs", why: "Etched areas turn pale grey against the polish" },
      { label: "Entrance gates", id: "stone-entrance-gates", why: "Pillar caps, name plates and base courses" },
    ],
    finishes: [
      { name: "Polished", text: "Darkest and most reflective. Shows dust and water spots sooner." },
      { name: "Honed", text: "Soft charcoal, matt. Good on walls and calm interiors." },
      { name: "Leathered", text: "Dark with a low sheen and light texture. Forgiving on counters." },
      { name: "Flamed", text: "Turns clearly greyer and rougher. For outdoor steps." },
      { name: "Bush-hammered", text: "Pale grey and pitted. Useful as contrast beside polished stone." },
    ],
    care: [
      "Dry the surface after wiping. Most marks on black granite are dried hard-water spots, not stains.",
      "Use neutral cleaner and a microfibre cloth. Wax builds up and dulls the polish.",
      "Never use acid cleaners. They can discolour certain dark stones permanently.",
      "Keep doormats at entrances so grit does not scratch the gloss.",
    ],
    choose: [
      "Compare slabs in daylight, laid next to each other.",
      "Ask whether the slab is naturally dark or has been oiled or dyed. Wipe a hidden corner with a white cloth to check.",
      "For kitchens that see heavy use, consider leathered in place of polished.",
      "On outdoor floors, use it as a border. A full black terrace gets very hot.",
    ],
    caution: "Avoid large sun-facing floors. Dark stone holds heat through a Rajasthan summer.",
    faqs: [
      { q: "Is Rajasthan Black the same as Absolute Black granite?", a: "No. Absolute Black is a separate trade name for a more uniform black stone, generally from southern India. Rajasthan Black shows fine pale flecks and a slightly softer charcoal base." },
      { q: "Does black granite fade?", a: "Natural colour is stable. When black granite seems to fade, the usual causes are cleaning film, hard-water deposits, or a dye or oil wearing off a treated slab." },
      { q: "Is Rajasthan Black granite good for stairs?", a: "Yes, particularly for risers and borders. For treads, choose a textured finish or cut anti-slip grooves near the front edge." },
      { q: "Can designs be etched on black granite?", a: "Yes, and it shows up well. The etched area turns light grey while the polished surface stays dark, so lettering and line art read clearly without paint." },
    ],
    hero: "rajasthan-black-granite-texture",
    texture: "rajasthan-black-granite-texture",
    textures: ["rajasthan-black-granite-texture", "rajasthan-black-granite-close-up"],
    applications: [
      { image: "commercial-sandstone-arcade-detail", text: "A polished black granite plinth beneath sandstone. It hides splash marks and gives the façade a firm base." },
      { image: "dark-grey-granite-kitchen-island", text: "Dark granite on a kitchen island. Rajasthan Black reads deeper and more even than the mixed grey shown here." },
    ],
    related: ["p-white-granite", "granite", "jodhpur-sandstone"],
    finishSet: "rajasthan-black",
  },
  {
    slug: "p-white-granite",
    ref: "GS-M04",
    name: "P White Granite",
    fullName: "P White Granite",
    hindi: "पी व्हाइट ग्रेनाइट",
    line: "A white to light grey base with crisp black speckles. Bright, even and easy to live with.",
    seoTitle: "P White Granite | Texture, Uses & Selection Guide",
    seoDescription:
      "P White granite has a white and light grey base with dark mineral speckles. See textures, finishes, care advice and uses for floors, stairs and façades.",
    answer:
      "P White Granite is an Indian granite with a white to light grey base and evenly spread black and dark grey mineral speckles. It is one of the most widely used pale granites for flooring, staircases, kitchen platforms and exterior cladding because it is bright, consistent and economical.",
    intro: [
      "P White is the granite you have probably walked across without noticing: in apartment lobbies, clinics, schools and railway buildings. It reflects light, the speckle hides everyday dust, and it is generally available in the quantities large floors need.",
      "In a home it brightens narrow stairs and small kitchens. Paired with Rajasthan Black it gives a clean two-tone scheme that does not date quickly.",
    ],
    geology: {
      title: "What the speckle is made of",
      body: [
        "The pale areas are feldspar and quartz. The dark points are mostly biotite mica and similar minerals. Because they crystallised together, the pattern runs through the full thickness of the slab and does not wear off.",
        "Suppliers commonly describe P White as a Rajasthan granite, with the Pali and Jalore area often named. The name is also used for similar pale granite from other parts of India, so origin is worth confirming for each lot.",
        "Close relatives such as S White and Platinum White differ in speckle size and base tone. If you are matching an existing floor, bring a piece or a clear daylight photograph.",
      ],
    },
    look: [
      { title: "Base", text: "White to light silver-grey, slightly cool in tone." },
      { title: "Speckle", text: "Black and dark grey grains, generally a few millimetres across." },
      { title: "Evenness", text: "Good from slab to slab. Occasional darker patches are natural." },
      { title: "At a distance", text: "Reads as a soft light grey, not a pure white." },
    ],
    properties: [
      ["Trade name", "P White; sometimes sold as Platinum White"],
      ["Hardness", "About 6–7 on the Mohs scale"],
      ["Typical density", "About 2.6–2.75 g/cm³"],
      ["Water absorption", "Low, typically under 0.5%"],
      ["Light", "Reflects well; brightens interiors"],
      ["Heat outdoors", "Cooler underfoot than dark stone"],
      ["Watch for", "Rust spots if iron is left on the surface"],
    ],
    residential: ["Hall, bedroom and passage floors", "Staircase treads", "Kitchen platforms", "Balcony and terrace floors in flamed finish", "Bathroom walls and floors", "Light-toned granite door frames"],
    commercial: ["Hospital, school and office floors", "Apartment lobbies and corridors", "Exterior wall cladding", "Railway, bus and public buildings", "Large staircases", "Paving with contrasting black bands"],
    stonework: [
      { label: "Commercial elevations", id: "commercial-elevations", why: "Pale, even panels over large areas" },
      { label: "Stone door frames", id: "stone-door-frames", why: "Simple bright frames for bathrooms and interiors" },
      { label: "Stone window frames", id: "stone-window-frames", why: "Sills that stand up to rain and sun" },
      { label: "Custom stonework", id: "custom-architectural-stonework", why: "Treads, skirting, counters and cut-to-size floors" },
    ],
    finishes: [
      { name: "Polished", text: "Bright and reflective. The usual choice for interior floors and counters." },
      { name: "Honed", text: "Matt and softer grey. Reduces glare in sunny rooms." },
      { name: "Leathered", text: "Light texture with a low sheen." },
      { name: "Flamed", text: "Rough and slip resistant. For balconies, ramps and paving." },
      { name: "Bush-hammered", text: "Whiter and more textured. Good for tactile bands." },
    ],
    care: [
      "Mop with neutral cleaner. Hard acid cleaners weaken joints and may bring out yellow marks.",
      "Do not leave iron buckets, nails or grills on wet stone. The rust can stain.",
      "Seal kitchen platforms and light joints if water darkens the surface.",
      "Clean fresh cement haze within days of laying, before it hardens.",
    ],
    choose: [
      "Buy the whole floor from one lot. Small tone shifts show up on large pale areas.",
      "Ask for a dry layout of a few slabs to check the speckle and shade.",
      "Use white adhesive or a suitable bedding method. Dark or wet mortar can shadow through pale stone.",
      "Look at yellowish patches carefully. They may be natural iron, or moisture that has not yet dried out.",
    ],
    caution: "It is speckled grey-white, not pure white. Choose a different stone if you want an unbroken white surface.",
    faqs: [
      { q: "Is P White granite good for flooring?", a: "Yes. It is hard, bright and hides dust well, which is why so many homes and public buildings use it. Pick polished for dry interiors and flamed for areas that get wet." },
      { q: "Does P White granite turn yellow?", a: "It can develop yellow marks if iron in the stone reacts with trapped moisture or acid cleaners. Good bedding, drying time and neutral cleaning lower the risk." },
      { q: "What colour goes with P White granite?", a: "Rajasthan Black is the classic partner for borders, risers and skirting. Warm sandstone also works well when P White is kept to floors and steps." },
      { q: "What thickness is used for P White granite?", a: "Slabs of roughly 16 to 20 mm are common for floors and walls. Counters, unsupported treads and heavy-traffic areas often need more. Confirm against your span and support." },
    ],
    hero: "p-white-granite-texture",
    texture: "p-white-granite-texture",
    textures: ["p-white-granite-texture", "p-white-granite-close-up", "white-granite-dark-speckles-texture"],
    applications: [
      { image: "white-granite-bathroom-counter", text: "White and grey granite brightens a bathroom counter. P White has a finer, more regular speckle than this patterned variety." },
      { image: "speckled-granite-kitchen-counter", text: "Speckled pale granite in a working kitchen. The pattern disguises crumbs and water marks." },
    ],
    related: ["rajasthan-black-granite", "granite"],
    finishSet: "p-white",
  },
  {
    slug: "jodhpur-sandstone",
    ref: "GS-M05",
    name: "Jodhpur Sandstone",
    fullName: "Jodhpur Sandstone",
    hindi: "जोधपुरी पत्थर",
    line: "The warm pink and buff stone of Marwar's palaces, and still the carver's favourite.",
    seoTitle: "Jodhpur Sandstone Supplier | Chaukhats, Elevations & Carving",
    seoDescription:
      "Jodhpur sandstone for door frames, front elevations, pillars, gates and carving. Learn its colours, history, properties and finishes. Based in Parbatsar.",
    answer:
      "Jodhpur sandstone is a natural sandstone from the Jodhpur region of western Rajasthan, in creamy pink, buff, reddish-brown and maroon. It is over 95% quartz, durable in dry climates and well suited to carving, which is why it is used for door frames, jharokhas, pillars, gates, temples and front elevations.",
    intro: [
      "Stand in Jodhpur at sunset and you see what this stone does. The same wall moves from pale buff at noon to deep rose by evening. जोधपुरी पत्थर has given Marwar its forts, temples, cenotaphs and houses, and it still suits a new home better than almost anything imported.",
      "For us it is the heart of architectural work: chaukhats, window frames, pillars, gates, jalis and complete front elevations. It cuts cleanly, carves crisply and wears its joints well.",
    ],
    geology: {
      title: "Desert stone from an ancient shore",
      body: [
        "Jodhpur sandstone belongs to the Marwar Supergroup, laid down around the time complex life was first appearing on Earth. Rivers and shallow seas spread clean quartz sand over far older volcanic rock, a contact you can still see beneath Mehrangarh Fort.",
        "Geologists class it as a quartz arenite: more than 95% quartz grains, bound mainly by iron-rich cement. More iron means a deeper colour, from cream-pink through reddish-brown to maroon. The best-known pale variety is called Chittar, the stone of Umaid Bhawan Palace.",
        "Quarrying in the region goes back more than 1,500 years. A 2020 paper in the journal Geoheritage put Jodhpur sandstone forward for recognition as a Global Heritage Stone Resource, citing the temples of Mandore and Osian, Mehrangarh and Umaid Bhawan.",
      ],
    },
    look: [
      { title: "Colour", text: "Creamy pink, buff, rose, reddish-brown and maroon. Most blocks carry more than one tone." },
      { title: "Grain", text: "Fine to medium and even, so edges stay sharp under the chisel." },
      { title: "Marking", text: "Soft bedding lines, ripple marks and occasional iron bands." },
      { title: "Light", text: "Matt and warm. Carving reads through shadow, not shine." },
    ],
    properties: [
      ["Rock type", "Sedimentary quartz arenite"],
      ["Quartz content", "Over 95% in published studies"],
      ["Grain", "Fine to medium, compact"],
      ["Typical density", "About 2.2–2.5 g/cm³"],
      ["Water absorption", "Moderate; higher than granite"],
      ["Carving", "Excellent, from bold mouldings to fine jali"],
      ["Climate", "Performs best where walls can dry out"],
    ],
    residential: ["Complete front elevations", "Carved and plain chaukhats", "Window frames, chhajjas and sills", "Jharokhas and balcony railings", "Verandah pillars and arches", "Home mandirs"],
    commercial: ["Hotel and resort façades", "Heritage-style shopfronts", "Institutional buildings", "Entrance gates and boundary walls", "Jali sunscreens", "Temple construction and restoration parts"],
    stonework: [
      { label: "Stone chaukhat", id: "stone-chaukhat", why: "The traditional choice for a carved पत्थर की चौखट" },
      { label: "Residential elevations", id: "residential-front-elevations", why: "One stone for walls, frames and ornament" },
      { label: "Mandir stonework", id: "mandir-stonework", why: "Takes figures, pillars and shikhara mouldings" },
      { label: "Decorative carving", id: "decorative-stone-carving", why: "Fine grain holds a sharp edge" },
    ],
    finishes: [
      { name: "Hand-chiselled", text: "Visible tool marks and depth. The traditional face." },
      { name: "Sawn", text: "Flat and quiet, for cladding and modern frames." },
      { name: "Honed", text: "Smooth and matt, for touchable details and interiors." },
      { name: "Sandblasted", text: "Even and slightly open. Softens saw marks." },
      { name: "Bush-hammered", text: "Pitted texture for steps, plinths and paving." },
      { name: "Rock-face", text: "Split and rugged. For boundary walls and bases." },
    ],
    care: [
      "Brush off dust and wash with plain water at low pressure. High-pressure jets erode carved edges.",
      "Keep rising damp away with a damp-proof course or a granite plinth. Salts in damp walls damage sandstone.",
      "Make sure chhajjas and sills throw water clear of the wall. A drip groove underneath does most of the work.",
      "Use breathable treatments only. Paint and film-forming coatings trap moisture and peel.",
    ],
    choose: [
      "Pick a colour range, not a single colour, and approve it on a panel of several stones.",
      "For carving, choose even-grained blocks without strong bedding lines or pebbles.",
      "Lay stone on its natural bed where possible, so weather acts on the edges and not the layers.",
      "Settle the joint layout with the elevation drawing. Good joints matter as much as good carving.",
    ],
    caution: "In constantly damp spots, such as the lowest course of a wall, use granite as a base and start the sandstone above it.",
    faqs: [
      { q: "Is Jodhpur stone good for house elevation?", a: "Yes. It is warm in colour, workable and proven in the local climate. It suits plain contemporary walls as well as carved traditional fronts, as long as fixing and water run-off are properly detailed." },
      { q: "What is Chittar stone?", a: "Chittar is the local name for the pale creamy-pink upper beds of Jodhpur sandstone. It is regarded as the best building quality in the region, and Umaid Bhawan Palace is its most famous example." },
      { q: "Does Jodhpur sandstone get damaged by rain?", a: "Rain alone is rarely a problem. Trouble comes from water that stays: rising damp, blocked drains or flat ledges. Good slopes, drip grooves and a sound base protect it." },
      { q: "Is Jodhpur sandstone available only in pink?", a: "No. Buff, cream-pink, reddish-brown and maroon all occur. Pink and buff are the most popular for houses. Expect natural variation within any one lot." },
    ],
    hero: "umaid-bhawan-palace-dome",
    texture: "jodhpur-sandstone-coursed-wall",
    textures: ["jodhpur-sandstone-coursed-wall", "sandstone-window-sill-and-border", "stone-chaukhat-jamb-carving"],
    applications: [
      { image: "mehrangarh-fort-palace-front", text: "Mehrangarh's palace front in Jodhpur. Row upon row of projecting windows shade the wall behind." },
      { image: "jodhpur-sandstone-residence", text: "The same stone in a contemporary house: plain walls, one carved jharokha and a cusped verandah." },
      { image: "jodhpur-sandstone-temple-interior", text: "Pillars and balconies inside a sandstone temple in Jodhpur." },
    ],
    related: ["bijoliya-stone", "rajasthan-black-granite"],
  },
];

export const getMaterial = (slug: string) => materials.find((m) => m.slug === slug);

/** Sandstone vs granite comparison used on the collection page and in the FAQ. */
export const comparison = {
  head: ["", "Bijoliya", "Jodhpur sandstone", "Rajasthan Black", "P White"],
  rows: [
    ["Stone family", "Sandstone", "Sandstone", "Granite (trade)", "Granite"],
    ["Colour", "Grey-buff, brown, pink", "Pink, buff, red-brown", "Charcoal to black", "White-grey, black speckle"],
    ["Water absorption", "Low to moderate", "Moderate", "Very low", "Low"],
    ["Fine carving", "Fair", "Excellent", "Limited; etches well", "Limited"],
    ["Kitchen counters", "Not advised", "Not advised", "Excellent", "Very good"],
    ["Front elevation", "Good", "Excellent", "Accents and plinths", "Good"],
    ["Door frames", "Good, plain", "Excellent, carved", "Excellent, plain", "Good, plain"],
    ["Outdoor floors", "Very good", "Good, textured", "Borders only", "Good, flamed"],
  ],
};
