export default {
  id: 'ch13',
  num: '13',
  simId: 'wave',
  title: { ml: 'തരംഗചലനവും ശബ്ദവും', en: 'Wave Motion & Sound' },
  modes: {
    easy: [
      {
        ask: { ml: 'ശബ്ദ ആവൃത്തി പരിധികൾ ശരിയായ ബോക്സിൽ ചേർക്കൂ.', en: 'Assemble the three sound frequency bands.' },
        visual: {
          type: 'tiles', cols: 3,
          slots: [
            { id: 'w1', label: { ml: '< 20 Hz', en: '< 20 Hz' }, accepts: 'inf' },
            { id: 'w2', label: { ml: '20 Hz – 20 kHz', en: '20 Hz – 20 kHz' }, accepts: 'aud' },
            { id: 'w3', label: { ml: '> 20,000 Hz', en: '> 20 kHz' }, accepts: 'ult' }
          ],
          tiles: [
            { id: 'ult', label: { ml: 'അൾട്രാസൗണ്ട് (Bats/SONAR)', en: 'Ultrasonic' }, color: 's' },
            { id: 'inf', label: { ml: 'ഇൻഫ്രാസോണിക് (Earthquake)', en: 'Infrasonic' }, color: 'p' },
            { id: 'aud', label: { ml: 'ശ്രവണപരിധി (Audible)', en: 'Audible' }, color: 'g' }
          ]
        },
        examTip: { ml: 'പ്രതിധ്വനി (Echo) കേൾക്കാൻ കുറഞ്ഞത് 17 m (കൃത്യമായി ~17.2 m) അകലം വേണം!', en: 'Minimum distance for echo in air (~20°C): 17 m (17.2 m).' }
      }
    ],
    try: [
      {
        ask: { ml: 'ആവൃത്തിയും (f) ആയതിയും (Amplitude) മാറ്റി തരംഗദൈർഘ്യം λ = v/f നിരീക്ഷിക്കൂ.', en: 'Adjust frequency & amplitude to watch wavelength, pitch, and loudness change.' },
        visual: { type: 'sim', simId: 'wave' },
        bullets: [
          { ml: 'സ്ഥായി (Pitch) ∝ ആവൃത്തി (Frequency). ഉച്ചത (Loudness) ∝ ആയതി² (Amp²).', en: 'Pitch depends on Frequency; Loudness depends on Amplitude².' },
          { ml: 'വായുവിൽ ശബ്ദവേഗം ≈ 340 m/s. ശൂന്യതയിൽ (Vacuum) ശബ്ദം സഞ്ചരിക്കില്ല!', en: 'Sound CANNOT travel through a vacuum (it is a mechanical longitudinal wave).' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'തരംഗങ്ങളെ അനുപ്രസ്ഥ തരംഗം (Transverse) vs അനുദൈർഘ്യ തരംഗം (Longitudinal) ആയി വേർതിരിക്കൂ.', en: 'Classify waves as Transverse vs Longitudinal.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'tr', label: { ml: 'അനുപ്രസ്ഥ (Transverse)', en: 'Transverse' } }, { id: 'lo', label: { ml: 'അനുദൈർഘ്യ (Longitudinal)', en: 'Longitudinal' } }],
          items: [
            { id: '1', label: { ml: 'പ്രകാശതരംഗം (Light)', en: 'Light wave' }, bucket: 'tr', color: 'y' },
            { id: '2', label: { ml: 'വായുവിലെ ശബ്ദം', en: 'Sound in air' }, bucket: 'lo', color: 's' },
            { id: '3', label: { ml: 'ജലോപരിതല തരംഗം', en: 'Water surface ripple' }, bucket: 'tr', color: 's' },
            { id: '4', label: { ml: 'റേഡിയോ തരംഗം', en: 'Radio wave' }, bucket: 'tr', color: 'p' },
            { id: '5', label: { ml: 'സ്ലിങ്കിയിലെ കംപ്രഷൻ', en: 'Slinky compression' }, bucket: 'lo', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'ഒരു തരംഗത്തിന്റെ ആവൃത്തി f = 10 Hz ഉം തരംഗദൈർഘ്യം λ = 3 m ഉം ആണെങ്കിൽ വേഗം (v = fλ) എത്ര?', en: 'If f = 10 Hz and λ = 3 m, calculate wave speed v = f × λ.' },
        visual: { type: 'figure', simId: 'wave' },
        check: {
          kind: 'numeric', prefix: 'v = f × λ =', unit: 'm/s', answer: 30,
          wrongHint: { ml: '10 × 3 കണക്കാക്കൂ.', en: 'Multiply 10 × 3.' },
          explain: { ml: 'v = 10 × 3 = 30 m/s.', en: 'v = f × λ = 30 m/s.' }
        },
        hint: { ml: 'വേഗം = ആവൃത്തി × തരംഗദൈർഘ്യം.', en: 'Speed = frequency × wavelength.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'മനുഷ്യന്റെ ശ്രവണപരിധി (Audible Range) എത്ര?', en: 'Audible frequency range of human ear?' }, options: [{ ml: '2 Hz – 200 Hz', en: '2–200 Hz' }, { ml: '20 Hz – 20,000 Hz', en: '20 Hz – 20 kHz' }, { ml: '200 Hz – 20 kHz', en: '200 Hz – 20 kHz' }, { ml: '20 kHz-ന് മുകളിൽ', en: 'Above 20 kHz' }], answer: 1, explain: { ml: '20 Hz മുതൽ 20,000 Hz (20 kHz) വരെയാണ് മനുഷ്യർക്ക് കേൾക്കാനാകുക.', en: 'Humans hear between 20 Hz and 20 kHz.' } },
    { q: { ml: 'ശബ്ദവേഗം ഏറ്റവും കൂടുതലുള്ള മാധ്യമം ഏത്?', en: 'Sound travels FASTEST in which medium?' }, options: [{ ml: 'ശൂന്യത (Vacuum)', en: 'Vacuum' }, { ml: 'വായു (Gas)', en: 'Air' }, { ml: 'ജലം (Liquid)', en: 'Water' }, { ml: 'ഉരുക്ക് (Solid)', en: 'Steel / Solid' }], answer: 3, explain: { ml: 'കണികകൾ അടുത്തടുത്തായ ഖരപദാർത്ഥങ്ങളിലാണ് (ഉരുക്ക് ~5000+ m/s) ശബ്ദവേഗം കൂടുതൽ.', en: 'Solids transmit vibrations fastest.' } },
    { q: { ml: 'പ്രതിധ്വനി (Echo) വ്യക്തമായി കേൾക്കാൻ വേണ്ട കുറഞ്ഞ അകലം?', en: 'Minimum distance required for a distinct echo in air?' }, options: [{ ml: '1.7 m', en: '1.7 m' }, { ml: '17 m', en: '17 m' }, { ml: '34 m', en: '34 m' }, { ml: '100 m', en: '100 m' }], answer: 1, explain: { ml: 'ശ്രവണസ്ഥിരത 0.1 s ആയതിനാൽ 340 × 0.1 / 2 = 17 m.', en: 'Based on 0.1 s persistence of hearing.' } },
    { q: { ml: 'ശബ്ദത്തിന്റെ തീവ്രത (Loudness) അളക്കുന്ന യൂണിറ്റ്?', en: 'Unit used to measure sound loudness?' }, options: [{ ml: 'ഹെർട്സ് (Hz)', en: 'Hertz' }, { ml: 'ഡെസിബെൽ (dB)', en: 'Decibel (dB)' }, { ml: 'വാട്ട് (W)', en: 'Watt' }, { ml: 'മീറ്റർ (m)', en: 'Metre' }], answer: 1, explain: { ml: 'ആവൃത്തിയുടെ യൂണിറ്റ് ഹെർട്സ് (Hz); ശബ്ദതീവ്രത ഡെസിബെൽ (dB).', en: 'Loudness is measured in dB; frequency in Hz.' } },
    { q: { ml: 'കടലിന്റെ ആഴം അളക്കാൻ കപ്പലുകളിൽ ഉപയോഗിക്കുന്ന അൾട്രാസൗണ്ട് സാങ്കേതികവിദ്യ?', en: 'Technology using ultrasound to measure ocean depth?' }, options: [{ ml: 'RADAR', en: 'RADAR' }, { ml: 'SONAR', en: 'SONAR' }, { ml: 'LASER', en: 'LASER' }, { ml: 'LED', en: 'LED' }], answer: 1, explain: { ml: 'SONAR = Sound Navigation And Ranging.', en: 'SONAR uses reflected ultrasonic pulses.' } }
  ]
};
