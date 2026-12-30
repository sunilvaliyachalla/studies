export default {
  id: 'ch05',
  num: '05',
  simId: 'sky',
  title: { ml: 'കൈയെത്തും ദൂരത്ത് ആകാശം', en: 'Sky Within Reach' },
  modes: {
    easy: [
      {
        ask: { ml: 'ഇന്ത്യയുടെ പ്രധാന ബഹിരാകാശ ദൗത്യങ്ങളും ലക്ഷ്യങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match Indian space missions to their objectives (SCERT V Unit 5).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 's1', label: { ml: 'ചന്ദ്രയാൻ (Chandrayaan)', en: 'Chandrayaan' }, accepts: 't1' },
            { id: 's2', label: { ml: 'മംഗൾയാൻ (Mangalyaan)', en: 'Mangalyaan' }, accepts: 't2' },
            { id: 's3', label: { ml: 'ആദിത്യ L1 (Aditya-L1)', en: 'Aditya-L1' }, accepts: 't3' },
            { id: 's4', label: { ml: 'ഗഗൻയാൻ (Gaganyaan)', en: 'Gaganyaan' }, accepts: 't4' }
          ],
          tiles: [
            { id: 't3', label: { ml: 'സൗരപര്യവേഷണം (Sun)', en: 'Solar mission' }, color: 'y' },
            { id: 't1', label: { ml: 'ചാന്ദ്രപര്യവേഷണം (Moon)', en: 'Lunar mission' }, color: 's' },
            { id: 't4', label: { ml: 'മനുഷ്യബഹിരാകാശ ദൗത്യം', en: 'Human spaceflight' }, color: 'g' },
            { id: 't2', label: { ml: 'ചൊവ്വാപര്യവേഷണം (Mars)', en: 'Mars mission' }, color: 'p' }
          ]
        },
        examTip: { ml: 'തുമ്പ റോക്കറ്റ് വിക്ഷേപണകേന്ദ്രം: 1963 നവംബർ 21. ബഹിരാകാശവാരം: ഒക്ടോബർ 4–10 (സ്പുട്നിക് 1: 1957 ഒക്ടോബർ 4).', en: 'Thumba: 21 Nov 1963 | Sputnik 1: 4 Oct 1957 | Space Week: Oct 4–10.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ചന്ദ്രദിവസം സ്ലൈഡർ നീക്കി ചന്ദ്രകലകൾ (Phases of Moon) നിരീക്ഷിക്കൂ.', en: 'Slide through the 29.5-day lunar cycle to see New Moon, Quarters, and Full Moon.' },
        visual: { type: 'sim', simId: 'sky' },
        bullets: [
          { ml: 'ഭൂമിയിൽ നിന്ന് ചന്ദ്രനിലേക്കുള്ള ദൂരം ≈ 3.84 ലക്ഷം കിലോമീറ്റർ.', en: 'Earth–Moon average distance: 3.84 lakh km.' },
          { ml: 'വിക്രം സാരാഭായ്: ഇന്ത്യൻ ബഹിരാകാശ പദ്ധതിയുടെ പിതാവ് (ചന്ദ്രയാൻ ലാൻഡർ: വിക്രം).', en: 'Vikram Sarabhai: Father of Indian Space Program.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ഇന്ത്യയുടെ ബഹിരാകാശ ചരിത്ര നാഴികക്കല്ലുകൾ ക്രമത്തിൽ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Trace key milestones in space history.' },
        visual: {
          type: 'flow', title: { ml: 'ബഹിരാകാശ യാത്ര (Space Timeline)', en: 'Space Timeline' },
          steps: [
            { badge: '1957', label: { ml: 'സ്പുട്നിക് 1', en: 'Sputnik 1' }, detail: { ml: 'സോവിയറ്റ് യൂണിയൻ വിക്ഷേപിച്ച ആദ്യ കൃത്രിമോപഗ്രഹം (ഒക്. 4)', en: 'First artificial satellite (4 Oct 1957)' } },
            { badge: '1963', label: { ml: 'തുമ്പ', en: 'Thumba' }, detail: { ml: 'ഇന്ത്യയിലെ ആദ്യ റോക്കറ്റ് വിക്ഷേപണകേന്ദ്രം (നവം. 21)', en: 'India’s first rocket launch station (Kerala)' } },
            { badge: '1969', label: { ml: 'ISRO', en: 'ISRO Formed' }, detail: { ml: 'ഇന്ത്യൻ ബഹിരാകാശ ഗവേഷണ സംഘടന നിലവിൽ വന്നു', en: 'Indian Space Research Organisation formed' } },
            { badge: '2023', label: { ml: 'ചന്ദ്രയാൻ 3', en: 'Chandrayaan-3' }, detail: { ml: 'വിക്രം ലാൻഡർ ചന്ദ്രന്റെ ദക്ഷിണധ്രുവത്തിൽ ഇറങ്ങി', en: 'Historic soft landing near Moon south pole' } }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ചന്ദ്രനിൽ ഗുരുത്വാകർഷണം കുറവായിട്ടും അവിടെ വാഹനങ്ങൾ ഉപയോഗിച്ചാൽ ചന്ദ്രനെ എങ്ങനെ കാണാം — ഭൂമിയിൽ നിന്ന് ചന്ദ്രന്റെ ഒരു വശം മാത്രം കാണുന്നതിന് കാരണം?', en: 'Which statement about the Moon is TRUE per SCERT V & VII?' },
        visual: { type: 'figure', simId: 'sky' },
        check: {
          kind: 'mcq',
          options: [
            { ml: 'ഭ്രമണകാലവും പരിക്രമണകാലവും തുല്യമായതിനാൽ ചന്ദ്രന്റെ ഒരു വശം മാത്രമേ ഭൂമിയിൽ നിന്ന് കാണൂ', en: 'Rotation & revolution periods match, so one side always faces Earth' },
            { ml: 'ചന്ദ്രന് സ്വയം തിരിയുന്നില്ല', en: 'The Moon does not rotate at all' },
            { ml: 'ചന്ദ്രൻ സ്വയം പ്രകാശിക്കുന്ന നക്ഷത്രമാണ്', en: 'The Moon emits its own light' }
          ],
          answer: 0,
          explain: { ml: 'ഭ്രമണകാലവും പരിക്രമണകാലവും ഏകദേശം 27.3 ദിവസമായതിനാൽ ഒരു മുഖം മാത്രമേ കാണാനാകൂ.', en: 'Tidal locking makes both rotation and orbital period ~27.3 days.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ഭൂമിയിൽനിന്ന് ചന്ദ്രനിലേക്കുള്ള ശരാശരി ദൂരം?', en: 'Average distance from Earth to Moon?' }, options: [{ ml: '1.5 ലക്ഷം km', en: '1.5 lakh km' }, { ml: '3.84 ലക്ഷം km', en: '3.84 lakh km' }, { ml: '10 ലക്ഷം km', en: '10 lakh km' }, { ml: '50,000 km', en: '50,000 km' }], answer: 1, explain: { ml: '3,84,400 km (ഏകദേശം 3.84 ലക്ഷം km).', en: 'SCERT V Unit 5: 3.84 lakh km.' } },
    { q: { ml: '‘ഇന്ത്യൻ ബഹിരാകാശ പദ്ധതിയുടെ പിതാവ്’ എന്നറിയപ്പെടുന്നത്?', en: 'Father of the Indian Space Program?' }, options: [{ ml: 'സതീഷ് ധവാൻ', en: 'Satish Dhawan' }, { ml: 'വിക്രം സാരാഭായ്', en: 'Vikram Sarabhai' }, { ml: 'എ.പി.ജെ. അബ്ദുൾ കലാം', en: 'APJ Abdul Kalam' }, { ml: 'സി.വി. രാമൻ', en: 'CV Raman' }], answer: 1, explain: { ml: 'ഇദ്ദേഹത്തോടുള്ള ആദരസൂചകമായാണ് വി.എസ്.എസ്.സി.ക്കും ചന്ദ്രയാൻ ലാൻഡറിനും പേര് നൽകിയത്.', en: 'VSSC & lander Vikram are named after Vikram Sarabhai.' } },
    { q: { ml: 'അന്താരാഷ്ട്ര ബഹിരാകാശവാരം എപ്പോഴാണ് ആചരിക്കുന്നത്?', en: 'When is World Space Week observed?' }, options: [{ ml: 'ഒക്ടോബർ 4 – 10', en: 'October 4–10' }, { ml: 'നവംബർ 14 – 20', en: 'November 14–20' }, { ml: 'ഫെബ്രുവരി 28', en: 'February 28' }, { ml: 'ജൂൺ 5', en: 'June 5' }], answer: 0, explain: { ml: '1957 ഒക്ടോബർ 4-ന് സ്പുട്നിക് 1 വിക്ഷേപിച്ചതിന്റെ ഓർമ്മയ്ക്ക്.', en: 'Marks Sputnik 1 launch on Oct 4, 1957.' } },
    { q: { ml: 'തുമ്പ റോക്കറ്റ് വിക്ഷേപണകേന്ദ്രം സ്ഥാപിതമായ തീയതി?', en: 'Date Thumba Rocket Launching Station started?' }, options: [{ ml: '1963 നവംബർ 21', en: '21 Nov 1963' }, { ml: '1969 ഓഗസ്റ്റ് 15', en: '15 Aug 1969' }, { ml: '1957 ഒക്ടോബർ 4', en: '4 Oct 1957' }, { ml: '1975 ഏപ്രിൽ 19', en: '19 Apr 1975' }], answer: 0, explain: { ml: 'തിരുവനന്തപുരത്താണ് ഇന്ത്യയിലെ ആദ്യത്തെ റോക്കറ്റ് വിക്ഷേപണകേന്ദ്രം.', en: 'Located in Thiruvananthapuram, Kerala.' } },
    { q: { ml: 'ആദിത്യ L1 ദൗത്യത്തിന്റെ ലക്ഷ്യം?', en: 'Objective of Aditya-L1 mission?' }, options: [{ ml: 'ചൊവ്വ', en: 'Mars' }, { ml: 'സൂര്യൻ (സൗരപര്യവേഷണം)', en: 'Sun (Solar study)' }, { ml: 'വ്യാഴം', en: 'Jupiter' }, { ml: 'ചന്ദ്രൻ', en: 'Moon' }], answer: 1, explain: { ml: 'ഇന്ത്യയുടെ ആദ്യ സൗരപര്യവേഷണ ദൗത്യമാണ് ആദിത്യ L1.', en: 'India’s first solar observatory mission.' } }
  ]
};
