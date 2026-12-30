/**
 * Chapter Schema Template — Copy this file to plug in ANY future UPST subject
 * (Maths, Social Science, Malayalam, English, Pedagogy, Class 8–10 Science, etc.)
 * and register it in `data/syllabus.js`.
 *
 * Supported visual engine types inside each mode step (`visual.type`):
 *   - 'diagram'    : Interactive 2D SVG diagram with clickable hotspots
 *   - 'flow'       : Animated step-by-step cycle, pathway, or timeline
 *   - 'sim'        : Interactive Physics/Chem/Bio simulator (`simId`) with sliders & toggles
 *   - 'classifier' : Drag/tap sorting buckets (categories, true/false traps)
 *   - 'tiles'      : Brilliant-style colored blocks dropped into dashed target zones
 *   - 'figure'     : Static chalk SVG snapshot of a simulation
 *   - 'thumb'      : Compact thematic chalkboard card SVG
 *
 * Supported check types inside each mode step (`check.kind`):
 *   - 'mcq'        : Multiple choice options (`options`, `answer` 0-based index, `explain`, `wrongHint`)
 *   - 'numeric'    : Numeric input with soft keypad (`prefix`, `unit`, `answer`, `tol`)
 *   - (omit)       : Open exploration or completed automatically by `tiles` / `classifier`
 */
export default {
  id: 'ch-template',
  num: '00',
  simId: 'eco',
  title: { ml: 'അധ്യായത്തിന്റെ പേര്', en: 'Chapter Title' },
  subtitle: { ml: 'ഉപതലക്കെട്ട്', en: 'Textbook Unit / Syllabus Topic' },
  modes: {
    easy: [
      {
        ask: { ml: 'ചോദ്യം / ആശയം ഇവിടെ എഴുതുക', en: 'Write concept prompt here' },
        visual: {
          type: 'tiles',
          cols: 2,
          slots: [
            { id: 's1', label: { ml: 'ഭാഗം 1', en: 'Part 1' }, accepts: 't1' },
            { id: 's2', label: { ml: 'ഭാഗം 2', en: 'Part 2' }, accepts: 't2' }
          ],
          tiles: [
            { id: 't1', label: { ml: 'ഉത്തരം 1', en: 'Answer 1' }, color: 'y' },
            { id: 't2', label: { ml: 'ഉത്തരം 2', en: 'Answer 2' }, color: 's' }
          ]
        },
        hint: { ml: 'ചെറിയ സൂചന', en: 'Helpful hint shown on Help me click' },
        examTip: { ml: 'പരീക്ഷാ കുറിപ്പ്', en: 'High-yield UPST/TTC exam tip' }
      }
    ],
    try: [
      {
        ask: { ml: 'സിമുലേറ്റർ പ്രവർത്തിപ്പിച്ച് നിരീക്ഷിക്കൂ', en: 'Explore the interactive controls' },
        visual: { type: 'sim', simId: 'eco' },
        bullets: [{ ml: 'പ്രധാന പോയിന്റ് 1', en: 'Key takeaway 1' }]
      }
    ],
    spot: [
      {
        ask: { ml: 'തരംതിരിച്ച് വയ്ക്കൂ', en: 'Sort items into the right buckets' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'a', label: { ml: 'വിഭാഗം A', en: 'Group A' } }, { id: 'b', label: { ml: 'വിഭാഗം B', en: 'Group B' } }],
          items: [{ id: 'i1', label: { ml: 'വസ്തു 1', en: 'Item 1' }, bucket: 'a' }, { id: 'i2', label: { ml: 'വസ്തു 2', en: 'Item 2' }, bucket: 'b' }]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'എന്തുകൊണ്ട്?', en: 'Why does this happen?' },
        visual: { type: 'figure', simId: 'eco' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'A', en: 'Option A' }, { ml: 'B', en: 'Option B' }],
          answer: 0,
          explain: { ml: 'വിശദീകരണം', en: 'Clear explanation' }
        }
      }
    ]
  },
  quiz: [
    {
      q: { ml: 'മാതൃകാ ചോദ്യം?', en: 'Sample exam question?' },
      options: [{ ml: 'ഓപ്ഷൻ 1', en: 'Option 1' }, { ml: 'ഓപ്ഷൻ 2', en: 'Option 2' }, { ml: 'ഓപ്ഷൻ 3', en: 'Option 3' }, { ml: 'ഓപ്ഷൻ 4', en: 'Option 4' }],
      answer: 0,
      hint: { ml: 'സൂചന', en: 'Short hint' },
      explain: { ml: 'വിശദീകരണം', en: 'Why Option 1 is correct' }
    }
  ]
};
