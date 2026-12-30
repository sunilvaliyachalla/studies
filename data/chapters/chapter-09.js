export default {
  id: 'ch09',
  num: '09',
  simId: 'eco',
  title: { ml: 'ആഹാരം, കോശം, പൂവും ഫലവും', en: 'Nutrition, Cells & Reproduction' },
  modes: {
    easy: [
      {
        ask: { ml: 'ഒരു പൂവിന്റെ നാല് പ്രധാന ഭാഗങ്ങൾ (SCERT Class 6 Unit 4) ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Assemble the four whorls of a flower (SCERT VI Unit 4).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'c1', label: { ml: 'പുഷ്പത്തെ സംരക്ഷിക്കുന്നത്', en: 'Outer protective whorl' }, accepts: 'calyx' },
            { id: 'c2', label: { ml: 'ഭംഗിയും ആകർഷണവും', en: 'Colorful petals' }, accepts: 'corolla' },
            { id: 'c3', label: { ml: 'ആൺഭാഗം (Male)', en: 'Male organ' }, accepts: 'stamen' },
            { id: 'c4', label: { ml: 'പെൺഭാഗം (Female)', en: 'Female organ' }, accepts: 'pistil' }
          ],
          tiles: [
            { id: 'corolla', label: { ml: 'ദളപുടം (Corolla)', en: 'Corolla' }, color: 'p' },
            { id: 'pistil', label: { ml: 'ജനിപുടം (Pistil)', en: 'Pistil / Gynoecium' }, color: 'y' },
            { id: 'calyx', label: { ml: 'വിദളപുടം (Calyx)', en: 'Calyx' }, color: 'g' },
            { id: 'stamen', label: { ml: 'പുംബീജപുടം (Stamen)', en: 'Androecium / Stamen' }, color: 's' }
          ]
        },
        examTip: { ml: 'ക്ലാസ് 6 യൂണിറ്റ് 6: ജീവന്റെ അടിസ്ഥാനഘടകം കോശം (Cell). റോബർട്ട് ഹുക്ക് കോശം കണ്ടെത്തി.', en: 'Class 6 Unit 6: Cell is the structural & functional unit of life.' }
      }
    ],
    try: [
      {
        ask: { ml: 'സസ്യകോശം (Plant Cell) vs ജന്തുക്കോശം (Animal Cell) ഭാഗങ്ങൾ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Tap numbered hotspots on the cell diagram to compare key organelles.' },
        visual: {
          type: 'diagram',
          viewBox: '0 0 420 198',
          svg: `
            <rect x="65" y="18" width="290" height="162" rx="22" fill="rgba(155,227,174,.18)" stroke="#9be3ae" stroke-width="4"/>
            <rect x="80" y="32" width="260" height="134" rx="16" fill="rgba(143,208,245,.1)" stroke="#ffd257" stroke-width="2" stroke-dasharray="5 3"/>
            <circle cx="150" cy="96" r="28" fill="rgba(143,208,245,.38)" stroke="#8fd0f5" stroke-width="2.5"/>
            <ellipse cx="268" cy="70" rx="34" ry="18" fill="rgba(95,208,138,.45)" stroke="#9be3ae" stroke-width="2"/>
            <ellipse cx="258" cy="128" rx="46" ry="20" fill="rgba(255,255,255,.15)" stroke="#f6f2e6" stroke-width="2"/>
            <ellipse cx="114" cy="134" rx="20" ry="10" fill="rgba(255,127,110,.45)" stroke="#ffa294" stroke-width="2"/>
          `,
          hotspots: [
            { id: 'cw', x: 70, y: 50, label: { ml: 'കോശഭിത്തി (Cell Wall)', en: 'Cell Wall' }, info: { ml: 'സസ്യകോശങ്ങളിൽ മാത്രം! കാഠിന്യം നൽകുന്നു.', en: 'Only in plant cells; gives rigid protection.' } },
            { id: 'nuc', x: 150, y: 96, label: { ml: 'മർമ്മം (Nucleus)', en: 'Nucleus' }, info: { ml: 'കോശത്തിന്റെ നിയന്ത്രണകേന്ദ്രം.', en: 'Control center of the cell.' } },
            { id: 'chl', x: 268, y: 70, label: { ml: 'ഹരിതകണം (Chloroplast)', en: 'Chloroplast' }, info: { ml: 'സസ്യങ്ങളിൽ പ്രകാശസംശ്ലേഷണം നടത്തുന്നു.', en: 'Site of photosynthesis in plants.' } },
            { id: 'vac', x: 258, y: 128, label: { ml: 'ഫേനം (Vacuole)', en: 'Vacuole' }, info: { ml: 'സസ്യകോശങ്ങളിൽ വലിയ ഫേനം കാണപ്പെടുന്നു.', en: 'Large central vacuole in plant cells.' } },
            { id: 'mit', x: 114, y: 134, label: { ml: 'മൈറ്റോകോൺഡ്രിയ', en: 'Mitochondria' }, info: { ml: 'കോശത്തിന്റെ പവർഹൗസ് (Energy!).', en: 'Powerhouse of the cell.' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'മിശ്രിതങ്ങൾ വേർതിരിക്കുന്ന രീതികളും സന്ധികളും (Class 6 Units 3 & 5) വേർതിരിക്കൂ.', en: 'Sort examples into Separation Methods vs Human Joints.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'sep', label: { ml: 'വേർതിരിക്കൽ രീതികൾ', en: 'Separation Methods' } }, { id: 'jnt', label: { ml: 'അസ്ഥിസന്ധികൾ (Joints)', en: 'Human Joints' } }],
          items: [
            { id: '1', label: { ml: 'വാറ്റൽ (Distillation)', en: 'Distillation' }, bucket: 'sep', color: 's' },
            { id: '2', label: { ml: 'വിജാഗിരി സന്ധി (Hinge)', en: 'Hinge Joint (Knee)' }, bucket: 'jnt', color: 'y' },
            { id: '3', label: { ml: 'അരിച്ചെടുക്കൽ (Filtration)', en: 'Filtration' }, bucket: 'sep', color: 'g' },
            { id: '4', label: { ml: 'ഗോളരസന്ധി (Ball & Socket)', en: 'Ball & Socket (Shoulder)' }, bucket: 'jnt', color: 'p' },
            { id: '5', label: { ml: 'കാന്തിക വേർതിരിക്കൽ', en: 'Magnetic separation' }, bucket: 'sep', color: 'w' },
            { id: '6', label: { ml: 'കീലസന്ധി (Pivot)', en: 'Pivot Joint (Neck)' }, bucket: 'jnt', color: 'y' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ജീവകം D യുടെ കുറവുമൂലം കുട്ടികളിലുണ്ടാകുന്ന രോഗം (SCERT VI Unit 1)?', en: 'Deficiency of Vitamin D causes which disease?' },
        visual: { type: 'thumb', preset: 'cell' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'റിക്കറ്റ്സ് (കണരോഗം)', en: 'Rickets' }, { ml: 'സ്കർവി (Vitamin C)', en: 'Scurvy (Vit C)' }, { ml: 'നിശാന്ധത (Vitamin A)', en: 'Night blindness (Vit A)' }],
          answer: 0,
          explain: { ml: 'A → നിശാന്ധത, B → ബെറിബെറി, C → സ്കർവി, D → റിക്കറ്റ്സ്.', en: 'Vit A: Night blindness | B: Beriberi | C: Scurvy | D: Rickets.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'സസ്യകോശത്തിൽ മാത്രം കാണപ്പെടുന്ന ഭാഗം?', en: 'Found in plant cells but NOT animal cells?' }, options: [{ ml: 'മർമ്മം', en: 'Nucleus' }, { ml: 'കോശസ്തരം', en: 'Cell membrane' }, { ml: 'കോശഭിത്തി (Cell wall)', en: 'Cell wall' }, { ml: 'സൈറ്റോപ്ലാസം', en: 'Cytoplasm' }], answer: 2, explain: { ml: 'കോശഭിത്തിയും ഹരിതകണവും സസ്യകോശങ്ങളിൽ മാത്രമാണ്.', en: 'Cell wall and chloroplasts are unique to plant cells.' } },
    { q: { ml: 'തോളെല്ലിലും ഇടുപ്പിലും കാണപ്പെടുന്ന സന്ധി?', en: 'Joint found in shoulder and hip?' }, options: [{ ml: 'വിജാഗിരി സന്ധി', en: 'Hinge joint' }, { ml: 'ഗോളരസന്ധി (Ball & Socket)', en: 'Ball and socket' }, { ml: 'കീലസന്ധി', en: 'Pivot joint' }, { ml: 'അചലസന്ധി', en: 'Immovable joint' }], answer: 1, explain: { ml: 'എല്ലാ ദിശകളിലേക്കും ചലിപ്പിക്കാൻ ഗോളരസന്ധി സഹായിക്കുന്നു.', en: 'Allows wide rotational movement.' } },
    { q: { ml: 'പൂവിന് ഭംഗിയും പരാഗണകാരികളെ ആകർഷിക്കാനുള്ള നിറവും നൽകുന്നത്?', en: 'Part of flower that attracts pollinators?' }, options: [{ ml: 'വിദളപുടം', en: 'Calyx' }, { ml: 'ദളപുടം (Corolla)', en: 'Corolla (Petals)' }, { ml: 'ഞെട്ട്', en: 'Pedicel' }, { ml: 'അണ്ഡാശയം', en: 'Ovary' }], answer: 1, explain: { ml: 'SCERT VI Unit 4: ദളങ്ങൾ ചേർന്നതാണ് ദളപുടം.', en: 'Corolla attracts insects and birds.' } },
    { q: { ml: 'വിറ്റാമിൻ C യുടെ കുറവുമൂലമുള്ള രോഗം?', en: 'Disease caused by Vitamin C deficiency?' }, options: [{ ml: 'സ്കർവി', en: 'Scurvy' }, { ml: 'റിക്കറ്റ്സ്', en: 'Rickets' }, { ml: 'ഗോയിറ്റർ', en: 'Goitre (Iodine)' }, { ml: 'അനീമിയ', en: 'Anaemia (Iron)' }], answer: 0, explain: { ml: 'മോണയിൽ രക്തസ്രാവമാണ് സ്കർവിയുടെ ലക്ഷണം.', en: 'Scurvy causes bleeding gums.' } },
    { q: { ml: 'ജീവജന്യമല്ലാത്ത (Non-communicable) ജീവിതശൈലീ രോഗം ഏത്?', en: 'Example of a lifestyle disease (SCERT VI Unit 9)?' }, options: [{ ml: 'പ്രമേഹം (Diabetes)', en: 'Diabetes' }, { ml: 'ഡെങ്കിപ്പനി', en: 'Dengue' }, { ml: 'കോളറ', en: 'Cholera' }, { ml: 'ക്ഷയം', en: 'TB' }], answer: 0, explain: { ml: 'വ്യായാമക്കുറവും തെറ്റായ ആഹാരരീതിയും പ്രമേഹം, രക്താതിമർദ്ദം എന്നിവയ്ക്ക് കാരണമാകുന്നു.', en: 'Diabetes and hypertension are lifestyle diseases.' } }
  ]
};
