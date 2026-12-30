export default {
  id: 'c6-06',
  num: 'C6·6',
  simId: 'eco',
  title: { ml: 'ജീവന്റെ കുഞ്ഞറകൾ', en: 'Cells — Building Blocks of Life' },
  modes: {
    easy: [
      {
        ask: { ml: 'കോശാംഗങ്ങളും അവയുടെ ധർമ്മങ്ങളും ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Match cell organelles to their functions (SCERT VI Unit 6).' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'c1', label: { ml: 'നിയന്ത്രണ കേന്ദ്രം', en: 'Control center' }, accepts: 'nuc' },
            { id: 'c2', label: { ml: 'ഊർജനിലയം (Powerhouse)', en: 'Powerhouse' }, accepts: 'mit' },
            { id: 'c3', label: { ml: 'പ്രകാശസംശ്ലേഷണം', en: 'Photosynthesis' }, accepts: 'chl' },
            { id: 'c4', label: { ml: 'സസ്യകോശ സംരക്ഷണം', en: 'Rigid plant outer wall' }, accepts: 'cw' }
          ],
          tiles: [
            { id: 'chl', label: { ml: 'ഹരിതകണം (Chloroplast)', en: 'Chloroplast' }, color: 'g' },
            { id: 'cw', label: { ml: 'കോശഭിത്തി (Cell Wall)', en: 'Cell Wall' }, color: 'y' },
            { id: 'nuc', label: { ml: 'മർമ്മം (Nucleus)', en: 'Nucleus' }, color: 's' },
            { id: 'mit', label: { ml: 'മൈറ്റോകോൺഡ്രിയ', en: 'Mitochondria' }, color: 'p' }
          ]
        },
        examTip: { ml: 'റോബർട്ട് ഹുക്ക് (1665) ആണ് കോശം കണ്ടെത്തിയത്. ഏകകോശ ജീവികൾ: അമീബ, പാരമീസിയം, യൂഗ്ലീന.', en: 'Robert Hooke discovered cells (1665). Unicellular: Amoeba, Paramecium, Euglena.' }
      }
    ],
    try: [
      {
        ask: { ml: 'സസ്യകോശത്തിന്റെ നമ്പറുകളിൽ ടാപ്പ് ചെയ്ത് ഓരോ ഭാഗവും മനസ്സിലാക്കൂ.', en: 'Tap numbered hotspots on the interactive plant cell diagram.' },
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
            { id: 'cw', x: 70, y: 50, label: { ml: 'കോശഭിത്തി (Cell Wall)', en: 'Cell Wall' }, info: { ml: 'സസ്യകോശങ്ങളിൽ മാത്രം! സെല്ലുലോസ് നിർമ്മിതം.', en: 'Plant cells only; made of cellulose.' } },
            { id: 'nuc', x: 150, y: 96, label: { ml: 'മർമ്മം (Nucleus)', en: 'Nucleus' }, info: { ml: 'ജനിതകവിവരങ്ങളും കോശപ്രവർത്തനങ്ങളും നിയന്ത്രിക്കുന്നു.', en: 'Controls cell growth and DNA.' } },
            { id: 'chl', x: 268, y: 70, label: { ml: 'ഹരിതകണം (Chloroplast)', en: 'Chloroplast' }, info: { ml: 'ഹരിതകം സൂര്യപ്രകാശം ആഗിരണം ചെയ്യുന്നു.', en: 'Contains chlorophyll for photosynthesis.' } },
            { id: 'vac', x: 258, y: 128, label: { ml: 'ഫേനം (Vacuole)', en: 'Vacuole' }, info: { ml: 'ജലവും പോഷകങ്ങളും സംഭരിക്കുന്ന വലിയ അറ.', en: 'Large central storage sac in plants.' } },
            { id: 'mit', x: 114, y: 134, label: { ml: 'മൈറ്റോകോൺഡ്രിയ', en: 'Mitochondria' }, info: { ml: 'ആഹാരത്തിൽ നിന്ന് ഊർജം ഉൽപാദിപ്പിക്കുന്നു.', en: 'Releases cellular energy (ATP).' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'ജീവികളെ ഏകകോശം (Unicellular) vs ബഹുകോശം (Multicellular) ആയി വേർതിരിക്കൂ.', en: 'Sort organisms into Unicellular vs Multicellular.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'uni', label: { ml: 'ഏകകോശ ജീവികൾ', en: 'Unicellular' } }, { id: 'mul', label: { ml: 'ബഹുകോശ ജീവികൾ', en: 'Multicellular' } }],
          items: [
            { id: '1', label: { ml: 'അമീബ (Amoeba)', en: 'Amoeba' }, bucket: 'uni', color: 's' },
            { id: '2', label: { ml: 'പാരമീസിയം', en: 'Paramecium' }, bucket: 'uni', color: 'g' },
            { id: '3', label: { ml: 'യൂഗ്ലീന', en: 'Euglena' }, bucket: 'uni', color: 'y' },
            { id: '4', label: { ml: 'മനുഷ്യൻ', en: 'Human' }, bucket: 'mul', color: 'p' },
            { id: '5', label: { ml: 'മാവ് / സസ്യങ്ങൾ', en: 'Mango tree' }, bucket: 'mul', color: 'g' },
            { id: '6', label: { ml: 'ബാക്ടീരിയ', en: 'Bacteria' }, bucket: 'uni', color: 'w' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'കോശഭിത്തിയും ഹരിതകണവും ഉള്ളത് ഏത് കോശത്തിലാണ്?', en: 'Which cell contains BOTH a cell wall and chloroplasts?' },
        visual: { type: 'thumb', preset: 'cell' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'സസ്യകോശം (Plant cell)', en: 'Plant cell' }, { ml: 'ജന്തുക്കോശം (Animal cell)', en: 'Animal cell' }, { ml: 'ചുവന്ന രക്തകോശം', en: 'Red blood cell' }],
          answer: 0,
          explain: { ml: 'സസ്യകോശങ്ങൾക്ക് മാത്രമാണ് സെല്ലുലോസ് കോശഭിത്തിയും ഹരിതകണവുമുള്ളത്.', en: 'Animal cells lack both cell wall and chloroplasts.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'ജീവികളുടെ ഘടനാപരവും ജീവധർമ്മപരവുമായ അടിസ്ഥാനഘടകം?', en: 'Basic structural and functional unit of life?' }, options: [{ ml: 'കല (Tissue)', en: 'Tissue' }, { ml: 'കോശം (Cell)', en: 'Cell' }, { ml: 'അവയവം', en: 'Organ' }, { ml: 'രക്തം', en: 'Blood' }], answer: 1, explain: { ml: 'എല്ലാ ജീവികളും കോശങ്ങളാൽ നിർമ്മിതമാണ്.', en: 'Cells are the building blocks of life.' } },
    { q: { ml: '1665-ൽ കോർക്കിന്റെ കഷണത്തിൽ കോശം ആദ്യമായി കണ്ടെത്തിയ ശാസ്ത്രജ്ഞൻ?', en: 'Scientist who discovered cells in 1665?' }, options: [{ ml: 'റോബർട്ട് ഹുക്ക്', en: 'Robert Hooke' }, { ml: 'റോബർട്ട് ബ്രൗൺ', en: 'Robert Brown (Nucleus)' }, { ml: 'ലൂയി പാസ്റ്റർ', en: 'Louis Pasteur' }, { ml: 'ന്യൂട്ടൺ', en: 'Isaac Newton' }], answer: 0, explain: { ml: 'റോബർട്ട് ഹുക്ക് കോശവും റോബർട്ട് ബ്രൗൺ മർമ്മവും കണ്ടെത്തി.', en: 'Hooke discovered cells; Brown discovered the nucleus.' } },
    { q: { ml: 'സസ്യകോശത്തിന് ഉറപ്പും നിശ്ചിത ആകൃതിയും നൽകുന്ന പുറംപാളി?', en: 'Rigid outer layer giving plant cells fixed shape?' }, options: [{ ml: 'കോശഭിത്തി (Cell wall)', en: 'Cell wall' }, { ml: 'സൈറ്റോപ്ലാസം', en: 'Cytoplasm' }, { ml: 'മർമ്മം', en: 'Nucleus' }, { ml: 'ഫേനം', en: 'Vacuole' }], answer: 0, explain: { ml: 'സെല്ലുലോസ് കൊണ്ടാണ് കോശഭിത്തി നിർമ്മിച്ചിരിക്കുന്നത്.', en: 'Made of cellulose in plant cells.' } },
    { q: { ml: 'ചുവടെ പറയുന്നവയിൽ ഏകകോശ ജീവി ഏത്?', en: 'Which is a unicellular organism?' }, options: [{ ml: 'അമീബ (Amoeba)', en: 'Amoeba' }, { ml: 'തവള', en: 'Frog' }, { ml: 'ഉറുമ്പ്', en: 'Ant' }, { ml: 'നെൽച്ചെടി', en: 'Paddy' }], answer: 0, explain: { ml: 'ഒറ്റ കോശം കൊണ്ട് എല്ലാ ജീവപ്രവർത്തനങ്ങളും നിർവ്വഹിക്കുന്നു.', en: 'Amoeba carries out all life processes in one cell.' } },
    { q: { ml: 'കോശത്തെക്കുറിച്ച് പഠിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Instrument used to observe cells?' }, options: [{ ml: 'മൈക്രോസ്കോപ്പ്', en: 'Microscope' }, { ml: 'ടെലിസ്കോപ്പ്', en: 'Telescope' }, { ml: 'പെരിസ്കോപ്പ്', en: 'Periscope' }, { ml: 'ബാരോമീറ്റർ', en: 'Barometer' }], answer: 0, explain: { ml: 'സൂക്ഷ്മകോശങ്ങളെ വലുതാക്കി കാണാൻ മൈക്രോസ്കോപ്പ് വേണം.', en: 'Microscopes magnify microscopic cells.' } },
    { q: { ml: '‘കോശത്തിന്റെ പവർഹൗസ്’ എന്നറിയപ്പെടുന്നത്?', en: 'Called the powerhouse of the cell?' }, options: [{ ml: 'മൈറ്റോകോൺഡ്രിയ', en: 'Mitochondria' }, { ml: 'ഫേനം', en: 'Vacuole' }, { ml: 'കോശഭിത്തി', en: 'Cell wall' }, { ml: 'ഹരിതകം', en: 'Chlorophyll' }], answer: 0, explain: { ml: 'കോശശ്വസനത്തിലൂടെ ഊർജം ഉൽപാദിപ്പിക്കുന്നു.', en: 'Generates ATP energy.' } },
    { q: { ml: 'ജലവും ലവണങ്ങളും സംഭരിക്കാൻ സസ്യകോശത്തിൽ കാണപ്പെടുന്ന വലിയ അറ?', en: 'Large storage sac found in mature plant cells?' }, options: [{ ml: 'ഫേനം (Vacuole)', en: 'Central vacuole' }, { ml: 'മർമ്മം', en: 'Nucleus' }, { ml: 'ഹരിതകണം', en: 'Chloroplast' }, { ml: 'റൈബോസോം', en: 'Ribosome' }], answer: 0, explain: { ml: 'ജന്തുക്കോശങ്ങളിൽ ഫേനം ചെറുതോ ഇല്ലാത്തതോ ആണ്.', en: 'Plant cells have one large central vacuole.' } },
    { q: { ml: 'മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ കോശമായി അറിയപ്പെടുന്നത്?', en: 'Largest cell in the human body?' }, options: [{ ml: 'അണ്ഡകോശം (Ovum)', en: 'Ovum (Egg cell)' }, { ml: 'RBC', en: 'RBC' }, { ml: 'WBC', en: 'WBC' }, { ml: 'ത്വക്ക് കോശം', en: 'Skin cell' }], answer: 0, explain: { ml: 'ഏറ്റവും നീളമുള്ളത് നാഡീകോശവും (Neuron) ഏറ്റവും വലുത് അണ്ഡകോശവുമാണ്.', en: 'Ovum is largest; neuron is longest.' } }
  ]
};
