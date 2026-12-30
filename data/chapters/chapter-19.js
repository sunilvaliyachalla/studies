export default {
  id: 'ch19',
  num: '19',
  simId: 'light',
  title: { ml: 'പ്രകാശം, കാഴ്ച, മലിനീകരണം', en: 'Light, Vision & Light Pollution' },
  modes: {
    easy: [
      {
        ask: { ml: 'പ്രകാശ പ്രതിഭാസങ്ങളും കാരണങ്ങളും ഡാഷ് ബോക്സിൽ യോജിപ്പിക്കൂ.', en: 'Match key optical phenomena to their textbook causes.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'l1', label: { ml: 'മഴവില്ല് (VIBGYOR)', en: 'Rainbow' }, accepts: 'disp' },
            { id: 'l2', label: { ml: 'ആകാശത്തിന്റെ നീലനിറം', en: 'Blue Sky' }, accepts: 'scat' },
            { id: 'l3', label: { ml: 'ഒപ്റ്റിക്കൽ ഫൈബർ / മരീചിക', en: 'Optical Fiber / Mirage' }, accepts: 'tir' },
            { id: 'l4', label: { ml: 'കപ്പൽ പെരിസ്കോപ്പ് / കണ്ണാടി', en: 'Plane Mirror / Periscope' }, accepts: 'ref' }
          ],
          tiles: [
            { id: 'ref', label: { ml: 'പ്രതിപതനം (Reflection)', en: 'Reflection' }, color: 'w' },
            { id: 'scat', label: { ml: 'പ്രകാശ വിസരണം (Scattering)', en: 'Rayleigh Scattering' }, color: 's' },
            { id: 'disp', label: { ml: 'പ്രകീർണനം (Dispersion)', en: 'Dispersion' }, color: 'y' },
            { id: 'tir', label: { ml: 'പൂർണ്ണ ആന്തരിക പ്രതിപതനം', en: 'Total Internal Reflection' }, color: 'g' }
          ]
        },
        examTip: { ml: 'ഹ്രസ്വദൃഷ്ടി (Myopia) → കോൺകേവ് ലെൻസ്! ദീർഘദൃഷ്ടി (Hypermetropia) → കോൺവെക്സ് ലെൻസ്! വ്യക്തമായ കാഴ്ചയ്ക്കുള്ള കുറഞ്ഞ ദൂരം: 25 cm.', en: 'Myopia → Concave | Hypermetropia → Convex | Least distance of distinct vision = 25 cm.' }
      }
    ],
    try: [
      {
        ask: { ml: 'Reflect / Refract സ്വിച്ച് മാറ്റി പതനകോൺ (∠i) ക്രമീകരിച്ച് കിരണത്തിന്റെ പാത നിരീക്ഷിക്കൂ.', en: 'Switch between Reflection and Refraction and drag ∠i.' },
        visual: { type: 'sim', simId: 'light' },
        bullets: [
          { ml: 'പ്രതിപതന നിയമം: പതനകോൺ = പ്രതിപതനകോൺ (∠i = ∠r).', en: 'Reflection: ∠i = ∠r always!' },
          { ml: 'പ്രകാശ മലിനീകരണം (Light Pollution): അമിത കൃത്രിമ പ്രകാശം നക്ഷത്രനിരീക്ഷണത്തെയും ജൈവഘടികാരത്തെയും (പക്ഷികൾ/കടലാമകൾ) ബാധിക്കുന്നു.', en: 'Excess artificial night lighting disrupts circadian rhythms, birds, turtles & astronomy.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'കാഴ്ചാ വൈകല്യങ്ങളും ഉപയോഗിക്കേണ്ട ലെൻസുകളും / ദർപ്പണങ്ങളും വേർതിരിക്കൂ.', en: 'Sort uses into Concave vs Convex mirrors/lenses.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'ccv', label: { ml: 'കോൺകേവ് (Concave)', en: 'Concave' } }, { id: 'cvx', label: { ml: 'കോൺവെക്സ് (Convex)', en: 'Convex' } }],
          items: [
            { id: '1', label: { ml: 'ഹ്രസ്വദൃഷ്ടി ലെൻസ് (Myopia)', en: 'Myopia lens' }, bucket: 'ccv', color: 's' },
            { id: '2', label: { ml: 'ദീർഘദൃഷ്ടി ലെൻസ് (Hypermetropia)', en: 'Hypermetropia lens' }, bucket: 'cvx', color: 'y' },
            { id: '3', label: { ml: 'വാഹന റിയർവ്യൂ മിറർ', en: 'Rear-view mirror' }, bucket: 'cvx', color: 'g' },
            { id: '4', label: { ml: 'ദന്തഡോക്ടർ / ഷേവിംഗ് മിറർ', en: 'Dentist / Shaving mirror' }, bucket: 'ccv', color: 'p' },
            { id: '5', label: { ml: 'മൈക്രോസ്കോപ്പ് / മനുഷ്യക്കണ്ണ്', en: 'Human eye lens' }, bucket: 'cvx', color: 'y' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'പ്രകാശം ഒരു പ്രിസത്തിലൂടെ കടക്കുമ്പോൾ ഏറ്റവും കുറവ് വ്യതിയാനം സംഭവിക്കുന്ന നിറം?', en: 'Which colour bends (deviates) the LEAST through a glass prism?' },
        visual: { type: 'thumb', preset: 'light' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'ചുവപ്പ് (Red — ഉയർന്ന തരംഗദൈർഘ്യം)', en: 'Red (longest wavelength)' }, { ml: 'വയലറ്റ് (Violet)', en: 'Violet' }, { ml: 'നീല (Blue)', en: 'Blue' }],
          answer: 0,
          explain: { ml: 'ചുവപ്പിന് തരംഗദൈർഘ്യം കൂടുതലായതിനാൽ വ്യതിയാനവും വിസരണവും കുറവാണ് (അപായസൂചനകൾ ചുവപ്പാണ്!).', en: 'Red has the longest wavelength, so it bends & scatters least.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'വാഹനങ്ങളിലെ റിയർ-വ്യൂ മിററായി ഉപയോഗിക്കുന്നത് (SCERT VII Unit 4)?', en: 'Mirror used as rear-view mirror in vehicles?' }, options: [{ ml: 'സമതല ദർപ്പണം', en: 'Plane mirror' }, { ml: 'കോൺകേവ് ദർപ്പണം', en: 'Concave mirror' }, { ml: 'കോൺവെക്സ് ദർപ്പണം', en: 'Convex mirror' }, { ml: 'സിലിണ്ട്രിക്കൽ', en: 'Cylindrical' }], answer: 2, explain: { ml: 'വിശാലമായ കാഴ്ചാപരിധിയും നിവർന്ന ചെറിയ പ്രതിബിംബവും നൽകുന്നു.', en: 'Gives wide field of view and upright diminished image.' } },
    { q: { ml: 'ഹ്രസ്വദൃഷ്ടി (Myopia) പരിഹരിക്കാൻ ഉപയോഗിക്കുന്ന ലെൻസ്?', en: 'Lens used to correct Myopia (short-sightedness)?' }, options: [{ ml: 'കോൺവെക്സ് ലെൻസ്', en: 'Convex lens' }, { ml: 'കോൺകേവ് ലെൻസ്', en: 'Concave lens' }, { ml: 'പ്ലെയിൻ ഗ്ലാസ്', en: 'Plain glass' }, { ml: 'പ്രിസം', en: 'Prism' }], answer: 1, explain: { ml: 'പ്രതിബിംബം റെറ്റിനയ്ക്ക് മുന്നിൽ വീഴുന്നതിനാൽ വിവ്രജന (Concave) ലെൻസ് ഉപയോഗിക്കുന്നു.', en: 'Diverging concave lens shifts image back onto retina.' } },
    { q: { ml: 'സൂര്യോദയത്തിലും അസ്തമയത്തിലും ആകാശം ചുവപ്പായി കാണാൻ കാരണം?', en: 'Red sky at sunrise and sunset is caused by?' }, options: [{ ml: 'പ്രതിപതനം', en: 'Reflection' }, { ml: 'അപവർത്തനം', en: 'Refraction' }, { ml: 'പ്രകാശ വിസരണം (Scattering)', en: 'Scattering' }, { ml: 'ഡിഫ്രാക്ഷൻ', en: 'Diffraction' }], answer: 2, explain: { ml: 'നീലനിറം വിസരണം സംഭവിച്ച് നഷ്ടപ്പെടുകയും ചുവപ്പ് കണ്ണിലെത്തുകയും ചെയ്യുന്നു.', en: 'Shorter blue wavelengths scatter away; longer red reaches us.' } },
    { q: { ml: 'ഒരു പ്രകാശരശ്മി 35° പതനകോണിൽ സമതല ദർപ്പണത്തിൽ പതിച്ചാൽ പ്രതിപതനകോൺ എത്ര?', en: 'If angle of incidence is 35°, angle of reflection is?' }, options: [{ ml: '35°', en: '35°' }, { ml: '55°', en: '55°' }, { ml: '70°', en: '70°' }, { ml: '90°', en: '90°' }], answer: 0, explain: { ml: '∠i = ∠r = 35°.', en: 'Angle of reflection always equals angle of incidence.' } },
    { q: { ml: 'അനാവശ്യവും അമിതവുമായ രാത്രി കൃത്രിമ പ്രകാശം സൃഷ്ടിക്കുന്ന പ്രശ്നം?', en: 'Excessive, misdirected artificial night lighting is called?' }, options: [{ ml: 'പ്രകാശ മലിനീകരണം (Light Pollution)', en: 'Light pollution' }, { ml: 'പ്രകീർണനം', en: 'Dispersion' }, { ml: 'വിസരണം', en: 'Scattering' }, { ml: 'അപവർത്തനം', en: 'Refraction' }], answer: 0, explain: { ml: 'അനാവശ്യ വിളക്കുകൾ ഷീൽഡ് ചെയ്ത് ഊർജവും നക്ഷത്രാകാശവും സംരക്ഷിക്കാം.', en: 'Shielded outdoor lamps cut skyglow, energy waste & ecological harm.' } }
  ]
};
