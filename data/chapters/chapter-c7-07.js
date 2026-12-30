export default {
  id: 'c7-07',
  num: 'C7·7',
  simId: 'eco',
  title: { ml: 'രക്തപര്യയനം, വിസർജനം, നാഡീയ ഏകോപനം', en: 'Circulation, Excretion & Nerves' },
  modes: {
    easy: [
      {
        ask: { ml: 'രക്തത്തിലെ 4 പ്രധാന ഘടകങ്ങളും (SCERT VII Unit 7) ധർമ്മങ്ങളും യോജിപ്പിക്കൂ.', en: 'Match the 4 components of human blood to their jobs.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'b1', label: { ml: 'ദ്രാവകഭാഗം (Liquid)', en: 'Fluid matrix' }, accepts: 'plasma' },
            { id: 'b2', label: { ml: 'O₂ വഹിക്കുന്നത്', en: 'Transports O₂' }, accepts: 'rbc' },
            { id: 'b3', label: { ml: 'രോഗപ്രതിരോധം', en: 'Fights infection' }, accepts: 'wbc' },
            { id: 'b4', label: { ml: 'രക്തം കട്ടപിടിക്കൽ', en: 'Clotting' }, accepts: 'plt' }
          ],
          tiles: [
            { id: 'plt', label: { ml: 'പ്ലേറ്റ്‌ലെറ്റ് (Platelets)', en: 'Platelets' }, color: 'p' },
            { id: 'plasma', label: { ml: 'പ്ലാസ്മ (Plasma)', en: 'Plasma' }, color: 'y' },
            { id: 'wbc', label: { ml: 'വെളുത്ത രക്തകോശം (WBC)', en: 'WBC' }, color: 'w' },
            { id: 'rbc', label: { ml: 'ചുവന്ന രക്തകോശം (RBC)', en: 'RBC' }, color: 'p' }
          ]
        },
        examTip: { ml: 'മനുഷ്യന്റെ ഹൃദയമിടിപ്പ് ശരാശരി 72 തവണ/മിനിറ്റ്! വൃക്കകൾ രക്തത്തിലെ മാലിന്യങ്ങൾ മൂത്രമായി അരിച്ചുകളയുന്നു.', en: 'Avg heartbeat: 72 bpm | Human heart: 4 chambers | Main excretory organ: Kidneys.' }
      }
    ],
    try: [
      {
        ask: { ml: 'മനുഷ്യശരീരത്തിലെ പ്രധാന വിസർജനാവയവങ്ങളുടെ ധർമ്മങ്ങൾ ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Step through the excretory organs listed in SCERT VII Unit 7.' },
        visual: {
          type: 'flow', title: { ml: 'വിസർജനാവയവങ്ങൾ (Excretion)', en: 'Excretory Organs' },
          steps: [
            { badge: 'Kidney', label: { ml: 'വൃക്കകൾ (Kidneys)', en: 'Kidneys' }, detail: { ml: 'യൂറിയയും അധിക ജല/ലവണങ്ങളും മൂത്രമായി അരിച്ചുകളയുന്നു', en: 'Filters blood to remove urea as urine' } },
            { badge: 'Lungs', label: { ml: 'ശ്വാസകോശം (Lungs)', en: 'Lungs' }, detail: { ml: 'കാർബൺ ഡൈഓക്സൈഡും നീരാവിയും പുറന്തള്ളുന്നു', en: 'Expels CO₂ and water vapour' } },
            { badge: 'Skin', label: { ml: 'ത്വക്ക് (Skin)', en: 'Skin' }, detail: { ml: 'വിയർപ്പിലൂടെ ജലവും ലവണങ്ങളും പുറത്തുകളയുന്നു', en: 'Excretes water & salts via sweat' } },
            { badge: 'Liver', label: { ml: 'കരൾ (Liver)', en: 'Liver' }, detail: { ml: 'വിഷവസ്തുക്കളെ യൂറിയ ആക്കി നിർവീര്യമാക്കുന്നു', en: 'Converts toxic ammonia to urea' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'അവയവങ്ങളെ രക്തപര്യയന വ്യവസ്ഥ vs വിസർജന വ്യവസ്ഥ ആയി തരംതിരിക്കൂ.', en: 'Sort organs into Circulatory vs Excretory systems.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'circ', label: { ml: 'രക്തപര്യയനം', en: 'Circulatory' } }, { id: 'exc', label: { ml: 'വിസർജനം', en: 'Excretory' } }],
          items: [
            { id: '1', label: { ml: 'ഹൃദയം (Heart)', en: 'Heart' }, bucket: 'circ', color: 'p' },
            { id: '2', label: { ml: 'വൃക്കകൾ (Kidneys)', en: 'Kidneys' }, bucket: 'exc', color: 's' },
            { id: '3', label: { ml: 'ധമനികൾ / സിരകൾ', en: 'Arteries / Veins' }, bucket: 'circ', color: 'p' },
            { id: '4', label: { ml: 'മൂത്രാശയം (Bladder)', en: 'Urinary bladder' }, bucket: 'exc', color: 'y' },
            { id: '5', label: { ml: 'പ്ലാസ്മ / RBC', en: 'Plasma / RBC' }, bucket: 'circ', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ഹൃദയമിടിപ്പ് കേൾക്കാൻ ഡോക്ടർമാർ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Instrument doctors use to listen to heartbeat?' },
        visual: { type: 'thumb', preset: 'heart' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'സ്റ്റെതസ്കോപ്പ് (Stethoscope)', en: 'Stethoscope' }, { ml: 'സ്ഫിഗ്മോമാനോമീറ്റർ', en: 'Sphygmomanometer' }, { ml: 'ഹൈഗ്രോമീറ്റർ', en: 'Hygrometer' }],
          answer: 0,
          explain: { ml: 'സ്റ്റെതസ്കോപ്പ് ഹൃദയമിടിപ്പും ശ്വാസകോശ ശബ്ദവും വ്യക്തമായി കേൾപ്പിക്കുന്നു.', en: 'Invented by René Laennec.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'വിശ്രമാവസ്ഥയിൽ ഒരു മിനിറ്റിൽ ശരാശരി എത്ര തവണയാണ് മനുഷ്യഹൃദയം മിടിക്കുന്നത്?', en: 'Average resting heartbeat per minute in adults?' }, options: [{ ml: '72', en: '72' }, { ml: '40', en: '40' }, { ml: '120', en: '120' }, { ml: '98', en: '98' }], answer: 0, explain: { ml: 'മിനിറ്റിൽ ഏകദേശം 70–72 തവണ.', en: 'Matches the radial pulse rate.' } },
    { q: { ml: 'രക്തം കട്ടപിടിക്കാൻ സഹായിക്കുന്ന രക്തഘടകം?', en: 'Blood cells responsible for clotting?' }, options: [{ ml: 'പ്ലേറ്റ്‌ലെറ്റുകൾ', en: 'Platelets' }, { ml: 'RBC', en: 'RBC' }, { ml: 'WBC', en: 'WBC' }, { ml: 'പ്ലാസ്മ', en: 'Plasma' }], answer: 0, explain: { ml: 'മുറിവിൽ നിന്ന് രക്തനഷ്ടം തടയുന്നു.', en: 'Platelets form blood clots.' } },
    { q: { ml: 'രക്തത്തിന്റെ ദ്രാവകഭാഗം (ഇളം മഞ്ഞ നിറം)?', en: 'Pale-yellow liquid portion of blood?' }, options: [{ ml: 'പ്ലാസ്മ (Plasma)', en: 'Plasma' }, { ml: 'പിത്തരസം', en: 'Bile' }, { ml: 'യൂറിയ', en: 'Urea' }, { ml: 'ഹീമോഗ്ലോബിൻ', en: 'Haemoglobin' }], answer: 0, explain: { ml: 'ഗ്ലൂക്കോസ്, ലവണങ്ങൾ തുടങ്ങിയവ കോശങ്ങളിലെത്തിക്കുന്നു.', en: 'Transports glucose, hormones & wastes.' } },
    { q: { ml: 'മനുഷ്യശരീരത്തിലെ പ്രധാന അരിപ്പ (Filter) പോലെ പ്രവർത്തിക്കുന്ന വിസർജനാവയവം?', en: 'Bean-shaped organs acting as blood filters?' }, options: [{ ml: 'വൃക്കകൾ (Kidneys)', en: 'Kidneys' }, { ml: 'ഹൃദയം', en: 'Heart' }, { ml: 'ആമാശയം', en: 'Stomach' }, { ml: 'ശ്വാസകോശം', en: 'Lungs' }], answer: 0, explain: { ml: 'SCERT VII Unit 7: രക്തത്തിലെ മാലിന്യങ്ങളെ മൂത്രമായി പുറന്തള്ളുന്നു.', en: 'Maintain water-salt balance and remove urea.' } },
    { q: { ml: 'മനുഷ്യഹൃദയത്തിന് എത്ര അറകളാണുള്ളത്?', en: 'How many chambers does the human heart have?' }, options: [{ ml: '4', en: '4' }, { ml: '2', en: '2' }, { ml: '3', en: '3' }, { ml: '6', en: '6' }], answer: 0, explain: { ml: '2 ആട്രിയങ്ങളും 2 വെൻട്രിക്കിളുകളും.', en: '2 atria and 2 ventricles.' } },
    { q: { ml: 'ഹൃദയത്തിൽ നിന്ന് ശുദ്ധരക്തം ശരീരത്തിന്റെ വിവിധ ഭാഗങ്ങളിലേക്ക് കൊണ്ടുപോകുന്നത്?', en: 'Blood vessels carrying blood AWAY from the heart?' }, options: [{ ml: 'ധമനികൾ (Arteries)', en: 'Arteries' }, { ml: 'സിരകൾ (Veins)', en: 'Veins' }, { ml: 'ലോമികകൾ', en: 'Capillaries' }, { ml: 'നാഡികൾ', en: 'Nerves' }], answer: 0, explain: { ml: 'തിരികെ കൊണ്ടുവരുന്നവ സിരകൾ (Veins).', en: 'Arteries carry blood out; veins return blood.' } },
    { q: { ml: 'രക്തത്തിന് ചുവപ്പുനിറം നൽകുകയും ഓക്സിജൻ വഹിക്കുകയും ചെയ്യുന്ന വർണ്ണകം?', en: 'Red pigment carrying oxygen in RBCs?' }, options: [{ ml: 'ഹീമോഗ്ലോബിൻ', en: 'Haemoglobin' }, { ml: 'ഹരിതകം', en: 'Chlorophyll' }, { ml: 'മെലാനിൻ', en: 'Melanin' }, { ml: 'ബിലിറൂബിൻ', en: 'Bilirubin' }], answer: 0, explain: { ml: 'ഇരുമ്പ് അടങ്ങിയ പ്രോട്ടീനാണ് ഹീമോഗ്ലോബിൻ.', en: 'Iron-rich oxygen carrier.' } },
    { q: { ml: 'ശരീരത്തിലെ സന്ദേശങ്ങൾ കൈമാറാനും ഏകോപിപ്പിക്കാനും സഹായിക്കുന്ന വ്യവസ്ഥ?', en: 'System coordinating signals throughout the body?' }, options: [{ ml: 'നാഡീവ്യവസ്ഥ (Nervous system)', en: 'Nervous system' }, { ml: 'ദഹനവ്യവസ്ഥ', en: 'Digestive system' }, { ml: 'അസ്ഥിവ്യവസ്ഥ', en: 'Skeletal system' }, { ml: 'വിസർജനവ്യവസ്ഥ', en: 'Excretory system' }], answer: 0, explain: { ml: 'തലച്ചോറ്, സുഷുമ്ന, നാഡികൾ എന്നിവ ഉൾപ്പെടുന്നു.', en: 'Includes brain, spinal cord, and nerves.' } }
  ]
};
