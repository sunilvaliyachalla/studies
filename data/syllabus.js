/* Master Subject / Book Registry & 100% 1:1 Coverage Map (All 6 SCERT Books: 27 Standalone Units + 24 UPST/TTC Physics & Chem Topics = 37 Chapters!) */

export const SYLLABUS_PARTS = [
  {
    id: 'c5',
    short: 'Class 5 (8)',
    title: { ml: 'ക്ലാസ് 5 · അടിസ്ഥാനശാസ്ത്രം', en: 'SCERT Class 5 · Basic Science (Parts 1 & 2)' },
    subtitle: 'All 8 Units — dedicated chapter & exam for every unit'
  },
  {
    id: 'c6',
    short: 'Class 6 (9)',
    title: { ml: 'ക്ലാസ് 6 · അടിസ്ഥാനശാസ്ത്രം', en: 'SCERT Class 6 · Basic Science (Parts 1 & 2)' },
    subtitle: 'All 9 Units — standalone interactive lessons & 8-Q exams each'
  },
  {
    id: 'c7',
    short: 'Class 7 (10)',
    title: { ml: 'ക്ലാസ് 7 · അടിസ്ഥാനശാസ്ത്രം', en: 'SCERT Class 7 · Basic Science (Parts 1 & 2)' },
    subtitle: 'All 10 Units — standalone interactive lessons & 8-Q exams each'
  },
  {
    id: 'phychem',
    short: 'Phy & Chem (10)',
    title: { ml: 'UPST / TTC ഭൗതികശാസ്ത്രവും രസതന്ത്രവും', en: 'UPST / TTC Syllabus · Physics & Chemistry' },
    subtitle: '100% coverage of all 24 rankfile topics'
  }
];

