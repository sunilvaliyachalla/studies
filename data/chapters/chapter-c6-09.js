export default {
  id: 'c6-09',
  num: 'C6·9',
  simId: 'bmi',
  title: { ml: 'മാറ്റാം ജീവിതശൈലി നല്ല നാളേയ്ക്കായ്', en: 'Lifestyle Diseases & Wellness' },
  modes: {
    easy: [
      {
        ask: { ml: 'ആരോഗ്യപരിശോധനാ ഉപകരണങ്ങളും സൂചികകളും യോജിപ്പിക്കൂ (SCERT VI Unit 9).', en: 'Match health metrics and instruments to what they measure.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'l1', label: { ml: 'രക്തസമ്മർദ്ദം (BP)', en: 'Blood Pressure' }, accepts: 'sph' },
            { id: 'l2', label: { ml: 'ശരീരഭാര സൂചിക (BMI)', en: 'BMI' }, accepts: 'bmi' },
            { id: 'l3', label: { ml: 'നല്ല കൊളസ്ട്രോൾ', en: 'Good Cholesterol' }, accepts: 'hdl' },
            { id: 'l4', label: { ml: 'ഉറക്ക ഹോർമോൺ', en: 'Sleep Hormone' }, accepts: 'mel' }
          ],
          tiles: [
            { id: 'hdl', label: { ml: 'HDL (High Density)', en: 'HDL' }, color: 'g' },
            { id: 'mel', label: { ml: 'മെലാടോണിൻ (Melatonin)', en: 'Melatonin' }, color: 's' },
            { id: 'sph', label: { ml: 'സ്ഫിഗ്മോമാനോമീറ്റർ', en: 'Sphygmomanometer' }, color: 'p' },
            { id: 'bmi', label: { ml: 'ഭാരം(kg) ÷ ഉയരം(m)²', en: 'kg ÷ m²' }, color: 'y' }
          ]
        },
        examTip: { ml: 'ആരോഗ്യമുള്ള മനുഷ്യന്റെ സാധാരണ BP: 120/80 mmHg! ചീത്ത കൊളസ്ട്രോൾ: LDL.', en: 'Normal BP: 120/80 mmHg | Good: HDL | Bad: LDL | Normal BMI: 18.5–24.9.' }
      }
    ],
    try: [
      {
        ask: { ml: 'ഭാരവും (kg) ഉയരവും (cm) മാറ്റി BMI കണക്കാക്കൂ (Normal: 18.5–24.9).', en: 'Adjust mass and height to compute Body Mass Index (BMI).' },
        visual: { type: 'sim', simId: 'bmi' },
        bullets: [
          { ml: 'രാത്രി വൈകി മൊബൈൽ സ്ക്രീൻ ഉപയോഗിക്കുന്നത് മെലാടോണിൻ ഉൽപാദനം കുറയ്ക്കും.', en: 'Excess screen light at night suppresses melatonin hormone.' },
          { ml: 'ദിവസേനയുള്ള വ്യായാമവും സന്തുലിത ആഹാരവും ജീവിതശൈലീ രോഗങ്ങൾ തടയുന്നു.', en: 'Exercise + balanced diet prevent lifestyle diseases.' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'രോഗങ്ങളെ ജീവിതശൈലീ രോഗം vs പകർച്ചവ്യാധി ആയി തരംതിരിക്കൂ.', en: 'Sort diseases into Lifestyle (Non-communicable) vs Communicable.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'ls', label: { ml: 'ജീവിതശൈലീ രോഗം', en: 'Lifestyle Disease' } }, { id: 'cm', label: { ml: 'പകർച്ചവ്യാധി', en: 'Communicable' } }],
          items: [
            { id: '1', label: { ml: 'പ്രമേഹം (Diabetes)', en: 'Diabetes' }, bucket: 'ls', color: 'p' },
            { id: '2', label: { ml: 'ഡെങ്കിപ്പനി', en: 'Dengue' }, bucket: 'cm', color: 's' },
            { id: '3', label: { ml: 'രക്താതിമർദ്ദം (Hypertension)', en: 'Hypertension' }, bucket: 'ls', color: 'y' },
            { id: '4', label: { ml: 'ക്ഷയം (TB)', en: 'TB' }, bucket: 'cm', color: 's' },
            { id: '5', label: { ml: 'പൊണ്ണത്തടി (Obesity)', en: 'Obesity' }, bucket: 'ls', color: 'p' },
            { id: '6', label: { ml: 'ഹൃദ്രോഗം', en: 'Heart disease' }, bucket: 'ls', color: 'w' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: '100 kg ഭാരവും 2 m ഉയരവുമുള്ള ഒരാളുടെ BMI (kg ÷ m²) എത്രയാണ്?', en: 'Calculate BMI for weight = 100 kg and height = 2 m.' },
        visual: { type: 'figure', simId: 'bmi' },
        check: {
          kind: 'numeric', prefix: 'BMI = 100 ÷ 2² =', unit: '', answer: 25,
          wrongHint: { ml: '2² = 4 ആണ്. 100 ÷ 4 കണക്കാക്കൂ.', en: 'Divide 100 by 4 (since 2² = 4).' },
          explain: { ml: '100 ÷ 4 = 25 kg/m².', en: 'BMI = 100 / 4 = 25.' }
        },
        hint: { ml: 'BMI = ഭാരം ÷ (ഉയരം × ഉയരം).', en: 'Use kg ÷ m².' }
      }
    ]
  },
  quiz: [
    { q: { ml: 'രക്തസമ്മർദ്ദം (Blood Pressure) അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം?', en: 'Instrument measuring blood pressure?' }, options: [{ ml: 'സ്ഫിഗ്മോമാനോമീറ്റർ', en: 'Sphygmomanometer' }, { ml: 'സ്റ്റെതസ്കോപ്പ്', en: 'Stethoscope' }, { ml: 'തെർമോമീറ്റർ', en: 'Thermometer' }, { ml: 'ബാരോമീറ്റർ', en: 'Barometer' }], answer: 0, explain: { ml: 'സാധാരണ രക്തസമ്മർദ്ദം 120/80 mmHg ആണ്.', en: 'Normal BP is 120/80 mmHg.' } },
    { q: { ml: '‘നല്ല കൊളസ്ട്രോൾ’ എന്നറിയപ്പെടുന്നത് ഏതാണ്?', en: 'Known as "good cholesterol"?' }, options: [{ ml: 'LDL', en: 'LDL' }, { ml: 'HDL', en: 'HDL' }, { ml: 'BMI', en: 'BMI' }, { ml: 'WBC', en: 'WBC' }], answer: 1, explain: { ml: 'HDL രക്തധമനികളിൽ നിന്ന് അധിക കൊഴുപ്പ് നീക്കം ചെയ്യുന്നു.', en: 'HDL protects arteries; excess LDL clogs them.' } },
    { q: { ml: 'ഉറക്കത്തെ നിയന്ത്രിക്കുന്ന ഹോർമോൺ (SCERT VI Unit 9)?', en: 'Hormone regulating sleep cycles?' }, options: [{ ml: 'മെലാടോണിൻ (Melatonin)', en: 'Melatonin' }, { ml: 'ഇൻസുലിൻ', en: 'Insulin' }, { ml: 'ഓക്സിൻ', en: 'Auxin' }, { ml: 'അഡ്രിനാലിൻ', en: 'Adrenaline' }], answer: 0, explain: { ml: 'രാത്രിയിൽ മൊബൈൽ സ്ക്രീനിന്റെ നീലപ്രകാശം മെലാടോണിനെ തടസ്സപ്പെടുത്തുന്നു.', en: 'Screen blue light reduces melatonin secretion.' } },
    { q: { ml: 'BMI യുടെ പൂർണ്ണരൂപം?', en: 'Full form of BMI?' }, options: [{ ml: 'Body Mass Index', en: 'Body Mass Index' }, { ml: 'Blood Measure Index', en: 'Blood Measure Index' }, { ml: 'Bone Mineral Index', en: 'Bone Mineral Index' }, { ml: 'Basic Metabolic Input', en: 'Basic Metabolic Input' }], answer: 0, explain: { ml: 'BMI = Mass(kg) ÷ Height(m)².', en: 'Normal adult BMI is 18.5–24.9.' } },
    { q: { ml: 'സാധാരണ ആരോഗ്യവാനായ ഒരാളുടെ രക്തസമ്മർദ്ദം?', en: 'Normal adult blood pressure reading?' }, options: [{ ml: '120/80 mmHg', en: '120/80 mmHg' }, { ml: '200/120 mmHg', en: '200/120 mmHg' }, { ml: '80/40 mmHg', en: '80/40 mmHg' }, { ml: '150/100 mmHg', en: '150/100 mmHg' }], answer: 0, explain: { ml: 'സിസ്റ്റോളിക് 120, ഡയസ്റ്റോളിക് 80 mmHg.', en: '120 systolic / 80 diastolic mmHg.' } },
    { q: { ml: 'പാൻക്രിയാസിലെ ഇൻസുലിൻ ഹോർമോണിന്റെ കുറവുമൂലം ഉണ്ടാകുന്ന രോഗം?', en: 'Condition caused by insulin deficiency/resistance?' }, options: [{ ml: 'പ്രമേഹം (Diabetes)', en: 'Diabetes' }, { ml: 'ഗോയിറ്റർ', en: 'Goitre' }, { ml: 'സ്കർവി', en: 'Scurvy' }, { ml: 'ചെങ്കണ്ണ്', en: 'Conjunctivitis' }], answer: 0, explain: { ml: 'രക്തത്തിലെ ഗ്ലൂക്കോസ് അളവ് ഉയരാൻ പ്രമേഹം കാരണമാകുന്നു.', en: 'Insulin regulates blood glucose.' } },
    { q: { ml: '‘ചീത്ത കൊളസ്ട്രോൾ’ എന്നറിയപ്പെടുന്നത്?', en: 'Known as "bad cholesterol"?' }, options: [{ ml: 'LDL', en: 'LDL' }, { ml: 'HDL', en: 'HDL' }, { ml: 'ATP', en: 'ATP' }, { ml: 'DNA', en: 'DNA' }], answer: 0, explain: { ml: 'LDL ധമനികളിൽ അടിഞ്ഞുകൂടി ഹൃദ്രോഗസാധ്യത കൂട്ടുന്നു.', en: 'High LDL leads to arterial blockage.' } },
    { q: { ml: 'ആരോഗ്യകരമായ BMI പരിധി?', en: 'Healthy adult BMI range?' }, options: [{ ml: '18.5 – 24.9', en: '18.5 – 24.9' }, { ml: '10 – 15', en: '10 – 15' }, { ml: '30 – 40', en: '30 – 40' }, { ml: '50 – 60', en: '50 – 60' }], answer: 0, explain: { ml: '25–29.9 അമിതഭാരവും 30+ പൊണ്ണത്തടിയുമാണ്.', en: 'Below 18.5 is underweight; 25+ is overweight.' } }
  ]
};
