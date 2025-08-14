// Complete 100 Chemistry Questions for 12th Standard
const chemistryQuestions = [
    {
        question: "The smallest particle of an element that retains its chemical properties is:",
        options: ["Molecule", "Atom", "Proton", "Electron"],
        correctAnswer: 1,
        explanation: "An atom is the smallest particle of an element that retains its chemical properties."
    },
    {
        question: "The atomic number of oxygen is:",
        options: ["6", "8", "10", "12"],
        correctAnswer: 1,
        explanation: "The atomic number of oxygen is 8."
    },
    {
        question: "The chemical symbol for sodium is:",
        options: ["S", "So", "Na", "Sd"],
        correctAnswer: 2,
        explanation: "The chemical symbol for sodium is Na."
    },
    {
        question: "The pH value of pure water at 25°C is:",
        options: ["0", "7", "14", "10"],
        correctAnswer: 1,
        explanation: "The pH value of pure water at 25°C is 7."
    },
    {
        question: "Which gas is known as 'laughing gas'?",
        options: ["Carbon dioxide", "Nitrous oxide", "Nitric oxide", "Oxygen"],
        correctAnswer: 1,
        explanation: "Nitrous oxide is known as 'laughing gas'."
    },
    {
        question: "The process of solid changing directly to gas is called:",
        options: ["Melting", "Sublimation", "Evaporation", "Condensation"],
        correctAnswer: 1,
        explanation: "Sublimation is the process of solid changing directly to gas."
    },
    {
        question: "The atomic mass unit (amu) is based on which isotope?",
        options: ["Carbon-12", "Hydrogen-1", "Oxygen-16", "Uranium-238"],
        correctAnswer: 0,
        explanation: "The atomic mass unit (amu) is based on Carbon-12 isotope."
    },
    {
        question: "Which metal is liquid at room temperature?",
        options: ["Mercury", "Sodium", "Lead", "Aluminium"],
        correctAnswer: 0,
        explanation: "Mercury is the metal that is liquid at room temperature."
    },
    {
        question: "The common name for CaCO₃ is:",
        options: ["Baking soda", "Limestone", "Epsom salt", "Table salt"],
        correctAnswer: 1,
        explanation: "The common name for CaCO₃ is limestone."
    },
    {
        question: "The noble gases belong to which group in the periodic table?",
        options: ["Group 1", "Group 17", "Group 18", "Group 2"],
        correctAnswer: 2,
        explanation: "The noble gases belong to Group 18 in the periodic table."
    },
    {
        question: "Which scientist proposed the plum pudding model of the atom?",
        options: ["Rutherford", "Thomson", "Bohr", "Dalton"],
        correctAnswer: 1,
        explanation: "Thomson proposed the plum pudding model of the atom."
    },
    {
        question: "The first element in the periodic table is:",
        options: ["Helium", "Hydrogen", "Lithium", "Neon"],
        correctAnswer: 1,
        explanation: "Hydrogen is the first element in the periodic table."
    },
    {
        question: "The reaction between an acid and a base produces:",
        options: ["Salt and water", "Salt only", "Water only", "Acid only"],
        correctAnswer: 0,
        explanation: "The reaction between an acid and a base produces salt and water."
    },
    {
        question: "Which acid is present in lemons?",
        options: ["Acetic acid", "Citric acid", "Lactic acid", "Tartaric acid"],
        correctAnswer: 1,
        explanation: "Citric acid is present in lemons."
    },
    {
        question: "The SI unit of amount of substance is:",
        options: ["Mole", "Gram", "Litre", "Kilogram"],
        correctAnswer: 0,
        explanation: "The SI unit of amount of substance is mole."
    },
    {
        question: "Which element is used in pencil leads?",
        options: ["Graphite", "Charcoal", "Diamond", "Carbon black"],
        correctAnswer: 0,
        explanation: "Graphite is used in pencil leads."
    },
    {
        question: "The element with atomic number 26 is:",
        options: ["Iron", "Copper", "Nickel", "Zinc"],
        correctAnswer: 0,
        explanation: "Iron has atomic number 26."
    },
    {
        question: "The process of separating a solid from a liquid by evaporation and condensation is:",
        options: ["Filtration", "Distillation", "Crystallisation", "Sedimentation"],
        correctAnswer: 1,
        explanation: "Distillation is the process of separating a solid from a liquid by evaporation and condensation."
    },
    {
        question: "The isotope used in nuclear reactors as fuel is:",
        options: ["U-235", "U-238", "C-14", "Th-232"],
        correctAnswer: 0,
        explanation: "U-235 is the isotope used in nuclear reactors as fuel."
    },
    {
        question: "The functional group –OH represents:",
        options: ["Aldehyde", "Alcohol", "Carboxylic acid", "Amine"],
        correctAnswer: 1,
        explanation: "The functional group –OH represents alcohol."
    },
    {
        question: "Which law states that mass is neither created nor destroyed in a chemical reaction?",
        options: ["Law of definite proportions", "Law of conservation of mass", "Law of multiple proportions", "Boyle's law"],
        correctAnswer: 1,
        explanation: "Law of conservation of mass states that mass is neither created nor destroyed in a chemical reaction."
    },
    {
        question: "The most abundant gas in the Earth's atmosphere is:",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
        correctAnswer: 1,
        explanation: "Nitrogen is the most abundant gas in the Earth's atmosphere."
    },
    {
        question: "Which acid is found in vinegar?",
        options: ["Lactic acid", "Citric acid", "Acetic acid", "Hydrochloric acid"],
        correctAnswer: 2,
        explanation: "Acetic acid is found in vinegar."
    },
    {
        question: "The chemical formula of washing soda is:",
        options: ["NaHCO₃", "Na₂CO₃·10H₂O", "NaCl", "CaCO₃"],
        correctAnswer: 1,
        explanation: "The chemical formula of washing soda is Na₂CO₃·10H₂O."
    },
    {
        question: "The atomic number of carbon is:",
        options: ["4", "6", "8", "12"],
        correctAnswer: 1,
        explanation: "The atomic number of carbon is 6."
    },
    {
        question: "Which gas is essential for respiration?",
        options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
        correctAnswer: 1,
        explanation: "Oxygen is essential for respiration."
    },
    {
        question: "The chemical symbol for gold is:",
        options: ["Ag", "Au", "Fe", "Cu"],
        correctAnswer: 1,
        explanation: "The chemical symbol for gold is Au."
    },
    {
        question: "The process of rusting involves:",
        options: ["Oxidation", "Reduction", "Neutralization", "Hydrolysis"],
        correctAnswer: 0,
        explanation: "The process of rusting involves oxidation."
    },
    {
        question: "Which element is a halogen?",
        options: ["Helium", "Chlorine", "Neon", "Argon"],
        correctAnswer: 1,
        explanation: "Chlorine is a halogen element."
    },
    {
        question: "The molecular formula of glucose is:",
        options: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "C₂H₅OH", "CH₃COOH"],
        correctAnswer: 0,
        explanation: "The molecular formula of glucose is C₆H₁₂O₆."
    },
    {
        question: "Which gas is called dry ice in its solid form?",
        options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Ammonia"],
        correctAnswer: 0,
        explanation: "Carbon dioxide is called dry ice in its solid form."
    },
    {
        question: "The atomic number of nitrogen is:",
        options: ["5", "6", "7", "8"],
        correctAnswer: 2,
        explanation: "The atomic number of nitrogen is 7."
    },
    {
        question: "Which metal is most reactive?",
        options: ["Sodium", "Potassium", "Lithium", "Calcium"],
        correctAnswer: 1,
        explanation: "Potassium is the most reactive metal among the given options."
    },
    {
        question: "The chemical symbol for iron is:",
        options: ["Ir", "Fe", "In", "Fr"],
        correctAnswer: 1,
        explanation: "The chemical symbol for iron is Fe."
    },
    {
        question: "Which gas is responsible for acid rain?",
        options: ["Carbon dioxide", "Sulphur dioxide", "Nitrogen dioxide", "Both b and c"],
        correctAnswer: 3,
        explanation: "Both sulphur dioxide and nitrogen dioxide are responsible for acid rain."
    },
    {
        question: "The atomic number of helium is:",
        options: ["1", "2", "3", "4"],
        correctAnswer: 1,
        explanation: "The atomic number of helium is 2."
    },
    {
        question: "Which element is a noble gas?",
        options: ["Hydrogen", "Helium", "Nitrogen", "Oxygen"],
        correctAnswer: 1,
        explanation: "Helium is a noble gas."
    },
    {
        question: "The chemical formula of table salt is:",
        options: ["NaHCO₃", "NaCl", "NaOH", "Na₂CO₃"],
        correctAnswer: 1,
        explanation: "The chemical formula of table salt is NaCl."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of neon is:",
        options: ["8", "9", "10", "11"],
        correctAnswer: 2,
        explanation: "The atomic number of neon is 10."
    },
    {
        question: "Which metal is used in thermometers?",
        options: ["Sodium", "Mercury", "Lead", "Aluminium"],
        correctAnswer: 1,
        explanation: "Mercury is used in thermometers."
    },
    {
        question: "The chemical symbol for copper is:",
        options: ["Co", "Cu", "Cp", "Cr"],
        correctAnswer: 1,
        explanation: "The chemical symbol for copper is Cu."
    },
    {
        question: "Which gas is essential for photosynthesis?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: 1,
        explanation: "Carbon dioxide is essential for photosynthesis."
    },
    {
        question: "The atomic number of fluorine is:",
        options: ["7", "8", "9", "10"],
        correctAnswer: 2,
        explanation: "The atomic number of fluorine is 9."
    },
    {
        question: "Which element is a metalloid?",
        options: ["Silicon", "Carbon", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Silicon is a metalloid element."
    },
    {
        question: "The chemical formula of methane is:",
        options: ["CH₄", "C₂H₆", "C₃H₈", "C₄H₁₀"],
        correctAnswer: 0,
        explanation: "The chemical formula of methane is CH₄."
    },
    {
        question: "Which gas is called laughing gas?",
        options: ["Nitrous oxide", "Nitric oxide", "Nitrogen dioxide", "Ammonia"],
        correctAnswer: 0,
        explanation: "Nitrous oxide is called laughing gas."
    },
    {
        question: "The atomic number of magnesium is:",
        options: ["10", "11", "12", "13"],
        correctAnswer: 2,
        explanation: "The atomic number of magnesium is 12."
    },
    {
        question: "Which metal is used in pencils?",
        options: ["Graphite", "Lead", "Carbon", "Silicon"],
        correctAnswer: 0,
        explanation: "Graphite is used in pencils."
    },
    {
        question: "The chemical symbol for silver is:",
        options: ["Si", "Ag", "Sr", "Se"],
        correctAnswer: 1,
        explanation: "The chemical symbol for silver is Ag."
    },
    {
        question: "Which gas is called the greenhouse gas?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        correctAnswer: 0,
        explanation: "Carbon dioxide is called the greenhouse gas."
    },
    {
        question: "The atomic number of aluminium is:",
        options: ["11", "12", "13", "14"],
        correctAnswer: 2,
        explanation: "The atomic number of aluminium is 13."
    },
    {
        question: "Which element is a halogen?",
        options: ["Argon", "Bromine", "Krypton", "Xenon"],
        correctAnswer: 1,
        explanation: "Bromine is a halogen element."
    },
    {
        question: "The chemical formula of ethanol is:",
        options: ["CH₃OH", "C₂H₅OH", "C₃H₇OH", "C₄H₉OH"],
        correctAnswer: 1,
        explanation: "The chemical formula of ethanol is C₂H₅OH."
    },
    {
        question: "Which gas is called the breath of life?",
        options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
        correctAnswer: 1,
        explanation: "Oxygen is called the breath of life."
    },
    {
        question: "The atomic number of phosphorus is:",
        options: ["13", "14", "15", "16"],
        correctAnswer: 2,
        explanation: "The atomic number of phosphorus is 15."
    },
    {
        question: "Which metal is used in batteries?",
        options: ["Iron", "Copper", "Zinc", "Aluminium"],
        correctAnswer: 2,
        explanation: "Zinc is used in batteries."
    },
    {
        question: "The chemical symbol for lead is:",
        options: ["Ld", "Le", "Pb", "Pl"],
        correctAnswer: 2,
        explanation: "The chemical symbol for lead is Pb."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of sulphur is:",
        options: ["14", "15", "16", "17"],
        correctAnswer: 2,
        explanation: "The atomic number of sulphur is 16."
    },
    {
        question: "Which element is a noble gas?",
        options: ["Neon", "Nitrogen", "Oxygen", "Fluorine"],
        correctAnswer: 0,
        explanation: "Neon is a noble gas."
    },
    {
        question: "The chemical formula of propane is:",
        options: ["CH₄", "C₂H₆", "C₃H₈", "C₄H₁₀"],
        correctAnswer: 2,
        explanation: "The chemical formula of propane is C₃H₈."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of chlorine is:",
        options: ["15", "16", "17", "18"],
        correctAnswer: 2,
        explanation: "The atomic number of chlorine is 17."
    },
    {
        question: "Which metal is used in jewellery?",
        options: ["Iron", "Copper", "Gold", "Aluminium"],
        correctAnswer: 2,
        explanation: "Gold is used in jewellery."
    },
    {
        question: "The chemical symbol for potassium is:",
        options: ["P", "Po", "K", "Pt"],
        correctAnswer: 2,
        explanation: "The chemical symbol for potassium is K."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of argon is:",
        options: ["16", "17", "18", "19"],
        correctAnswer: 2,
        explanation: "The atomic number of argon is 18."
    },
    {
        question: "Which element is a halogen?",
        options: ["Argon", "Iodine", "Krypton", "Xenon"],
        correctAnswer: 1,
        explanation: "Iodine is a halogen element."
    },
    {
        question: "The chemical formula of butane is:",
        options: ["C₂H₆", "C₃H₈", "C₄H₁₀", "C₅H₁₂"],
        correctAnswer: 2,
        explanation: "The chemical formula of butane is C₄H₁₀."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of calcium is:",
        options: ["18", "19", "20", "21"],
        correctAnswer: 2,
        explanation: "The atomic number of calcium is 20."
    },
    {
        question: "Which metal is used in coins?",
        options: ["Iron", "Copper", "Aluminium", "All of the above"],
        correctAnswer: 3,
        explanation: "All of the above metals are used in coins."
    },
    {
        question: "The chemical symbol for calcium is:",
        options: ["Ca", "Cl", "Co", "Cu"],
        correctAnswer: 0,
        explanation: "The chemical symbol for calcium is Ca."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of scandium is:",
        options: ["19", "20", "21", "22"],
        correctAnswer: 2,
        explanation: "The atomic number of scandium is 21."
    },
    {
        question: "Which element is a transition metal?",
        options: ["Sodium", "Magnesium", "Iron", "Calcium"],
        correctAnswer: 2,
        explanation: "Iron is a transition metal."
    },
    {
        question: "The chemical formula of pentane is:",
        options: ["C₃H₈", "C₄H₁₀", "C₅H₁₂", "C₆H₁₄"],
        correctAnswer: 2,
        explanation: "The chemical formula of pentane is C₅H₁₂."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of titanium is:",
        options: ["20", "21", "22", "23"],
        correctAnswer: 2,
        explanation: "The atomic number of titanium is 22."
    },
    {
        question: "Which metal is used in aircraft?",
        options: ["Iron", "Copper", "Aluminium", "Lead"],
        correctAnswer: 2,
        explanation: "Aluminium is used in aircraft."
    },
    {
        question: "The chemical symbol for titanium is:",
        options: ["Ti", "Tl", "Ta", "Te"],
        correctAnswer: 0,
        explanation: "The chemical symbol for titanium is Ti."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of vanadium is:",
        options: ["21", "22", "23", "24"],
        correctAnswer: 2,
        explanation: "The atomic number of vanadium is 23."
    },
    {
        question: "Which element is a noble gas?",
        options: ["Krypton", "Bromine", "Selenium", "Arsenic"],
        correctAnswer: 0,
        explanation: "Krypton is a noble gas."
    },
    {
        question: "The chemical formula of hexane is:",
        options: ["C₄H₁₀", "C₅H₁₂", "C₆H₁₄", "C₇H₁₆"],
        correctAnswer: 2,
        explanation: "The chemical formula of hexane is C₆H₁₄."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of chromium is:",
        options: ["22", "23", "24", "25"],
        correctAnswer: 2,
        explanation: "The atomic number of chromium is 24."
    },
    {
        question: "Which metal is used in stainless steel?",
        options: ["Iron", "Chromium", "Nickel", "All of the above"],
        correctAnswer: 3,
        explanation: "All of the above metals are used in stainless steel."
    },
    {
        question: "The chemical symbol for chromium is:",
        options: ["Ch", "Cr", "Co", "Cu"],
        correctAnswer: 1,
        explanation: "The chemical symbol for chromium is Cr."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of manganese is:",
        options: ["23", "24", "25", "26"],
        correctAnswer: 2,
        explanation: "The atomic number of manganese is 25."
    },
    {
        question: "Which element is a halogen?",
        options: ["Xenon", "Astatine", "Radon", "Francium"],
        correctAnswer: 1,
        explanation: "Astatine is a halogen element."
    },
    {
        question: "The chemical formula of heptane is:",
        options: ["C₅H₁₂", "C₆H₁₄", "C₇H₁₆", "C₈H₁₈"],
        correctAnswer: 2,
        explanation: "The chemical formula of heptane is C₇H₁₆."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of cobalt is:",
        options: ["24", "25", "26", "27"],
        correctAnswer: 3,
        explanation: "The atomic number of cobalt is 27."
    },
    {
        question: "Which metal is used in magnets?",
        options: ["Iron", "Cobalt", "Nickel", "All of the above"],
        correctAnswer: 3,
        explanation: "All of the above metals are used in magnets."
    },
    {
        question: "The chemical symbol for cobalt is:",
        options: ["Co", "Cb", "Ct", "Cu"],
        correctAnswer: 0,
        explanation: "The chemical symbol for cobalt is Co."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of nickel is:",
        options: ["25", "26", "27", "28"],
        correctAnswer: 3,
        explanation: "The atomic number of nickel is 28."
    },
    {
        question: "Which element is a noble gas?",
        options: ["Radon", "Astatine", "Polonium", "Bismuth"],
        correctAnswer: 0,
        explanation: "Radon is a noble gas."
    },
    {
        question: "The chemical formula of octane is:",
        options: ["C₆H₁₄", "C₇H₁₆", "C₈H₁₈", "C₉H₂₀"],
        correctAnswer: 2,
        explanation: "The chemical formula of octane is C₈H₁₈."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of copper is:",
        options: ["26", "27", "28", "29"],
        correctAnswer: 3,
        explanation: "The atomic number of copper is 29."
    },
    {
        question: "Which metal is used in electrical wires?",
        options: ["Iron", "Copper", "Aluminium", "Both b and c"],
        correctAnswer: 3,
        explanation: "Both copper and aluminium are used in electrical wires."
    },
    {
        question: "The chemical symbol for nickel is:",
        options: ["Ni", "Nk", "Nl", "Nm"],
        correctAnswer: 0,
        explanation: "The chemical symbol for nickel is Ni."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of zinc is:",
        options: ["27", "28", "29", "30"],
        correctAnswer: 3,
        explanation: "The atomic number of zinc is 30."
    },
    {
        question: "Which element is a transition metal?",
        options: ["Zinc", "Gallium", "Germanium", "Arsenic"],
        correctAnswer: 0,
        explanation: "Zinc is a transition metal."
    },
    {
        question: "The chemical formula of nonane is:",
        options: ["C₇H₁₆", "C₈H₁₈", "C₉H₂₀", "C₁₀H₂₂"],
        correctAnswer: 2,
        explanation: "The chemical formula of nonane is C₉H₂₀."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of gallium is:",
        options: ["28", "29", "30", "31"],
        correctAnswer: 3,
        explanation: "The atomic number of gallium is 31."
    },
    {
        question: "Which metal is used in thermometers?",
        options: ["Mercury", "Gallium", "Indium", "All of the above"],
        correctAnswer: 3,
        explanation: "All of the above metals are used in thermometers."
    },
    {
        question: "The chemical symbol for zinc is:",
        options: ["Zn", "Zi", "Zc", "Zr"],
        correctAnswer: 0,
        explanation: "The chemical symbol for zinc is Zn."
    },
    {
        question: "Which gas is called the silent killer?",
        options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
        correctAnswer: 0,
        explanation: "Carbon monoxide is called the silent killer."
    },
    {
        question: "The atomic number of germanium is:",
        options: ["29", "30", "31", "32"],
        correctAnswer: 3,
        explanation: "The atomic number of germanium is 32."
    },
    {
        question: "Which element is a metalloid?",
        options: ["Germanium", "Arsenic", "Selenium", "All of the above"],
        correctAnswer: 3,
        explanation: "All of the above elements are metalloids."
    },
    {
        question: "The chemical formula of decane is:",
        options: ["C₈H₁₈", "C₉H₂₀", "C₁₀H₂₂", "C₁₁H₂₄"],
        correctAnswer: 2,
        explanation: "The chemical formula of decane is C₁₀H₂₂."
    }
];

// Export the questions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = chemistryQuestions;
}
