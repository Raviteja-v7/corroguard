import { CorrosionType } from './types';

export const CORROSION_DATA: CorrosionType[] = [
  {
    id: 'pitting',
    name: 'Pitting Corrosion',
    shortDescription: 'Localized formation of small cavities or holes in the material.',
    description: 'Pitting is a highly localized form of corrosion that leads to the creation of small holes in the metal. It is often difficult to detect as the surface damage may seem minimal while deep penetration occurs underneath.',
    mechanism: 'Occurs when the protective passive layer is locally breached by aggressive ions (e.g., chlorides). The small exposed area becomes anodic while the large surrounding area remains cathodic, driving rapid metal dissolution.',
    commonCauses: [
      'Chloride-rich environments (seawater)',
      'Stagnant solutions',
      'Surface scratches or defects',
      'Breakdown of passive films'
    ],
    prevention: [
      'Use pitting-resistant alloys (PREN > 40)',
      'Maintain fluid velocity',
      'Control environmental factors (pH, temp, Cl-)',
      'Cathodic protection'
    ],
    severity: 'Critical',
    affectedMaterials: ['Stainless Steels', 'Aluminum Alloys', 'Nickel Alloys'],
    placeholderColor: 'bg-red-900/20'
  },
  {
    id: 'galvanic',
    name: 'Galvanic Corrosion',
    shortDescription: 'Electrochemical attack due to coupling of dissimilar metals.',
    description: 'Galvanic corrosion occurs when two different metals are electrically connected in a corrosive electrolyte. The less noble (anodic) metal corrodes faster than it would alone, while the more noble (cathodic) metal is protected.',
    mechanism: 'Driven by the potential difference between two metals in the galvanic series. Electrons flow from the anode to the cathode, accelerating oxidation at the anode.',
    commonCauses: [
      'Joining dissimilar metals',
      'Presence of an electrolyte',
      'Electrical continuity between parts'
    ],
    prevention: [
      'Electrically insulate metals',
      'Select metals close in the galvanic series',
      'Use sacrificial anodes',
      'Apply coatings to the cathode (or both)'
    ],
    severity: 'High',
    affectedMaterials: ['Dissimilar Metal Couples', 'Steel/Copper', 'Aluminum/Steel'],
    placeholderColor: 'bg-orange-900/20'
  },
  {
    id: 'crevice',
    name: 'Crevice Corrosion',
    shortDescription: 'Localized attack in shielded areas with stagnant solution.',
    description: 'Intense localized corrosion occurring within crevices or shielded areas where the environment differs from the bulk solution, often leading to rapid failure of mechanical joints.',
    mechanism: 'Oxygen depletion inside the crevice creates an anodic zone. Hydrolysis of metal ions increases acidity and attracts chloride ions, creating an autocatalytic corrosion cycle.',
    commonCauses: [
      'Gaps under gaskets/washers',
      'Under-deposit accumulation',
      'Loose bolts or lap joints',
      'Threaded connections'
    ],
    prevention: [
      'Design to eliminate crevices',
      'Use welded butt joints instead of bolted',
      'Use non-wicking gaskets',
      'Regular cleaning to remove deposits'
    ],
    severity: 'Medium',
    affectedMaterials: ['Stainless Steel', 'Aluminum', 'Passive Alloys'],
    placeholderColor: 'bg-yellow-900/20'
  },
  {
    id: 'scc',
    name: 'Stress Corrosion Cracking',
    shortDescription: 'Cracking induced by tensile stress and a corrosive medium.',
    description: 'Sudden failure of ductile materials caused by the combined effect of tensile stress and a specific corrosive environment. It is insidious as it often occurs with little overall metal loss.',
    mechanism: 'Synergistic interaction where specific ions weaken atomic bonds at crack tips under tension, causing brittle propagation through the material grains (intergranular) or across them (transgranular).',
    commonCauses: [
      'Residual manufacturing stresses',
      'Applied tensile loads',
      'Specific agents (Chlorides for SS, Ammonia for Brass)'
    ],
    prevention: [
      'Stress relief heat treatment',
      'Shot peening (induce compressive stress)',
      'Material substitution',
      'Remove corrosive agents'
    ],
    severity: 'Critical',
    affectedMaterials: ['Stainless Steel', 'Brass', 'High-Strength Alloys'],
    placeholderColor: 'bg-purple-900/20'
  },
  {
    id: 'intergranular',
    name: 'Intergranular Corrosion',
    shortDescription: 'Preferential attack along the grain boundaries of a metal.',
    description: 'Corrosion that occurs along the grain boundaries of a material, often leaving the grains themselves intact but destroying the material\'s strength. A common form is "weld decay" in stainless steels.',
    mechanism: 'Precipitation of secondary phases (like chromium carbides) at grain boundaries depletes the adjacent area of corrosion-resistant elements (sensitization), making the boundaries anodic.',
    commonCauses: [
      'Improper heat treatment',
      'Welding (Heat Affected Zone)',
      'Slow cooling through sensitization range'
    ],
    prevention: [
      'Use low-carbon alloy grades (e.g., 304L)',
      'Solution annealing heat treatment',
      'Use stabilized grades (Ti or Nb additions)',
      'Control welding heat input'
    ],
    severity: 'High',
    affectedMaterials: ['Austenitic Stainless Steels', 'Aluminum Alloys'],
    placeholderColor: 'bg-pink-900/20'
  },
  {
    id: 'hydrogen',
    name: 'Hydrogen Embrittlement',
    shortDescription: 'Loss of ductility due to absorption of atomic hydrogen.',
    description: 'A process resulting in a decrease in the toughness or ductility of a metal due to the presence of atomic hydrogen. It can lead to catastrophic brittle failure under stress.',
    mechanism: 'Atomic hydrogen diffuses into the metal lattice, accumulating at defects and creating internal pressure or reducing cohesive strength, leading to crack initiation.',
    commonCauses: [
      'Electroplating processes',
      'Welding (damp electrodes)',
      'Acid pickling',
      'Cathodic protection (over-protection)'
    ],
    prevention: [
      'Baking after plating (de-embrittlement)',
      'Use low-hydrogen welding electrodes',
      'Control cathodic protection potentials',
      'Use resistant materials'
    ],
    severity: 'Critical',
    affectedMaterials: ['High-Strength Steels', 'Titanium', 'Fasteners'],
    placeholderColor: 'bg-indigo-900/20'
  },
  {
    id: 'erosion',
    name: 'Erosion Corrosion',
    shortDescription: 'Accelerated degradation by relative motion of corrosive fluid.',
    description: 'An acceleration in the rate of corrosion attack on a metal due to the relative motion of a corrosive fluid and the metal surface. It often appears as grooves, gullies, or waves.',
    mechanism: 'Mechanical wear or high shear stress removes protective surface films (oxides), exposing fresh reactive metal to the corrosive environment continuously.',
    commonCauses: [
      'High fluid velocity',
      'Turbulence (elbows, valves)',
      'Entrained particles (sand, bubbles)',
      'Impingement'
    ],
    prevention: [
      'Reduce flow velocity',
      'Increase pipe diameter',
      'Use harder materials',
      'Design to reduce turbulence',
      'Filtration'
    ],
    severity: 'Medium',
    affectedMaterials: ['Copper Alloys', 'Carbon Steel', 'Soft Metals'],
    placeholderColor: 'bg-teal-900/20'
  },
  {
    id: 'dealloying',
    name: 'Dealloying',
    shortDescription: 'Selective removal of one element from an alloy.',
    description: 'Also known as selective leaching, this is the corrosion of one element of an alloy by a preferential attack. The most common example is dezincification of brass.',
    mechanism: 'The less noble metal (e.g., Zinc) is selectively dissolved, leaving behind a porous, weak structure of the more noble metal (e.g., Copper).',
    commonCauses: [
      'Stagnant waters',
      'High temperatures',
      'Acidic or chloride-rich environments'
    ],
    prevention: [
      'Use inhibited alloys (e.g., Arsenical Brass)',
      'Material substitution (e.g., Gunmetal)',
      'Control water chemistry',
      'Reduce temperature'
    ],
    severity: 'Medium',
    affectedMaterials: ['Brass (Dezincification)', 'Cast Iron (Graphitic Corrosion)'],
    placeholderColor: 'bg-cyan-900/20'
  },
  {
    id: 'uniform',
    name: 'Uniform Corrosion',
    shortDescription: 'Consistent loss of material over the entire surface.',
    description: 'The most common and predictable form of corrosion where the attack proceeds evenly over the entire exposed surface. While it wastes the most material globally, it is the easiest to monitor.',
    mechanism: 'Micro-anodes and cathodes shift constantly across the surface, resulting in a uniform thinning of the material.',
    commonCauses: [
      'Atmospheric exposure',
      'Immersion in acids',
      'General oxidation'
    ],
    prevention: [
      'Paint and coatings',
      'Cathodic protection',
      'Corrosion inhibitors',
      'Corrosion allowance in design'
    ],
    severity: 'Low',
    affectedMaterials: ['Carbon Steel', 'Zinc', 'Copper'],
    placeholderColor: 'bg-slate-800/50'
  }
];