/* English content for the WHMIS Training Hub. Structure must match content-es.js exactly. */
window.CONTENT = window.CONTENT || {};
CONTENT.en = {
MODS: {
 basics:{t:"WHMIS and your rights",g:"Core training"},
 pictograms:{t:"Hazard pictograms",g:"Core training"},
 labels:{t:"Labels",g:"Core training"},
 sds:{t:"Safety data sheets",g:"Core training"},
 handling:{t:"Safe handling and emergencies",g:"Core training"},
 housekeeping:{t:"Housekeeping",g:"Your area"},
 maintenance:{t:"Maintenance",g:"Your area"},
 kitchen:{t:"Kitchen",g:"Your area"},
 laundry:{t:"Laundry",g:"Your area"},
 workplace:{t:"My workplace",g:"Tools"},
 record:{t:"Completion record",g:"Tools"},
 admin:{t:"Admin dashboard",g:"Tools"}
},
PIC: {
 flame:{name:"Flame",means:"Fire hazard.",classes:"Flammable gases, aerosols, liquids and solids; self-reactive and pyrophoric products; self-heating products; products that give off flammable gas in contact with water; organic peroxides.",ex:"Aerosol air fresheners and lubricants, alcohol hand sanitizer, propane, paint thinner, gasoline for mowers, cooking spray.",do:"Keep away from heat, sparks, pilot lights and hot equipment. Store in a flammable-rated cabinet when the SDS requires it."},
 oxid:{name:"Flame over circle",means:"Oxidizer. It can cause a fire or make one burn harder, even with no air.",classes:"Oxidizing gases, liquids and solids.",ex:"Pool shock (calcium hypochlorite), some bleaches and laundry boosters, concentrated hydrogen peroxide.",do:"Store away from fuels, oils, solvents and combustibles. Never mix with other chemicals. Keep dry and clean."},
 bomb:{name:"Exploding bomb",means:"Explosion or violent reaction hazard.",classes:"Explosives; self-reactive products; organic peroxides.",ex:"Uncommon in hotels and restaurants. Some resin hardeners and specialty adhesives carry it.",do:"Follow the SDS exactly. Avoid heat, shock and friction. Ask your supervisor before using an unfamiliar product."},
 corr:{name:"Corrosion",means:"Burns skin, damages eyes, or eats away metal.",classes:"Skin corrosion; serious eye damage; products corrosive to metals.",ex:"Oven cleaner, toilet bowl cleaner, drain opener, dish machine detergent, laundry sour and alkali, descaler, muriatic acid.",do:"Wear the gloves and splash goggles listed in SDS section 8. Know where the eyewash is before you open the container."},
 gas:{name:"Gas cylinder",means:"Gas under pressure. The cylinder can burst if heated, and some gases displace oxygen or cause cold burns.",classes:"Compressed, liquefied, refrigerated and dissolved gases.",ex:"Propane, beverage CO2, refrigerants, welding gases, compressed air.",do:"Keep cylinders upright, secured and capped. Move them on a cart. Never use in a space with poor ventilation."},
 skull:{name:"Skull and crossbones",means:"Can cause death or serious poisoning from a small amount, by swallowing, skin contact or breathing.",classes:"Acute toxicity, categories 1 to 3.",ex:"Some pesticides and rodenticides, methanol-based products, some algaecides.",do:"Use only if trained for that product. Wear the exact PPE on the SDS. Keep locked and away from food."},
 excl:{name:"Exclamation mark",means:"Less severe hazard that still needs care.",classes:"Skin or eye irritation; skin sensitizer; acute toxicity category 4; respiratory tract irritation or drowsiness.",ex:"All-purpose cleaners, glass cleaner, quaternary ammonium disinfectants, degreasers, fabric softener.",do:"Wear gloves, ventilate, and do not assume it is harmless. Repeat exposure can cause allergy-type reactions."},
 health:{name:"Health hazard",means:"Serious long-term or organ damage, even if you feel fine today.",classes:"Carcinogenicity; germ cell mutagenicity; reproductive toxicity; respiratory sensitization; specific target organ toxicity; aspiration hazard.",ex:"Gasoline, mineral spirits and some strippers, spray foam insulation, some solvent-based paints and adhesives.",do:"Limit exposure time. Use local exhaust or fresh air. Use a respirator only if you are trained and fit-tested."},
 bio:{name:"Biohazardous infectious materials",means:"Organisms or toxins that can cause disease in people or animals.",classes:"Biohazardous infectious materials.",ex:"Rare in hospitality products. Blood and body fluids on linen or in rooms are handled with routine practices, not product labels.",do:"Treat soiled materials as infectious. Use gloves, avoid splashes, and report exposures right away."}
},
QUIZ: {
basics:[
 {q:"Which of these is NOT one of the three main elements of WHMIS?",o:["Labels","Safety data sheets","Worker education and training","Annual chemical inventory audit"],a:3,e:"WHMIS rests on labels, safety data sheets and worker education and training."},
 {q:"Which of these is one of a worker's three basic rights under Ontario law?",o:["The right to choose which chemicals the employer buys","The right to know about workplace hazards","The right to extra pay for handling chemicals","The right to keep SDSs at home"],a:1,e:"The three rights are to know, to participate, and to refuse unsafe work."},
 {q:"Who must make sure you receive WHMIS education and training for the products at your workplace?",o:["The product supplier only","Health Canada","Your employer","You, on your own time"],a:2,e:"Employers must provide general WHMIS education and training that is specific to the products and tasks in the workplace. Supervisors help deliver it."},
 {q:"You find a jug with no label and you do not know what is in it. What do you do?",o:["Smell it to identify it","Stop, do not use it, and tell your supervisor","Pour it down the drain","Use it only on small jobs"],a:1,e:"Unknown contents are treated as hazardous. Do not use or dispose of it until it is identified."},
 {q:"Who is responsible for the hazard information on a supplier label and the SDS?",o:["The supplier (manufacturer, importer or distributor)","The housekeeping supervisor","The worker using it","The Joint Health and Safety Committee"],a:0,e:"Suppliers classify the product and provide the label and SDS. Employers keep them accessible and train workers."}
],
pictograms:[
 {q:"A product carries the flame over circle. What does it warn about?",o:["It is flammable","It is an oxidizer that can cause or worsen a fire","It is a compressed gas","It is toxic if swallowed"],a:1,e:"Flame over circle means oxidizer. Keep it away from fuels, oils and other combustibles."},
 {q:"Which pictogram on a toilet bowl cleaner warns that it can burn your skin and eyes?",o:["Exclamation mark","Gas cylinder","Corrosion","Flame"],a:2,e:"Corrosion covers skin burns, serious eye damage and corrosion of metals."},
 {q:"What does the signal word DANGER tell you compared with WARNING?",o:["Nothing, they are interchangeable","The hazard is more severe","The product is flammable","The product is for professional use only"],a:1,e:"DANGER is used for the more severe hazards, WARNING for the less severe ones."},
 {q:"A cleaner shows only the exclamation mark. What is the safest assumption?",o:["It is harmless","It can still irritate, sensitize or harm you, so use the PPE on the label","It only matters if swallowed","It needs no ventilation"],a:1,e:"The exclamation mark covers irritants, sensitizers and some harmful-if-swallowed products. Follow the label."},
 {q:"Beverage CO2 and propane cylinders carry which pictogram?",o:["Gas cylinder","Skull and crossbones","Health hazard","Biohazard"],a:0,e:"Gases under pressure use the gas cylinder. They can burst if heated, and some displace oxygen."}
],
labels:[
 {q:"Which items must appear on a supplier label?",o:["Signal word and hazard statements","Price and expiry date","The employer's address","Your training date"],a:0,e:"Supplier labels carry the product identifier, supplier identifier, pictograms, signal word, hazard statements, precautionary statements and any supplementary information."},
 {q:"When do you need a workplace label?",o:["Only for containers over 4 litres","When you fill a different container and will not use it right away","Never, if the container is small","Only for powders"],a:1,e:"Decanted or produced product that is not used immediately needs a workplace label. Use the label your employer provides."},
 {q:"What does a workplace label have to show?",o:["Product identifier, safe handling information, and that an SDS is available","Only the product name","The supplier's phone number and the price","A pictogram and nothing else"],a:0,e:"Workplace labels carry the product identifier, safe handling information, and a reference to the SDS."},
 {q:"The supplier label is peeling off a jug. What is the best action?",o:["Keep using it from memory","Tell your supervisor so the label can be replaced before you continue","Write a nickname on it","Use it faster"],a:1,e:"A product must never be used with a missing or unreadable label. The employer must replace it."},
 {q:"'Wear protective gloves and eye protection' is which type of statement?",o:["A hazard statement","A precautionary statement","A signal word","A supplier identifier"],a:1,e:"Hazard statements say what the danger is. Precautionary statements say what to do about it."}
],
sds:[
 {q:"How many sections does a WHMIS 2015 safety data sheet have?",o:["9","12","16","20"],a:2,e:"SDSs use a standard 16-section format."},
 {q:"Where do you find first-aid measures on an SDS?",o:["Section 2","Section 4","Section 9","Section 13"],a:1,e:"Section 4 covers first-aid measures. Section 2 is hazard identification."},
 {q:"Where do you find the PPE and exposure controls?",o:["Section 8","Section 5","Section 11","Section 15"],a:0,e:"Section 8 is exposure controls and personal protection."},
 {q:"You cannot find the SDS for a product you use. What do you do?",o:["Use the product carefully anyway","Tell your supervisor right away so the SDS can be obtained","Look it up on a forum and decide yourself","Ask a co-worker what they remember"],a:1,e:"Employers must make the SDS available to workers. Report the gap before you use the product."},
 {q:"Which section tells you what to store the product away from?",o:["Section 3 (composition)","Section 7 (handling and storage)","Section 12 (ecological information)","Section 14 (transport)"],a:1,e:"Section 7 covers safe handling and storage, including incompatible materials."}
],
handling:[
 {q:"Which control sits at the top of the hierarchy of controls (most effective)?",o:["Personal protective equipment","Training","Eliminate or substitute the hazard","Warning signs"],a:2,e:"Remove the hazard or swap in a safer product first. PPE is the last line of defence."},
 {q:"Cleaner splashes into a co-worker's eye. What is the first step?",o:["Wipe it with a towel","Flush at an eyewash station for at least 15 minutes and call for help","Wait to see if it stings","Have them rub it out"],a:1,e:"Flush immediately and keep flushing. Get medical help and bring the SDS."},
 {q:"Why must you never mix bleach with an acid cleaner or ammonia?",o:["It wastes product","It can release toxic gas","It voids the warranty","It leaves streaks"],a:1,e:"Bleach with acids releases chlorine gas. Bleach with ammonia releases chloramine vapours."},
 {q:"You find a spill of an unknown chemical. What is the right response?",o:["Mop it up quickly","Keep people away, alert your supervisor, and clean it only if trained and equipped for that product","Cover it with paper towels and leave","Rinse it into the drain"],a:1,e:"Unknown spills need an identified product, the SDS and the right PPE before cleanup."},
 {q:"When should you wear the PPE listed for a product?",o:["Only when a supervisor is watching","Every time you handle the product for the task described","Only for full containers","Only if you smell something"],a:1,e:"PPE works only if it is worn every time and is in good condition."}
],
housekeeping:[
 {q:"A spray bottle on your cart has no label. What do you do?",o:["Spray a test patch","Do not use it; take it to your supervisor and replace it with a properly labelled bottle","Top it up with water","Use it only in bathrooms"],a:1,e:"Unlabelled bottles are never used. Every secondary container needs a workplace label."},
 {q:"A room has heavy toilet stains. A co-worker suggests adding bleach to the toilet bowl cleaner. What do you say?",o:["Good idea, it works faster","No. Mixing them can release chlorine gas","Only if the window is open","Only with the fan off"],a:1,e:"Never mix cleaners. Use one product at a time and rinse between products if the label allows it."},
 {q:"You are refilling a bottle from a concentrate at the dilution station. What should you wear?",o:["Nothing, it is diluted","The gloves and splash goggles in SDS section 8, because the concentrate is more hazardous","Only a mask","Open shoes for comfort"],a:1,e:"Concentrates can be corrosive even when the diluted product is mild."},
 {q:"You find a used needle between the mattress and the headboard. Is this a WHMIS matter?",o:["Yes, use the product label","No, it is a sharps hazard; do not touch it with your hand and follow the sharps procedure","Yes, put it in the trash","No, ignore it"],a:1,e:"WHMIS covers hazardous products. Sharps follow your biohazard and sharps procedure."},
 {q:"Where should the chemical cart be when you step into a room?",o:["Unattended in the hallway with products visible","Positioned so you can see it, with products closed and out of reach of guests and children","Inside the bathroom with the door shut","On the guest bed"],a:1,e:"Keep the cart controlled and the containers closed so no one else can reach the products."}
],
maintenance:[
 {q:"Which pair must NEVER be stored together?",o:["Pool chlorine (oxidizer) and muriatic acid","Two cans of the same paint","Two boxes of light bulbs","Gloves and goggles"],a:0,e:"Pool chlorine with acid releases chlorine gas. Store acids and oxidizers in separate areas."},
 {q:"You are diluting a corrosive acid. What is the right order?",o:["Add water to the acid","Add acid slowly to the water","Add both at once","Dilute only in a closed bucket"],a:1,e:"Add acid to water, never water to acid, to avoid violent splashing and heat."},
 {q:"A propane cylinder is in the workshop. How should it be kept?",o:["Lying down near the heater","Upright, secured, capped, and away from heat and ignition sources","Next to the paint cabinet","In the boiler room corner without a chain"],a:1,e:"Secure cylinders upright with the valve cap on and keep them away from ignition sources."},
 {q:"You are transferring gasoline for a mower. What must you do?",o:["Use any plastic bottle","Use an approved safety can with a workplace label and keep ignition sources away","Pour it near the boiler to keep it warm","Mix it with solvent"],a:1,e:"Flammable liquids go in approved containers, labelled, with no ignition sources nearby."},
 {q:"A contractor brings a product onto the property. What should you do?",o:["Nothing, it is their product","Ask for its SDS and make sure your supervisor has it","Hide it","Move it to the kitchen storeroom"],a:1,e:"Everyone on site needs hazard information. Contractors should provide the SDS for products they bring."},
 {q:"You have solvent left over after a job. What is the safest way to store it?",o:["In an empty drink bottle so it is easy to find","In its original container or an approved labelled container, closed, in the flammables cabinet","Open in the workshop so it evaporates","Poured down the floor drain"],a:1,e:"Never use food or drink containers. Keep it closed in the original or an approved, labelled container in the right storage area, and check the SDS for disposal."}
],
kitchen:[
 {q:"Where can chemicals be stored in a kitchen?",o:["On a shelf above the prep table","In a separate area or lowest shelf away from food and food contact surfaces","Beside the spices","Inside empty food containers"],a:1,e:"Chemicals must never be stored above or near food, utensils or packaging."},
 {q:"You need to sanitize a prep surface with a quaternary sanitizer. What must you check?",o:["The colour of the solution","The concentration with the correct test strips, and the contact time on the label","Nothing, more is better","Whether it smells strong"],a:1,e:"Too weak will not sanitize. Too strong can leave residue and irritate skin."},
 {q:"You notice liquid dripping from a loose dish machine detergent line onto the floor. What do you do?",o:["Wipe it with a towel and keep working","Put out a wet floor sign, keep others away, report it, and let a trained person fix the connection","Reconnect it yourself with tape","Ignore it until the end of shift"],a:1,e:"Detergent leaks are corrosive and create a slip hazard. Mark the area, report it, and leave repairs to someone trained."},
 {q:"The oven cleaner label shows DANGER and the corrosion pictogram. What PPE should you expect to wear?",o:["Cotton gloves","The gloves, splash goggles and apron listed in SDS section 8","No PPE if the oven is cold","A paper mask"],a:1,e:"Oven cleaner can cause chemical burns. Follow the label and SDS, including cool-down guidance."},
 {q:"You decant degreaser into a spray bottle. What should be on the bottle?",o:["A hand-drawn smiley","The workplace label: product name, safe handling information, and where to find the SDS","The date only","Nothing, because you will use it today"],a:1,e:"Containers that are not used right away need a workplace label. Never reuse food containers."}
],
laundry:[
 {q:"The bleach tube on the dispenser is the same colour as the sour tube. What do you do?",o:["Swap them, they look similar","Stop and call your supervisor or supplier. Never connect lines to the wrong container.","Connect them, then test it","Mark them with a pen"],a:1,e:"Wrong connections can mix chlorine bleach with acid and release chlorine gas. Lines must be colour-coded and labelled."},
 {q:"You are changing a concentrated detergent drum. What should you wear?",o:["Nothing, it is just soap","The gloves, splash goggles and apron listed on the SDS","Only an apron","Sandals"],a:1,e:"Laundry detergents and alkalis are often corrosive or irritating when concentrated."},
 {q:"Kitchen towels soaked with cooking oil are bundled hot from the dryer. Why is this a hazard?",o:["They smell","Oil-soaked textiles can self-heat and cause a fire","They shrink","They stain"],a:1,e:"Complete the cool-down cycle, do not leave hot heaps, and follow your oily-linen procedure."},
 {q:"You are sorting linen and notice blood. What do you do?",o:["Shake it out to check","Wear gloves, avoid shaking, bag it and follow routine practices","Wash with bare hands","Throw it in the open bin"],a:1,e:"Treat all soiled linen as potentially infectious. Avoid splashes and aerosols."},
 {q:"What should you do if a wet linen bundle splashes chemical on your forearm?",o:["Wipe it off with a towel","Rinse with water for at least 15 minutes, remove contaminated clothing and report it","Wait","Cover it up"],a:1,e:"Flush first, then report. Bring the SDS if you need medical care."}
]
},
ROLES: {
housekeeping:{
 title:"Housekeeping",
 intro:"Housekeepers use more different chemicals, in more rooms, than almost anyone else in the property. The risks are skin and eye splashes when filling and spraying, vapours in small bathrooms, and accidental mixing.",
 products:[
  ["Toilet bowl and bathroom acid cleaners","Corrosive. Burns skin and eyes.",["corr"],"Gloves and splash goggles. Never mix with bleach."],
  ["Chlorine bleach","Corrosive and an oxidizer.",["corr","oxid"],"Never mix with ammonia or acids. Use in a ventilated room."],
  ["Disinfectants (quaternary ammonium)","Skin and eye irritant. May sensitize.",["excl"],"Follow dwell time. Gloves. Spray onto a cloth in small spaces."],
  ["Glass and all-purpose sprays","Irritant. Some contain alcohol (flammable).",["excl","flame"],"Check the label. Keep away from heat."],
  ["Aerosol deodorizers","Flammable and under pressure.",["flame","gas"],"Keep away from heat and flames. Do not puncture or burn the can."],
  ["Concentrates at dilution stations","Often corrosive at full strength.",["corr"],"Use the dispenser. Never top up a bottle by hand."]
 ],
 rules:[
  "Read the label the first time you use any product, and again when the supplier or product changes.",
  "Use the dispensing system. Do not pour concentrate into bottles unless trained and the container is labelled with a workplace label.",
  "Label every spray bottle: product name, safe handling information, and where the SDS is kept.",
  "Spray onto the cloth rather than into the air near your face, especially in small bathrooms.",
  "Keep the cart controlled. Close containers. Do not leave it unattended in a corridor.",
  "Wear gloves that match the SDS. Replace them if torn, and wash hands after you remove them.",
  "Report unlabelled or guest-left products to your supervisor. Do not handle or dispose of them yourself.",
  "Know where the nearest eyewash or rinse point is and where the SDSs are kept."
 ],
 never:[["Bleach + ammonia cleaner","Chloramine vapours irritate the eyes and lungs."],["Bleach + toilet bowl acid","Releases chlorine gas."],["Any two products","Even if both are 'safe' alone. Use one at a time."]],
 scen:[["A bottle on your cart has no label.","Stop. Do not use it. Take it to your supervisor. It is replaced with a properly labelled bottle or disposed of correctly."],["A guest left a spray can and a bag of powder in a room.","Do not touch them with bare hands. Report to your supervisor, who will arrange safe handling."],["Bleach splashes into your eye.","Go straight to the eyewash and flush for at least 15 minutes. Call for help. Bring the SDS to medical care."]]
},
maintenance:{
 title:"Maintenance",
 intro:"Maintenance staff work with the widest range of hazards: pool chemicals, fuels, solvents, compressed gases, adhesives and drain cleaners. Storage and compatibility matter as much as PPE.",
 products:[
  ["Pool shock and chlorine","Oxidizer. Corrosive. Releases chlorine gas if mixed with acids.",["oxid","corr"],"Store dry, away from acids and fuels. Dedicated scoop."],
  ["Muriatic acid / pH reducer","Corrosive. Fumes irritate the lungs.",["corr"],"Add acid to water. Never mix with chlorine."],
  ["Paints, thinners and solvents","Flammable. Some cause organ damage with repeated exposure.",["flame","health"],"Ventilate. Keep ignition sources away. Cabinet storage."],
  ["Spray foam and adhesives","Some contain isocyanates, which cause breathing sensitization.",["health","excl"],"Respirator only if trained and fit-tested. Check SDS."],
  ["Propane and other cylinders","Gas under pressure. Flammable.",["gas","flame"],"Upright, secured, capped. Move with a cart."],
  ["Gasoline and fuels","Flammable. Carcinogenic over time.",["flame","health"],"Approved safety cans. Label each can."],
  ["Drain cleaners and descalers","Corrosive.",["corr"],"Goggles and gloves. Never mix products in a drain."],
  ["Lubricant aerosols","Flammable and under pressure.",["flame","gas"],"Keep away from hot motors and flames."]
 ],
 rules:[
  "Check Section 7 and 10 of the SDS before storing a product. Keep acids, oxidizers, and flammables in separate areas.",
  "Use approved containers for flammable liquids and label them with a workplace label.",
  "Secure gas cylinders upright with a chain or stand and the valve cap on.",
  "Add acid to water. Never add water to acid.",
  "Use a dedicated scoop or measuring tool for each pool chemical. Never pre-mix different chemicals in one bucket.",
  "Put oily rags in a closed metal can. They can heat up and ignite.",
  "A respirator needs training, a fit test and the correct cartridge. A dust mask is not enough for vapours.",
  "Ask contractors for the SDS of products they bring. Tell them where yours are.",
  "Know the spill kit location and the isolation steps for a leak before you start work."
 ],
 never:[["Pool chlorine + muriatic acid","Chlorine gas release. Store in separate areas."],["Oxidizer + fuel or oil","Fire risk, even without a flame."],["Two drain cleaners","Violent reaction, heat and toxic fumes."]],
 scen:[["A pool chemical bucket is wet and fizzing.","Leave the area. Do not add more product. Keep others away and report it. A reaction may be releasing gas."],["You need to move a propane cylinder across the lot.","Use a cylinder cart. Keep the valve closed and capped, and secure it upright in the vehicle."],["The mechanical room smells of solvent.","Do not turn on switches or equipment. Ventilate if safe, leave, and report. Check the SDS for guidance."]]
},
kitchen:{
 title:"Kitchen",
 intro:"Kitchens combine hot equipment, wet floors and strong cleaners. WHMIS covers the chemicals. Food safety rules cover contamination. You need both.",
 products:[
  ["Oven and grill cleaner","Corrosive. Burns skin and eyes.",["corr"],"Gloves, goggles and apron. Follow cooling guidance."],
  ["Dish machine detergent","Corrosive in concentrate.",["corr"],"Closed dispensing system. Check connections."],
  ["Rinse aid","Irritant.",["excl"],"Gloves when changing containers."],
  ["Sanitizer (quat or chlorine)","Irritant or corrosive.",["excl","corr"],"Test concentration with strips. Respect contact time."],
  ["Degreaser","Corrosive or irritant.",["corr","excl"],"Ventilate. Wet floor sign when used on floors."],
  ["Fryer boil-out and descaler","Corrosive.",["corr"],"Never add to hot oil unless the label says so."],
  ["Beverage CO2","Gas under pressure. Displaces oxygen.",["gas"],"Secure cylinders. Know the alarm and the ventilation."],
  ["Alcohol hand sanitizer","Flammable liquid.",["flame"],"Keep away from heat and grills."]
 ],
 rules:[
  "Store chemicals in a dedicated area or on the lowest shelf, away from food, utensils, paper goods and food-contact surfaces.",
  "Never put food in a chemical container, or chemicals in a food container.",
  "Label every spray bottle with the workplace label. Use the right bottle for the right product.",
  "Test sanitizer concentration each time you fill, using the strips from the supplier.",
  "Wear splash goggles when pouring concentrates and gloves for every cleaning job.",
  "Never mix bleach with other cleaners. Rinse a surface between different products.",
  "Spray aerosols away from flames and hot grills. Turn off equipment if the label says so.",
  "Treat the walk-in cooler as an enclosed space if you use CO2. Know the alarm and leave if it sounds.",
  "Put out a wet floor sign. Wipe up spills right away."
 ],
 never:[["Bleach + other cleaners","Chlorine or chloramine gas."],["Degreaser + hot oil","Violent reaction and burns."],["Chemicals above food","A drip can contaminate food and injure staff."]],
 scen:[["A co-worker stored a sanitizer jug on the shelf above the cutting boards.","Move it to the chemical storage area and tell your supervisor. Check nothing dripped onto food or surfaces."],["The sanitizer test strip reads very low.","Do not use it. Re-mix per the supplier instructions or replace the product. Re-test."],["You smell gas in the cooler and the CO2 alarm is on.","Leave, keep others out, ventilate from outside if safe, call your supervisor. Do not re-enter until cleared."]]
},
laundry:{
 title:"Laundry",
 intro:"Laundry uses strong alkalis, bleaches and acids, often through automated dispensing. Most incidents come from wrong connections, splashes when changing drums, and handling soiled linen.",
 products:[
  ["Alkaline detergents","Corrosive or irritant.",["corr","excl"],"Gloves, goggles and apron when changing drums."],
  ["Chlorine bleach","Corrosive and an oxidizer.",["corr","oxid"],"Never mix with sour or acid products."],
  ["Oxygen bleach / booster","Oxidizer.",["oxid"],"Keep away from oils and combustibles."],
  ["Sour / neutralizer","Acid. Corrosive.",["corr"],"Keep lines and containers separate from bleach."],
  ["Fabric softener","Irritant.",["excl"],"Gloves. Do not mix with detergent."],
  ["Rust and stain removers","Some contain strong acids. Check the SDS.",["corr","skull"],"Use only with training. Always wear full PPE."],
  ["Spot-cleaning solvents","Flammable. Some health hazards.",["flame","health"],"Ventilate. No ignition sources."],
  ["Soiled linen","Possible biological contamination.",["bio"],"Routine practices. Gloves. Do not shake."]
 ],
 rules:[
  "Check that supply lines and containers are colour-coded and labelled. Never swap or reconnect a line unless trained.",
  "Change drums at the designated spot, wearing gloves, goggles and apron. Keep the eyewash path clear.",
  "Use the dispenser. Do not pre-mix or top up bottles by hand.",
  "Wash and rinse cycles must finish. Chemical left in linen can irritate guests and staff.",
  "Treat soiled linen as potentially infectious. Gloves on, do not shake, bag it at the point of use.",
  "Oil- or grease-soaked textiles can self-heat. Follow the cool-down cycle and your oily-linen procedure.",
  "Clean lint from dryers and vents on schedule.",
  "Report leaks, loose fittings or wet floors right away."
 ],
 never:[["Bleach + sour or acid","Chlorine gas."],["Bleach + ammonia","Chloramine vapours."],["Oil-soaked linen left in a heap","Spontaneous combustion."]],
 scen:[["The detergent drum is empty and a delivery driver offers to 'just swap the line' for you.","Do not. Ask your supervisor or the supplier's trained rep to do it and confirm the line is correct."],["A towel bundle from the dryer feels very hot and smells of oil.","Spread it out to cool, do not stack. Report it and follow the oily-linen procedure."],["Strong chlorine smell near the machines.","Leave the area, keep others out, report it. A wrong connection or mixed chemicals may be the cause."]]
}
},
SDS: [
 ["Identification","Product name, supplier, emergency phone, recommended use.","You need to confirm the product or call the supplier."],
 ["Hazard identification","Hazard classes, pictograms, signal word, hazard and precautionary statements.","You want the quick summary of what can go wrong."],
 ["Composition / ingredients","Hazardous ingredients and concentrations (some may be withheld as confidential).","A doctor asks what is in the product."],
 ["First-aid measures","What to do after eye, skin, inhalation or swallowing exposure.","Someone has been exposed."],
 ["Fire-fighting measures","Suitable extinguishers, hazardous combustion products.","A fire involves the product."],
 ["Accidental release measures","Spill containment, cleanup, PPE and emergency procedures.","A container leaks or spills."],
 ["Handling and storage","Safe handling practices and storage conditions, including incompatible materials.","You set up storage or move the product."],
 ["Exposure controls / personal protection","Exposure limits, ventilation, gloves, eye, skin and respiratory protection.","You choose PPE."],
 ["Physical and chemical properties","Appearance, odour, pH, flash point, boiling point.","You check flammability or reactivity."],
 ["Stability and reactivity","Conditions and materials to avoid, hazardous reactions.","You mix or store near other products."],
 ["Toxicological information","Health effects, routes of exposure, symptoms.","You need to understand health effects."],
 ["Ecological information","Effects on the environment.","You plan disposal or a spill outdoors."],
 ["Disposal considerations","Safe disposal methods and container handling.","You throw away product or empty containers."],
 ["Transport information","UN number, shipping class.","You ship or move the product between sites."],
 ["Regulatory information","Other regulations that apply.","Your supervisor checks compliance."],
 ["Other information","Date of the latest revision and other notes.","You want to know if the SDS is current."]
],
DRILL: [
 ["A co-worker gets cleaner in an eye. Where are the first-aid steps?",4],
 ["Which gloves and eye protection should you wear?",8],
 ["Where does it say what the product must be stored away from?",7],
 ["What is the flash point of this product?",9],
 ["A jug tips over. Where is the cleanup procedure?",6],
 ["Where do you find the hazard classes and the signal word?",2],
 ["Which type of fire extinguisher is suitable?",5]
],
TILE: {
 basics:"The three parts of WHMIS, your three rights, and who is responsible for what.",
 pictograms:"Recognize the nine hazard symbols and the products where you will meet them.",
 labels:"Read a supplier label and know when a workplace label is required.",
 sds:"Find what you need on a 16-section safety data sheet, fast.",
 handling:"Controls, PPE, first aid, spills and chemicals that must never be mixed.",
 housekeeping:"Guest rooms, bathrooms, carts, and dilution stations.",
 maintenance:"Pool chemicals, fuels, solvents, cylinders and storage rules.",
 kitchen:"Cleaners, sanitizers, dish machines, CO2 and food safety separation.",
 laundry:"Dispensers, drums, bleach and sour, and soiled linen."
},
LAB: [
 ["id","Product identifier","The name on the label must match the name on the SDS."],
 ["pic","Pictograms","Red-bordered diamonds that show the type of hazard."],
 ["sig","Signal word","DANGER for severe hazards. WARNING for less severe."],
 ["haz","Hazard statements","What the danger is, in standard words."],
 ["pre","Precautionary statements","What to do to prevent harm, respond to exposure, store and dispose."],
 ["sup","Supplier identifier","Who made or supplied the product, with contact information."],
 ["sds","SDS reference","A prompt to read the SDS for full details."]
],
FIELDS: [["prop","Property name"],["eye","Eyewash and shower locations"],["sds","Where the SDSs are kept"],["store","Chemical storage areas"],["spill","Spill kit locations"],["sup","Supervisor and emergency contact"],["jhsc","Health and safety representative or committee contact"]]
};
