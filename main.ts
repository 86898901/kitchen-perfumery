const { mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const entry = `PENCIL SHAVINGS & SUEDE
A Santal 33–inspired perfume | 20.00 g

Cool cardamom gives way to violet and cedar. A trace of cypriol suggests dry papyrus and worn leather over the warmth of sandalwood and Ambroxan.

Weigh in grams. Use undiluted perfumery materials throughout. EO means essential oil.

TOP · 0.10 g
0.06 g  Cardamom seed EO
0.04 g  Petitgrain bigarade EO

HEART · 0.54 g
0.36 g  Hedione
0.14 g  Methyl ionone gamma (violet and orris)
0.04 g  Clary sage EO

BASE · 1.36 g
0.51 g  Iso E Super
0.40 g  Australian sandalwood EO (Santalum spicatum)
0.22 g  Virginia cedarwood EO
0.06 g  Haitian vetiver EO
0.08 g  Habanolide (musk)
0.08 g  Ambroxan crystals
0.01 g  Cypriol EO (nagarmotha)

1. Mix. Wear gloves and eye protection. Work with ventilation, away from flames and heat. On a 0.001 g scale, weigh the base into a clean, dry 30 mL glass bottle. Swirl, add the heart, then the top. Cap and roll gently.

2. Dilution. Add 18.00 g perfumer's alcohol (95–96% ethanol) to the 2.00 g concentrate. That's 1:9 by weight, or 10% concentrate. Cap and swirl occasionally at room temperature until the Ambroxan dissolves.

3. Maceration. Date the bottle and store tightly closed in a cool, dark place for 2–4 weeks. Compare fresh blotters on day 1 and day 14, each after an hour of drying.

Before skin use, check supplier allergen data and current IFRA Category 4 limits for the finished blend, including shared constituents. If unsure, stick to blotters. Patch test only the diluted perfume on a small area of intact inner forearm. Wash off and stop if irritated. A clear test cannot rule out allergy.
`

const outputDir = process.env.OUTPUT_DIR || '/output'
mkdirSync(outputDir, { recursive: true })
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8')
