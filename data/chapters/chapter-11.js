export default {
  id: 'ch11',
  num: '11',
  simId: 'units',
  title: { ml: 'അളവുകളും യൂണിറ്റുകളും', en: 'Measurements & Units' },
  modes: {
    easy: [
      {
        ask: { ml: 'അടിസ്ഥാന SI യൂണിറ്റുകൾ ശരിയായ അളവുകളുമായി ഡാഷ് ബോക്സുകളിൽ ചേർക്കൂ.', en: 'Match fundamental physical quantities to their SI units.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'u1', label: { ml: 'നീളം (Length)', en: 'Length' }, accepts: 'm' },
            { id: 'u2', label: { ml: 'പിണ്ഡം (Mass)', en: 'Mass' }, accepts: 'kg' },
            { id: 'u3', label: { ml: 'വൈദ്യുതപ്രവാഹം (Current)', en: 'Current' }, accepts: 'A' },
            { id: 'u4', label: { ml: 'താപനില (Temperature)', en: 'Temperature' }, accepts: 'K' }
          ],
          tiles: [
            { id: 'K', label: { ml: 'കെൽവിൻ (K)', en: 'kelvin (K)' }, color: 'p' },
            { id: 'm', label: { ml: 'മീറ്റർ (m)', en: 'metre (m)' }, color: 'y' },
            { id: 'A', label: { ml: 'ആമ്പിയർ (A)', en: 'ampere (A)' }, color: 'g' },
            { id: 'kg', label: { ml: 'കിലോഗ്രാം (kg)', en: 'kilogram (kg)' }, color: 's' }
          ]
        },
        examTip: { ml: '7 അടിസ്ഥാന SI യൂണിറ്റുകൾ: m, kg, s, A, K, mol, cd (കാൻഡല = പ്രകാശതീവ്രത).', en: '7 Base SI units: m, kg, s, A, K, mol (amount), cd (luminous intensity).' }
      }
    ],
    try: [
      {
        ask: { ml: 'മീറ്റർ സ്ലൈഡർ നീക്കി cm, mm, km മാറ്റങ്ങൾ തത്സമയം കാണൂ.', en: 'Slide length in metres to convert between cm, mm, and km.' },
        visual: { type: 'sim', simId: 'units' },
        bullets: [
          { ml: '1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm', en: '1 km = 1000 m | 1 m = 100 cm | 1 cm = 10 mm' },
          { ml: '1 പ്രകാശവർഷം (Light year) = ദൂരത്തിന്റെ യൂണിറ്റ് (9.46 × 10¹⁵ m).', en: 'Light year measures DISTANCE, not time!' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'ഭൗതിക അളവുകളെ അടിസ്ഥാന അളവുകൾ (Fundamental) vs വ്യുൽപന്ന അളവുകൾ (Derived) ആയി തരംതിരിക്കൂ.', en: 'Sort quantities into Fundamental vs Derived.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'fun', label: { ml: 'അടിസ്ഥാന അളവുകൾ', en: 'Fundamental' } }, { id: 'der', label: { ml: 'വ്യുൽപന്ന അളവുകൾ', en: 'Derived' } }],
          items: [
            { id: '1', label: { ml: 'സമയം (Time)', en: 'Time' }, bucket: 'fun', color: 'y' },
            { id: '2', label: { ml: 'വേഗം (Speed)', en: 'Speed' }, bucket: 'der', color: 'p' },
            { id: '3', label: { ml: 'സാന്ദ്രത (Density)', en: 'Density' }, bucket: 'der', color: 's' },
            { id: '4', label: { ml: 'പിണ്ഡം (Mass)', en: 'Mass' }, bucket: 'fun', color: 'g' },
            { id: '5', label: { ml: 'വിസ്തീർണ്ണം (Area)', en: 'Area' }, bucket: 'der', color: 'w' },
            { id: '6', label: { ml: 'താപനില (Temp)', en: 'Temperature' }, bucket: 'fun', color: 'y' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: '4.5 മീറ്റർ എത്ര സെന്റീമീറ്റർ ആണ്? (ബോക്സിൽ ഉത്തരം ടൈപ്പ് ചെയ്യൂ)', en: 'Convert 4.5 metres into centimetres.' },
        visual: { type: 'figure', simId: 'units' },
        check: {
          kind: 'numeric', prefix: '4.5 m =', unit: 'cm', answer: 450,
          wrongHint: { ml: '1 m = 100 cm. അതിനാൽ 4.5 × 100 കണക്കാക്കൂ.', en: 'Multiply by 100 since 1 m = 100 cm.' },
          explain: { ml: '4.5 × 100 = 450 cm.', en: '4.5 × 100 = 450 cm.' }
        },
        hint: { ml: 'മീറ്ററിനെ 100 കൊണ്ട് ഗുണിക്കുക.', en: '1 m = 100 cm.' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'പ്രകാശതീവ്രതയുടെ (Luminous Intensity) SI യൂണിറ്റ്?', en: 'SI unit of Luminous Intensity?' }, options: [{ ml: 'മോൾ (mol)', en: 'mole' }, { ml: 'കാൻഡല (cd)', en: 'candela (cd)' }, { ml: 'കെൽവിൻ (K)', en: 'kelvin' }, { ml: 'ലക്സ് (lx)', en: 'lux' }], answer: 1, explain: { ml: 'കാൻഡല (cd) ആണ് 7-ാമത്തെ അടിസ്ഥാന SI യൂണിറ്റ്.', en: 'Candela (cd) is the SI base unit of luminous intensity.' } },
    { q: { ml: '‘പ്രകാശവർഷം’ (Light year) ഏതിന്റെ യൂണിറ്റാണ്?', en: 'Light year is a unit of?' }, options: [{ ml: 'സമയം', en: 'Time' }, { ml: 'ദൂരം (Distance)', en: 'Distance' }, { ml: 'വേഗം', en: 'Speed' }, { ml: 'പ്രകാശം', en: 'Brightness' }], answer: 1, explain: { ml: 'പ്രകാശം 1 വർഷം കൊണ്ട് സഞ്ചരിക്കുന്ന ദൂരം ≈ 9.46 × 10¹⁵ m.', en: 'Distance travelled by light in one year.' } },
    { q: { ml: 'ഒരു പാർസെക് (Parsec) എത്ര പ്രകാശവർഷത്തിന് തുല്യമാണ്?', en: '1 Parsec equals how many light years?' }, options: [{ ml: '3.26', en: '3.26 ly' }, { ml: '1.5', en: '1.5 ly' }, { ml: '10', en: '10 ly' }, { ml: '9.46', en: '9.46 ly' }], answer: 0, explain: { ml: 'ജ്യോതിശാസ്ത്രത്തിലെ ഏറ്റവും വലിയ ദൂര യൂണിറ്റാണ് പാർസെക് (3.26 ly).', en: '1 Parsec ≈ 3.26 light years.' } },
    { q: { ml: '1 നോട്ടിക്കൽ മൈൽ (Nautical mile) എത്ര മീറ്ററാണ്?', en: '1 Nautical mile in metres?' }, options: [{ ml: '1000 m', en: '1000 m' }, { ml: '1609 m', en: '1609 m' }, { ml: '1852 m', en: '1852 m' }, { ml: '2000 m', en: '2000 m' }], answer: 2, explain: { ml: 'സമുദ്രദൂരം അളക്കാൻ നോട്ടിക്കൽ മൈൽ (1852 m) ഉപയോഗിക്കുന്നു.', en: 'Used in marine and air navigation.' } },
    { q: { ml: 'സൂക്ഷ്മ അളവുകൾ (വയറിന്റെ കനം) കൃത്യമായി അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Instrument used to measure thickness of a thin wire?' }, options: [{ ml: 'സ്ക്രൂഗേജ് (Screw gauge)', en: 'Screw gauge' }, { ml: 'ബാരോമീറ്റർ', en: 'Barometer' }, { ml: 'ഹൈഗ്രോമീറ്റർ', en: 'Hygrometer' }, { ml: 'സ്പീഡോമീറ്റർ', en: 'Speedometer' }], answer: 0, explain: { ml: '0.01 mm വരെ കൃത്യതയോടെ സ്ക്രൂഗേജ് അളക്കും.', en: 'Screw gauge has least count 0.01 mm.' } }
  ]
};
