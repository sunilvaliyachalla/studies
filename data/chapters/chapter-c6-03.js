export default {
  id: 'c6-03',
  num: 'C6·3',
  simId: 'eco',
  title: { ml: 'നിവർന്നുനിൽക്കാം', en: 'Skeleton, Muscles & Joints' },
  modes: {
    easy: [
      {
        ask: { ml: 'മനുഷ്യശരീരത്തിലെ പ്രധാന അസ്ഥിസന്ധികൾ (SCERT VI Unit 3) സ്ഥാനവുമായി ചേർക്കൂ.', en: 'Match human joints to where they are found.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'j1', label: { ml: 'തോളും ഇടുപ്പും', en: 'Shoulder & Hip' }, accepts: 'ball' },
            { id: 'j2', label: { ml: 'കൈമുട്ടും കാൽമുട്ടും', en: 'Elbow & Knee' }, accepts: 'hinge' },
            { id: 'j3', label: { ml: 'കഴുത്ത് (Neck)', en: 'Neck' }, accepts: 'pivot' },
            { id: 'j4', label: { ml: 'തലയോട്ടി (Skull)', en: 'Skull' }, accepts: 'fix' }
          ],
          tiles: [
            { id: 'hinge', label: { ml: 'വിജാഗിരി സന്ധി (Hinge)', en: 'Hinge joint' }, color: 's' },
            { id: 'fix', label: { ml: 'അചലസന്ധി (Immovable)', en: 'Fixed joint' }, color: 'w' },
            { id: 'ball', label: { ml: 'ഗോളരസന്ധി (Ball & Socket)', en: 'Ball & socket' }, color: 'y' },
            { id: 'pivot', label: { ml: 'കീലസന്ധി (Pivot)', en: 'Pivot joint' }, color: 'g' }
          ]
        },
        examTip: { ml: 'പ്രായപൂർത്തിയായ മനുഷ്യരിൽ 206 അസ്ഥികൾ! ചെവിക്കുടയിലും മൂക്കിന്റെ അഗ്രത്തിലും തരുണാസ്ഥി (Cartilage) ഉണ്ട്.', en: 'Adults have 206 bones. Ear lobe & nose tip are made of flexible cartilage.' }
      }
    ],
    try: [
      {
        ask: { ml: 'അസ്ഥിഒടിവിന്റെ തരങ്ങളും പ്രഥമശുശ്രൂഷയും ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Step through fracture types and X-ray diagnosis.' },
        visual: {
          type: 'flow', title: { ml: 'അസ്ഥിഭംഗവും സംരക്ഷണവും', en: 'Fractures & Care' },
          steps: [
            { badge: 'Simple', label: { ml: 'ലഘു ഒടിവ്', en: 'Simple Fracture' }, detail: { ml: 'അസ്ഥി ഒടിയുന്നു, പക്ഷേ ത്വക്കിൽ മുറിവുണ്ടാകുന്നില്ല', en: 'Bone breaks without piercing skin' } },
            { badge: 'Compound', label: { ml: 'സങ്കീർണ്ണ ഒടിവ്', en: 'Compound Fracture' }, detail: { ml: 'ഒടിഞ്ഞ അസ്ഥി ത്വക്ക് തുളച്ച് പുറത്തുവരുന്നു — അണുബാധാ സാധ്യത കൂടുതൽ', en: 'Bone pierces skin — higher infection risk' } },
            { badge: 'Scan', label: { ml: 'X-Ray', en: 'X-Ray Imaging' }, detail: { ml: 'അസ്ഥികളിലെ ഒടിവ് കൃത്യമായി കാണാൻ ഉപയോഗിക്കുന്നു', en: 'Reveals internal bone fractures clearly' } },
            { badge: 'Aid', label: { ml: 'സ്പ്ലിന്റ്', en: 'Splint First Aid' }, detail: { ml: 'ഒടിഞ്ഞ ഭാഗം അനക്കാതെ കെട്ടിവച്ച് ആശുപത്രിയിൽ എത്തിക്കുക', en: 'Immobilize limb before moving patient' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'അവയവങ്ങളെ കാഠിന്യമുള്ള അസ്ഥി vs മൃദുവായ തരുണാസ്ഥി (Cartilage) ആയി തരംതിരിക്കൂ.', en: 'Sort parts into Hard Bone vs Flexible Cartilage.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'b', label: { ml: 'അസ്ഥി (Bone)', en: 'Bone' } }, { id: 'c', label: { ml: 'തരുണാസ്ഥി (Cartilage)', en: 'Cartilage' } }],
          items: [
            { id: '1', label: { ml: 'തുടയെല്ല് (Femur)', en: 'Femur' }, bucket: 'b', color: 'y' },
            { id: '2', label: { ml: 'ചെവിക്കുട (Ear lobe)', en: 'Ear lobe' }, bucket: 'c', color: 's' },
            { id: '3', label: { ml: 'മൂക്കിന്റെ അഗ്രം', en: 'Tip of nose' }, bucket: 'c', color: 'g' },
            { id: '4', label: { ml: 'വാരിയെല്ല് (Ribs)', en: 'Rib cage' }, bucket: 'b', color: 'w' },
            { id: '5', label: { ml: 'നട്ടെല്ല് (Vertebrae)', en: 'Backbone' }, bucket: 'b', color: 'p' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ഹൃദയത്തെയും ശ്വാസകോശത്തെയും സംരക്ഷിക്കുന്ന അസ്ഥിക്കൂടഭാഗം ഏതാണ്?', en: 'Which skeletal structure protects the heart and lungs?' },
        visual: { type: 'thumb', preset: 'skeleton' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'വാരിയെല്ലുകൂട് (Rib cage)', en: 'Rib cage' }, { ml: 'തലയോട്ടി (Skull)', en: 'Skull (Brain)' }, { ml: 'തുടയെല്ല് (Femur)', en: 'Femur' }],
          answer: 0,
          explain: { ml: 'വാരിയെല്ലുകൂട് ഹൃദയത്തെയും ശ്വാസകോശത്തെയും സംരക്ഷിക്കുന്നു; തലയോട്ടി തലച്ചോറിനെയും.', en: 'Rib cage shields heart & lungs; skull shields brain.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'പ്രായപൂർത്തിയായ മനുഷ്യശരീരത്തിൽ ആകെ എത്ര അസ്ഥികളുണ്ട്?', en: 'Total bones in an adult human body?' }, options: [{ ml: '106', en: '106' }, { ml: '206', en: '206' }, { ml: '306', en: '306' }, { ml: '180', en: '180' }], answer: 1, explain: { ml: 'കുട്ടികളിൽ ~300 അസ്ഥികളുണ്ടാകും; വളരുമ്പോൾ പലതും യോജിച്ച് 206 ആകുന്നു.', en: 'Adults have 206 fused bones.' } },
    { q: { ml: 'മനുഷ്യശരീരത്തിലെ ഏറ്റവും നീളമുള്ളതും ബലമുള്ളതുമായ അസ്ഥി?', en: 'Longest and strongest bone in the human body?' }, options: [{ ml: 'തുടയെല്ല് (Femur)', en: 'Femur (thigh bone)' }, { ml: 'കൈയെല്ല്', en: 'Humerus' }, { ml: 'വാരിയെല്ല്', en: 'Rib' }, { ml: 'കണങ്കാൽ എല്ല്', en: 'Tibia' }], answer: 0, explain: { ml: 'തുടയെല്ല് (Femur) ആണ് ഏറ്റവും നീളമുള്ള അസ്ഥി.', en: 'Femur is the longest bone.' } },
    { q: { ml: 'എല്ലാ ദിശകളിലേക്കും ചലിപ്പിക്കാൻ കഴിയുന്ന സന്ധി?', en: 'Joint permitting movement in all directions?' }, options: [{ ml: 'വിജാഗിരി സന്ധി', en: 'Hinge joint' }, { ml: 'ഗോളരസന്ധി (Ball & Socket)', en: 'Ball & socket joint' }, { ml: 'അചലസന്ധി', en: 'Fixed joint' }, { ml: 'കീലസന്ധി', en: 'Pivot joint' }], answer: 1, explain: { ml: 'തോളിലും ഇടുപ്പിലുമാണ് ഗോളരസന്ധി ഉള്ളത്.', en: 'Shoulder and hip joints are ball & socket.' } },
    { q: { ml: 'ഒരു ദിശയിലേക്ക് മാത്രം (വാതിൽപോലെ) ചലിക്കുന്ന സന്ധി?', en: 'Joint that moves like a door hinge in one plane?' }, options: [{ ml: 'വിജാഗിരി സന്ധി (Hinge)', en: 'Hinge joint (Elbow/Knee)' }, { ml: 'ഗോളരസന്ധി', en: 'Ball & socket' }, { ml: 'കീലസന്ധി', en: 'Pivot' }, { ml: 'അചലസന്ധി', en: 'Fixed' }], answer: 0, explain: { ml: 'കൈമുട്ടിലും കാൽമുട്ടിലുമാണ് വിജാഗിരി സന്ധി.', en: 'Elbows and knees are hinge joints.' } },
    { q: { ml: 'അസ്ഥിഒടിഞ്ഞാൽ ചികിത്സയ്ക്കും രോഗനിർണ്ണയത്തിനും ഉപയോഗിക്കുന്ന കിരണങ്ങൾ?', en: 'Rays used to image bone fractures?' }, options: [{ ml: 'X-Ray', en: 'X-Rays' }, { ml: 'UV കിരണം', en: 'UV rays' }, { ml: 'ശബ്ദതരംഗം', en: 'Sound waves' }, { ml: 'ഇൻഫ്രാറെഡ്', en: 'Infrared' }], answer: 0, explain: { ml: 'എക്സ്-റേ അസ്ഥികളിലൂടെ കടക്കാത്തതിനാൽ തെളിഞ്ഞ ചിത്രം ലഭിക്കുന്നു.', en: 'Bones absorb X-rays to form clear radiographs.' } },
    { q: { ml: 'ചെവിക്കുടയുടെയും മൂക്കിന്റെ അഗ്രത്തിന്റെയും ഘടന?', en: 'Ear lobe and nose tip are composed of?' }, options: [{ ml: 'തരുണാസ്ഥി (Cartilage)', en: 'Cartilage' }, { ml: 'കട്ടിയുള്ള അസ്ഥി', en: 'Compact bone' }, { ml: 'കൊഴുപ്പ് മാത്രം', en: 'Pure fat' }, { ml: 'ഇനാമൽ', en: 'Enamel' }], answer: 0, explain: { ml: 'വളയ്ക്കാവുന്ന മൃദുവായ അസ്ഥിയാണ് തരുണാസ്ഥി.', en: 'Cartilage provides flexible support.' } },
    { q: { ml: 'തലച്ചോറിനെ സംരക്ഷിക്കുന്ന അസ്ഥിഭാഗം?', en: 'Part protecting the brain?' }, options: [{ ml: 'തലയോട്ടി (Skull)', en: 'Skull' }, { ml: 'വാരിയെല്ല്', en: 'Rib cage' }, { ml: 'കൈയെല്ല്', en: 'Humerus' }, { ml: 'ഇടുപ്പെല്ല്', en: 'Pelvis' }], answer: 0, explain: { ml: 'തലയോട്ടിയിലെ സന്ധികൾ അചലസന്ധികളാണ് (കീഴ്ത്താടി ഒഴികെ).', en: 'Skull bones meet at immovable joints except the lower jaw.' } },
    { q: { ml: 'ചലനത്തിന് അസ്ഥികൾക്കൊപ്പം പ്രവർത്തിക്കുന്ന കലകൾ?', en: 'Tissues contracting and relaxing to move bones?' }, options: [{ ml: 'പേശികൾ (Muscles)', en: 'Muscles' }, { ml: 'രക്തം', en: 'Blood' }, { ml: 'കൊഴുപ്പ്', en: 'Fat' }, { ml: 'നഖം', en: 'Nails' }], answer: 0, explain: { ml: 'പേശികൾ ജോഡികളായാണ് പ്രവർത്തിക്കുന്നത് (ഒന്ന് ചുരുങ്ങുമ്പോൾ മറ്റൊന്ന് വികസിക്കും).', en: 'Muscles work in antagonistic pairs.' } }
  ]
};