export const CHAPTERS = [
  // SCERT Class 5 (8 Units)
  { id: 'ch01', num: '01', part: 'c5', file: 'chapter-01.js', thumb: 'eco', badge: 'Class 5 · Unit 1', title: { ml: 'ഒറ്റയല്ലൊരു ജീവിയും', en: 'No Living Being is Alone' }, hook: { ml: 'ആഹാരശൃംഖല, ആവാസം, പ്രകാശസംശ്ലേഷണം', en: 'Food chains, habitats, invasive species' }, tags: ['ecosystem', 'food chain', 'class 5'] },
  { id: 'ch02', num: '02', part: 'c5', file: 'chapter-02.js', thumb: 'disease', badge: 'Class 5 · Unit 2', title: { ml: 'വ്യാധികൾ പടരാതിരിക്കാൻ', en: 'Preventing Spread of Diseases' }, hook: { ml: 'സൂക്ഷ്മജീവികൾ, രോഗവാഹകർ, വാക്സിനുകൾ', en: 'Microbes, vectors, immunization chart' }, tags: ['disease', 'vaccine', 'class 5'] },
  { id: 'ch03', num: '03', part: 'c5', file: 'chapter-03.js', thumb: 'water', badge: 'Class 5 · Unit 3', title: { ml: 'ജലം നിത്യജീവിതത്തിൽ', en: 'Water in Daily Life' }, hook: { ml: 'സാർവിക ലായകം, അവസ്ഥാമാറ്റം, ജലസംരക്ഷണം', en: 'Universal solvent, states, buoyancy' }, tags: ['water', 'solvent', 'class 5'] },
  { id: 'ch04', num: '04', part: 'c5', file: 'chapter-04.js', thumb: 'seeds', badge: 'Class 5 · Unit 4', title: { ml: 'ജീവനുള്ള വിത്തുകൾ', en: 'Living Seeds' }, hook: { ml: 'മുളയ്ക്കൽ, വിത്തുവിതരണം, ഏക/ദ്വിബീജപത്രം', en: 'Germination, dispersal, monocot/dicot' }, tags: ['seed', 'germination', 'class 5'] },
  { id: 'ch05', num: '05', part: 'c5', file: 'chapter-05.js', thumb: 'sky', badge: 'Class 5 · Unit 5', title: { ml: 'കൈയെത്തും ദൂരത്ത് ആകാശം', en: 'Sky Within Reach' }, hook: { ml: 'ചന്ദ്രകലകൾ, ഇസ്രോ, തുമ്പ, ചന്ദ്രയാൻ', en: 'Moon phases, ISRO, Chandrayaan, Sputnik' }, tags: ['sky', 'moon', 'isro', 'class 5'] },
  { id: 'ch06', num: '06', part: 'c5', file: 'chapter-06.js', thumb: 'energy', badge: 'Class 5 · Unit 6', title: { ml: 'ഊർജസ്രോതസ്സുകൾ', en: 'Energy Sources' }, hook: { ml: 'ഇന്ധനങ്ങൾ, ഫോസിൽ, കാറ്റ്, ജലവൈദ്യുതി', en: 'Combustion, fossil fuels, wind, hydro' }, tags: ['energy', 'fuel', 'hydro', 'class 5'] },
  { id: 'ch07', num: '07', part: 'c5', file: 'chapter-07.js', thumb: 'senses', badge: 'Class 5 · Unit 7', title: { ml: 'ഇന്ദ്രിയജാലം', en: 'World of Senses' }, hook: { ml: 'ജ്ഞാനേന്ദ്രിയങ്ങൾ, സ്നെല്ലൻ ചാർട്ട്', en: 'Sense organs, FOV, Snellen chart' }, tags: ['senses', 'eye', 'ear', 'class 5'] },
  { id: 'ch08', num: '08', part: 'c5', file: 'chapter-08.js', thumb: 'animals', badge: 'Class 5 · Unit 8', title: { ml: 'ജന്തുജാലങ്ങൾ', en: 'World of Animals' }, hook: { ml: 'രൂപാന്തരണം, ഊത്തകയറ്റം, വിഷപ്പാമ്പുകൾ', en: 'Metamorphosis, snakes of Kerala, mammals' }, tags: ['animals', 'snakes', 'class 5'] },

  // SCERT Class 6 (9 Standalone Units)
  { id: 'c6-01', num: 'C6·1', part: 'c6', file: 'chapter-c6-01.js', thumb: 'nutrition', badge: 'Class 6 · Unit 1', title: { ml: 'ആഹാരത്തിലൂടെ ആരോഗ്യം', en: 'Health Through Food' }, hook: { ml: 'സമീകൃതാഹാരം, ജീവകങ്ങൾ, അയഡിൻ ടെസ്റ്റ്', en: 'Nutrients, vitamins, deficiency diseases' }, tags: ['nutrition', 'vitamins', 'class 6'] },
  { id: 'c6-02', num: 'C6·2', part: 'c6', file: 'chapter-c6-02.js', thumb: 'mag', badge: 'Class 6 · Unit 2', title: { ml: 'കാന്തികലോകത്തെ അദ്ഭുതം', en: 'Wonders of Magnetism' }, hook: { ml: 'ധ്രുവങ്ങൾ, വൈദ്യുതകാന്തം, MRI', en: 'Magnetic poles, repulsion test, MRI' }, tags: ['magnetism', 'mri', 'class 6'] },
  { id: 'c6-03', num: 'C6·3', part: 'c6', file: 'chapter-c6-03.js', thumb: 'skeleton', badge: 'Class 6 · Unit 3', title: { ml: 'നിവർന്നുനിൽക്കാം', en: 'Skeleton, Muscles & Joints' }, hook: { ml: '206 അസ്ഥികൾ, സന്ധികൾ, X-Ray', en: 'Joints, cartilage, fractures, X-ray' }, tags: ['skeleton', 'joints', 'class 6'] },
  { id: 'c6-04', num: 'C6·4', part: 'c6', file: 'chapter-c6-04.js', thumb: 'flower', badge: 'Class 6 · Unit 4', title: { ml: 'പൂക്കാം കായ്ക്കാം', en: 'Flowers, Pollination & Fruits' }, hook: { ml: 'പൂവിന്റെ ഭാഗങ്ങൾ, പരാഗണം, പാർഥിനോകാർപ്പി', en: 'Calyx, corolla, fruits, parthenocarpy' }, tags: ['flower', 'fruit', 'pollination', 'class 6'] },
  { id: 'c6-05', num: 'C6·5', part: 'c6', file: 'chapter-c6-05.js', thumb: 'mixtures', badge: 'Class 6 · Unit 5', title: { ml: 'പദാർഥങ്ങളുടെ കൂട്ടായ്മ', en: 'Mixtures & Separation' }, hook: { ml: 'ഊറൽ, തെളിച്ചൂറ്റൽ, വാറ്റൽ, അരിക്കൽ', en: 'Filtration, distillation, pure vs mixture' }, tags: ['mixtures', 'separation', 'class 6'] },
  { id: 'c6-06', num: 'C6·6', part: 'c6', file: 'chapter-c6-06.js', thumb: 'cell', badge: 'Class 6 · Unit 6', title: { ml: 'ജീവന്റെ കുഞ്ഞറകൾ', en: 'Cells — Building Blocks of Life' }, hook: { ml: 'സസ്യ-ജന്തു കോശങ്ങൾ, മൈറ്റോകോൺഡ്രിയ', en: 'Cell wall, nucleus, chloroplasts, Hooke' }, tags: ['cell', 'organelles', 'class 6'] },
  { id: 'c6-07', num: 'C6·7', part: 'c6', file: 'chapter-c6-07.js', thumb: 'chem', badge: 'Class 6 · Unit 7', title: { ml: 'മാറ്റങ്ങളുടെ ലോകം', en: 'World of Changes' }, hook: { ml: 'നെയ്യ് ഉരുകൽ, തുരുമ്പിക്കൽ, റീസൈക്ലിംഗ്', en: 'Physical vs chemical, galvanization' }, tags: ['changes', 'chemical', 'class 6'] },
  { id: 'c6-08', num: 'C6·8', part: 'c6', file: 'chapter-c6-08.js', thumb: 'motion', badge: 'Class 6 · Unit 8', title: { ml: 'ചലനം നിത്യജീവിതത്തിൽ', en: 'Motion in Daily Life' }, hook: { ml: 'അവലംബ വസ്തു, ദോലനം, ഭ്രമണം, ഗിയർ', en: 'Linear, circular, oscillation, gears' }, tags: ['motion', 'gears', 'class 6'] },
  { id: 'c6-09', num: 'C6·9', part: 'c6', file: 'chapter-c6-09.js', thumb: 'lifestyle', badge: 'Class 6 · Unit 9', title: { ml: 'മാറ്റാം ജീവിതശൈലി നല്ല നാളേയ്ക്കായ്', en: 'Lifestyle Diseases & Wellness' }, hook: { ml: 'BMI, BP, HDL/LDL, മെലാടോണിൻ', en: 'Diabetes, BP, BMI calculator, sleep' }, tags: ['lifestyle', 'bmi', 'bp', 'class 6'] },

  // SCERT Class 7 (10 Standalone Units)
  { id: 'c7-01', num: 'C7·1', part: 'c7', file: 'chapter-c7-01.js', thumb: 'farming', badge: 'Class 7 · Unit 1', title: { ml: 'വിളയിക്കാം നൂറുമേനി', en: 'Reaping Bountiful Harvest' }, hook: { ml: 'പതിവയ്ക്കൽ, ഗ്രാഫ്റ്റിംഗ്, CPCRI, CTCRI', en: 'Layering, budding, grafting, institutes' }, tags: ['farming', 'grafting', 'class 7'] },
  { id: 'c7-02', num: 'C7·2', part: 'c7', file: 'chapter-c7-02.js', thumb: 'matter', badge: 'Class 7 · Unit 2', title: { ml: 'ആസിഡുകളും ബേസുകളും', en: 'Acids, Bases & Indicators' }, hook: { ml: 'ലിറ്റ്മസ്, ചെമ്പരത്തി, pH, നിർവീര്യം', en: 'Indicators, pH scale, neutralization' }, tags: ['acid', 'base', 'ph', 'class 7'] },
  { id: 'c7-03', num: 'C7·3', part: 'c7', file: 'chapter-c7-03.js', thumb: 'elec', badge: 'Class 7 · Unit 3', title: { ml: 'വൈദ്യുതിയുടെ ലോകം', en: 'World of Electricity' }, hook: { ml: 'ചാലകം, LED, MCB, സർക്യൂട്ട് ചിഹ്നങ്ങൾ', en: 'Circuits, conductors, LED, safety' }, tags: ['electricity', 'led', 'mcb', 'class 7'] },
  { id: 'c7-04', num: 'C7·4', part: 'c7', file: 'chapter-c7-04.js', thumb: 'light', badge: 'Class 7 · Unit 4', title: { ml: 'പ്രകാശം പ്രതിപതിക്കുമ്പോൾ', en: 'When Light Reflects' }, hook: { ml: '∠i=∠r, പെരിസ്കോപ്പ്, പാർശ്വിക വിപര്യയം', en: 'Plane mirrors, lateral inversion, periscope' }, tags: ['reflection', 'mirror', 'class 7'] },
  { id: 'c7-05', num: 'C7·5', part: 'c7', file: 'chapter-c7-05.js', thumb: 'digestion', badge: 'Class 7 · Unit 5', title: { ml: 'ദഹനവും ശ്വസനവും', en: 'Digestion & Respiration' }, hook: { ml: 'പെരിസ്റ്റാൾസിസ്, പല്ലുകൾ, ആൽവിയോളസ്', en: 'Teeth, small intestine, lungs, stomata' }, tags: ['digestion', 'respiration', 'class 7'] },
  { id: 'c7-06', num: 'C7·6', part: 'c7', file: 'chapter-c7-06.js', thumb: 'heat', badge: 'Class 7 · Unit 6', title: { ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat in Daily Life' }, hook: { ml: 'ചാലനം, സംവഹനം, വികിരണം, തെർമോമീറ്റർ', en: 'Transfer modes, sea breeze, Bakelite' }, tags: ['heat', 'thermometer', 'class 7'] },
  { id: 'c7-07', num: 'C7·7', part: 'c7', file: 'chapter-c7-07.js', thumb: 'heart', badge: 'Class 7 · Unit 7', title: { ml: 'രക്തപര്യയനം, വിസർജനം, നാഡീയ ഏകോപനം', en: 'Circulation, Excretion & Nerves' }, hook: { ml: 'ഹൃദയം, പ്ലാസ്മ, വൃക്കകൾ, നാഡീവ്യവസ്ഥ', en: 'Blood components, heart, kidneys, nerves' }, tags: ['blood', 'heart', 'kidney', 'class 7'] },
  { id: 'c7-08', num: 'C7·8', part: 'c7', file: 'chapter-c7-08.js', thumb: 'eclipse', badge: 'Class 7 · Unit 8', title: { ml: 'ആകാശവിസ്മയങ്ങൾ', en: 'Wonders of the Sky & Eclipses' }, hook: { ml: 'സൂര്യഗ്രഹണം, ചന്ദ്രഗ്രഹണം, ചാന്ദ്രകല', en: 'Solar & lunar eclipses, waxing/waning' }, tags: ['eclipse', 'moon', 'sky', 'class 7'] },
  { id: 'c7-09', num: 'C7·9', part: 'c7', file: 'chapter-c7-09.js', thumb: 'waste', badge: 'Class 7 · Unit 9', title: { ml: 'പരിസ്ഥിതിയെ നോവിക്കാതെ', en: 'Eco-Friendly Living & Waste' }, hook: { ml: 'ബയോഗ്യാസ്, 3R, ഇ-മാലിന്യം, കമ്പോസ്റ്റ്', en: 'Biogas CH₄, 3R, dioxins, e-waste' }, tags: ['waste', 'biogas', '3r', 'class 7'] },
  { id: 'c7-10', num: 'C7·10', part: 'c7', file: 'chapter-c7-10.js', thumb: 'foodsafe', badge: 'Class 7 · Unit 10', title: { ml: 'സുരക്ഷിതഭക്ഷണം', en: 'Safe Food & Preservation' }, hook: { ml: 'പാസ്ചറൈസേഷൻ, FSSAI, Agmark, മായം', en: 'Louis Pasteur, FSSAI, adulteration' }, tags: ['food safety', 'pasteurisation', 'class 7'] },

  // UPST / TTC Physics & Chemistry Rankfile (10 Chapters covering all 24 topics)
  { id: 'ch11', num: '11', part: 'phychem', file: 'chapter-11.js', thumb: 'units', badge: 'Physics · Topic 1', title: { ml: 'അളവുകളും യൂണിറ്റുകളും', en: 'Measurements & Units' }, hook: { ml: 'SI അടിസ്ഥാന യൂണിറ്റുകൾ, ഉപകരണങ്ങൾ', en: '7 Base SI units, conversions, instruments' }, tags: ['measurements', 'units', 'physics'] },
  { id: 'ch12', num: '12', part: 'phychem', file: 'chapter-12.js', thumb: 'motion', badge: 'Physics · Topics 2–4', title: { ml: 'ചലനവും നിയമങ്ങളും', en: 'Motion, Equations & Laws' }, hook: { ml: 'v=u+at, ന്യൂട്ടന്റെ 3 നിയമങ്ങൾ, ആക്കം', en: 'Kinematics equations, Newton’s 3 laws' }, tags: ['motion', 'newton', 'physics'] },
  { id: 'ch13', num: '13', part: 'phychem', file: 'chapter-13.js', thumb: 'wave', badge: 'Physics · Topics 5–6', title: { ml: 'തരംഗചലനവും ശബ്ദവും', en: 'Wave Motion & Sound' }, hook: { ml: 'v=fλ, ആവൃത്തി, പ്രതിധ്വനി, അൾട്രാസൗണ്ട്', en: 'Waves, frequency, pitch, echo, SONAR' }, tags: ['wave', 'sound', 'physics'] },
  { id: 'ch14', num: '14', part: 'phychem', file: 'chapter-14.js', thumb: 'force', badge: 'Physics · Topics 7–8', title: { ml: 'ബലം, പ്രവൃത്തി, ഊർജം, പവർ', en: 'Force, Work, Energy & Power' }, hook: { ml: 'W=F×s, KE=½mv², PE=mgh, P=W/t', en: 'Force, friction, work, power, kWh' }, tags: ['force', 'work', 'power', 'physics'] },
  { id: 'ch15', num: '15', part: 'phychem', file: 'chapter-15.js', thumb: 'grav', badge: 'Physics · Topics 9–10', title: { ml: 'ഗുരുത്വാകർഷണവും ദ്രവബലങ്ങളും', en: 'Gravitation & Forces in Fluids' }, hook: { ml: 'g=9.8, പ്ലവക്ഷമബലം, ആർക്കിമിഡീസ്, പാസ്കൽ', en: 'Gravity, buoyancy, Pascal, capillarity' }, tags: ['gravity', 'fluids', 'physics'] },
  { id: 'ch16', num: '16', part: 'phychem', file: 'chapter-16.js', thumb: 'heat', badge: 'Physics · Topic 11', title: { ml: 'താപം (Rankfile Deep Dive)', en: 'Heat & Thermal Physics' }, hook: { ml: '°C/°F/K, −40°, വിശിഷ്ടതാപധാരിത', en: 'Scales, specific heat, radiation' }, tags: ['heat', 'temperature', 'physics'] },
  { id: 'ch17', num: '17', part: 'phychem', file: 'chapter-17.js', thumb: 'elec', badge: 'Physics · Topics 12–14', title: { ml: 'വൈദ്യുതിയും അതിന്റെ ഫലങ്ങളും', en: 'Electricity & Effects' }, hook: { ml: 'ഓം നിയമം V=IR, സീരീസ്/പാരലൽ, ഫ്യൂസ്', en: 'Static/Current, Ohm’s law, H=I²Rt' }, tags: ['electricity', 'ohm', 'physics'] },
  { id: 'ch18', num: '18', part: 'phychem', file: 'chapter-18.js', thumb: 'mag', badge: 'Physics · Topics 15–17', title: { ml: 'കാന്തികതയും പ്രേരണവും', en: 'Magnetism & EM Induction' }, hook: { ml: 'മോട്ടോർ, ജനറേറ്റർ, ട്രാൻസ്‌ഫോർമർ, ഫ്ലമിങ്', en: 'Electromagnet, EMI, AC/DC, FLHR/FRHR' }, tags: ['magnetism', 'motor', 'physics'] },
  { id: 'ch19', num: '19', part: 'phychem', file: 'chapter-19.js', thumb: 'light', badge: 'Physics · Topics 18–22', title: { ml: 'പ്രകാശം, കാഴ്ച, മലിനീകരണം', en: 'Light, Vision & Light Pollution' }, hook: { ml: 'പ്രതിപതനം, അപവർത്തനം, പ്രിസം, വിസരണം', en: 'Reflection, refraction, dispersion, eye' }, tags: ['light', 'vision', 'physics'] },
  { id: 'ch20', num: '20', part: 'phychem', file: 'chapter-20.js', thumb: 'chem', badge: 'Phy 23 + Chemistry', title: { ml: 'ഊർജ പരിപാലനവും രാസമാറ്റങ്ങളും', en: 'Energy Management & Chemical Changes' }, hook: { ml: 'കലോറിക മൂല്യം, ഭൗതിക/രാസ മാറ്റങ്ങൾ', en: 'Green energy, physical vs chemical' }, tags: ['energy management', 'chemistry'] }
];

/* 100% 1:1 Topic Coverage Map (27 SCERT Textbook Units + 24 Rankfile Topics = 51 entries!) */
export const SYLLABUS_TOPICS = [
  // Class 5 (8 units -> ch01–ch08)
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ഒറ്റയല്ലൊരു ജീവിയും', en: 'No Living Being is Alone', ref: 'Part 1 · p.07', chapterId: 'ch01' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'വ്യാധികൾ പടരാതിരിക്കാൻ', en: 'Preventing Spread of Diseases', ref: 'Part 1 · p.27', chapterId: 'ch02' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ജലം നിത്യജീവിതത്തിൽ', en: 'Water in Daily Life', ref: 'Part 1 · p.39', chapterId: 'ch03' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ജീവനുള്ള വിത്തുകൾ', en: 'Living Seeds', ref: 'Part 1 · p.57', chapterId: 'ch04' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'കൈയെത്തും ദൂരത്ത് ആകാശം', en: 'Sky Within Reach', ref: 'Part 2 · p.87', chapterId: 'ch05' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ഊർജസ്രോതസ്സുകൾ', en: 'Energy Sources', ref: 'Part 2 · p.108', chapterId: 'ch06' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ഇന്ദ്രിയജാലം', en: 'World of Senses', ref: 'Part 2 · p.122', chapterId: 'ch07' },
  { group: 'SCERT Class 5 Basic Science (8 Units)', ml: 'ജന്തുജാലങ്ങൾ', en: 'World of Animals', ref: 'Part 2 · p.138', chapterId: 'ch08' },

  // Class 6 (9 standalone units -> c6-01–c6-09)
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'ആഹാരത്തിലൂടെ ആരോഗ്യം', en: 'Health Through Food', ref: 'Part 1 · p.07', chapterId: 'c6-01' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'കാന്തികലോകത്തെ അദ്ഭുതം', en: 'Wonders of Magnetism', ref: 'Part 1 · p.25', chapterId: 'c6-02' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'നിവർന്നുനിൽക്കാം', en: 'Skeleton, Muscles & Joints', ref: 'Part 1 · p.42', chapterId: 'c6-03' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'പൂക്കാം കായ്ക്കാം', en: 'Flowers, Pollination & Fruits', ref: 'Part 1 · p.59', chapterId: 'c6-04' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'പദാർഥങ്ങളുടെ കൂട്ടായ്മ', en: 'Mixtures & Separation', ref: 'Part 1 · p.78', chapterId: 'c6-05' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'ജീവന്റെ കുഞ്ഞറകൾ', en: 'Cells — Building Blocks', ref: 'Part 2 · p.103', chapterId: 'c6-06' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'മാറ്റങ്ങളുടെ ലോകം', en: 'World of Changes', ref: 'Part 2 · p.116', chapterId: 'c6-07' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'ചലനം നിത്യജീവിതത്തിൽ', en: 'Motion in Daily Life', ref: 'Part 2 · p.134', chapterId: 'c6-08' },
  { group: 'SCERT Class 6 Basic Science (9 Units)', ml: 'മാറ്റാം ജീവിതശൈലി നല്ല നാളേയ്ക്കായ്', en: 'Lifestyle Diseases', ref: 'Part 2 · p.150', chapterId: 'c6-09' },

  // Class 7 (10 standalone units -> c7-01–c7-10)
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'വിളയിക്കാം നൂറുമേനി', en: 'Reaping Bountiful Harvest', ref: 'Part 1 · p.07', chapterId: 'c7-01' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'ആസിഡുകളും ബേസുകളും', en: 'Acids & Bases', ref: 'Part 1 · p.27', chapterId: 'c7-02' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'വൈദ്യുതിയുടെ ലോകം', en: 'World of Electricity', ref: 'Part 1 · p.43', chapterId: 'c7-03' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'പ്രകാശം പ്രതിപതിക്കുമ്പോൾ', en: 'When Light Reflects', ref: 'Part 1 · p.62', chapterId: 'c7-04' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'ദഹനവും ശ്വസനവും', en: 'Digestion & Respiration', ref: 'Part 1 · p.81', chapterId: 'c7-05' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat in Daily Life', ref: 'Part 2 · p.111', chapterId: 'c7-06' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'രക്തപര്യയനം, വിസർജനം, നാഡീയ ഏകോപനം', en: 'Circulation, Excretion, Nerves', ref: 'Part 2 · p.127', chapterId: 'c7-07' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'ആകാശവിസ്മയങ്ങൾ', en: 'Wonders of the Sky', ref: 'Part 2 · p.145', chapterId: 'c7-08' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'പരിസ്ഥിതിയെ നോവിക്കാതെ', en: 'Eco-Friendly Living & Waste', ref: 'Part 2 · p.161', chapterId: 'c7-09' },
  { group: 'SCERT Class 7 Basic Science (10 Units)', ml: 'സുരക്ഷിതഭക്ഷണം', en: 'Safe Food & Preservation', ref: 'Part 2 · p.181', chapterId: 'c7-10' },

  // All 24 Rankfile Topics
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'അളവുകളും യൂണിറ്റുകളും', en: 'Measurements & Units', ref: 'p.391', chapterId: 'ch11' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ചലനം', en: 'Motion', ref: 'p.399', chapterId: 'ch12' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ചലന സമവാക്യങ്ങൾ', en: 'Equations of Motion', ref: 'p.409', chapterId: 'ch12' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ചലന നിയമങ്ങൾ', en: 'Laws of Motion', ref: 'p.412', chapterId: 'ch12' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'തരംഗ ചലനം', en: 'Wave Motion', ref: 'p.418', chapterId: 'ch13' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ശബ്ദം', en: 'Sound', ref: 'p.423', chapterId: 'ch13' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ബലം', en: 'Force', ref: 'p.435', chapterId: 'ch14' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'പ്രവൃത്തി, ഊർജം, പവർ', en: 'Work, Energy & Power', ref: 'p.441', chapterId: 'ch14' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ഗുരുത്വാകർഷണം', en: 'Gravitation', ref: 'p.448', chapterId: 'ch15' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ദ്രവബലങ്ങൾ', en: 'Forces in Fluids', ref: 'p.458', chapterId: 'ch15' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'താപം', en: 'Heat', ref: 'p.469', chapterId: 'ch16' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'സ്ഥിതവൈദ്യുതി', en: 'Static Electricity', ref: 'p.472', chapterId: 'ch17' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ധാരാവൈദ്യുതി', en: 'Current Electricity', ref: 'p.473', chapterId: 'ch17' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'വൈദ്യുതിപ്രവാഹത്തിന്റെ ഫലങ്ങൾ', en: 'Effects of Electric Current', ref: 'p.478', chapterId: 'ch17' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'കാന്തികത', en: 'Magnetism', ref: 'p.496', chapterId: 'ch18' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'വൈദ്യുതകാന്തിക ഫലം', en: 'Electromagnetic Effect', ref: 'p.500', chapterId: 'ch18' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'വൈദ്യുതകാന്തിക പ്രേരണം', en: 'Electromagnetic Induction', ref: 'p.503', chapterId: 'ch18' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'പ്രകാശത്തിന്റെ പ്രതിപതനം', en: 'Reflection of Light', ref: 'p.516', chapterId: 'ch19' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'അപവർത്തനം', en: 'Refraction', ref: 'p.518', chapterId: 'ch19' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'കാഴ്ച', en: 'Vision', ref: 'p.535', chapterId: 'ch19' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'പ്രകാശ പ്രകീർണനം, വിസരണം', en: 'Dispersion & Scattering', ref: 'p.538', chapterId: 'ch19' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'പ്രകാശ മലിനീകരണം', en: 'Light Pollution', ref: 'p.548', chapterId: 'ch19' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'ഊർജ പരിപാലനം', en: 'Energy Management', ref: 'p.549', chapterId: 'ch20' },
  { group: 'UPST / TTC Rankfile: Physics & Chemistry (24 Topics)', ml: 'രാസമാറ്റങ്ങൾ, ഭൗതികമാറ്റങ്ങൾ', en: 'Chemical & Physical Changes', ref: 'p.563', chapterId: 'ch20' }
];
