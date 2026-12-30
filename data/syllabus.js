/* Master Subject / Book Registry & 100% Coverage Topic Map (SCERT V, VI, VII + UPST/TTC Physics & Chem) */

export const SYLLABUS_PARTS = [
  {
    id: 'c5',
    short: 'Class 5 (8)',
    title: { ml: 'ക്ലാസ് 5 · അടിസ്ഥാനശാസ്ത്രം', en: 'SCERT Class 5 · Basic Science (Parts 1 & 2)' },
    subtitle: 'All 8 Units from uploaded SCERT Kerala Malayalam PDFs'
  },
  {
    id: 'c67',
    short: 'Class 6 & 7 (2)',
    title: { ml: 'ക്ലാസ് 6 & 7 · ജീവശാസ്ത്രവും രസതന്ത്രവും', en: 'SCERT Class 6 & 7 · Bio, Chem & Health' },
    subtitle: 'Core units from uploaded Class 6 & 7 Basic Science PDFs'
  },
  {
    id: 'phychem',
    short: 'UPST Phy & Chem (10)',
    title: { ml: 'UPST / TTC ഭൗതികശാസ്ത്രവും രസതന്ത്രവും', en: 'UPST / TTC Syllabus · Physics & Chemistry' },
    subtitle: '100% coverage of all 24 rankfile topics from your screenshots'
  }
];

export const CHAPTERS = [
  { id: 'ch01', num: '01', part: 'c5', file: 'chapter-01.js', thumb: 'eco', badge: 'Class 5 · Unit 1', title: { ml: 'ഒറ്റയല്ലൊരു ജീവിയും', en: 'No Living Being is Alone' }, hook: { ml: 'ആഹാരശൃംഖല, ആവാസം, പ്രകാശസംശ്ലേഷണം', en: 'Food chains, habitats, invasive species' }, tags: ['ecosystem', 'food chain', 'respiration', 'class 5'] },
  { id: 'ch02', num: '02', part: 'c5', file: 'chapter-02.js', thumb: 'disease', badge: 'Class 5 · Unit 2', title: { ml: 'വ്യാധികൾ പടരാതിരിക്കാൻ', en: 'Preventing Spread of Diseases' }, hook: { ml: 'സൂക്ഷ്മജീവികൾ, രോഗവാഹകർ, വാക്സിനുകൾ', en: 'Microbes, vectors, immunization chart' }, tags: ['disease', 'vaccine', 'fungi', 'class 5'] },
  { id: 'ch03', num: '03', part: 'c5', file: 'chapter-03.js', thumb: 'water', badge: 'Class 5 · Unit 3', title: { ml: 'ജലം നിത്യജീവിതത്തിൽ', en: 'Water in Daily Life' }, hook: { ml: 'സാർവിക ലായകം, അവസ്ഥാമാറ്റം, ജലസംരക്ഷണം', en: 'Universal solvent, states, buoyancy' }, tags: ['water', 'solvent', 'buoyancy', 'class 5'] },
  { id: 'ch04', num: '04', part: 'c5', file: 'chapter-04.js', thumb: 'seeds', badge: 'Class 5 · Unit 4', title: { ml: 'ജീവനുള്ള വിത്തുകൾ', en: 'Living Seeds' }, hook: { ml: 'മുളയ്ക്കൽ, വിത്തുവിതരണം, ഏക/ദ്വിബീജപത്രം', en: 'Germination, dispersal, monocot/dicot' }, tags: ['seed', 'germination', 'monocot', 'dicot', 'class 5'] },
  { id: 'ch05', num: '05', part: 'c5', file: 'chapter-05.js', thumb: 'sky', badge: 'Class 5 · Unit 5', title: { ml: 'കൈയെത്തും ദൂരത്ത് ആകാശം', en: 'Sky Within Reach' }, hook: { ml: 'ചന്ദ്രകലകൾ, ഇസ്രോ, തുമ്പ, ചന്ദ്രയാൻ', en: 'Moon phases, ISRO, Chandrayaan, Sputnik' }, tags: ['sky', 'moon', 'isro', 'space', 'class 5'] },
  { id: 'ch06', num: '06', part: 'c5', file: 'chapter-06.js', thumb: 'energy', badge: 'Class 5 · Unit 6', title: { ml: 'ഊർജസ്രോതസ്സുകൾ', en: 'Energy Sources' }, hook: { ml: 'ഇന്ധനങ്ങൾ, ഫോസിൽ, കാറ്റ്, ജലവൈദ്യുതി', en: 'Combustion, fossil fuels, wind, hydro' }, tags: ['energy', 'fuel', 'hydro', 'wind', 'class 5'] },
  { id: 'ch07', num: '07', part: 'c5', file: 'chapter-07.js', thumb: 'senses', badge: 'Class 5 · Unit 7', title: { ml: 'ഇന്ദ്രിയജാലം', en: 'World of Senses' }, hook: { ml: 'ജ്ഞാനേന്ദ്രിയങ്ങൾ, കണ്ണിന്റെ സ്ഥാനം, സ്നെല്ലൻ ചാർട്ട്', en: 'Sense organs, FOV, Snellen chart' }, tags: ['senses', 'eye', 'ear', 'skin', 'class 5'] },
  { id: 'ch08', num: '08', part: 'c5', file: 'chapter-08.js', thumb: 'animals', badge: 'Class 5 · Unit 8', title: { ml: 'ജന്തുജാലങ്ങൾ', en: 'World of Animals' }, hook: { ml: 'രൂപാന്തരണം, ഊത്തകയറ്റം, വിഷപ്പാമ്പുകൾ', en: 'Metamorphosis, snakes of Kerala, mammals' }, tags: ['animals', 'metamorphosis', 'snakes', 'class 5'] },

  { id: 'ch09', num: '09', part: 'c67', file: 'chapter-09.js', thumb: 'cell', badge: 'Class 6 · P1 & P2', title: { ml: 'ആഹാരം, കോശം, പൂവും ഫലവും', en: 'Nutrition, Cells & Reproduction' }, hook: { ml: 'പോഷണം, അസ്ഥികൂടം, സസ്യകോശം, മിശ്രിതങ്ങൾ', en: 'Cells, flower parts, skeleton, mixtures' }, tags: ['class 6', 'cell', 'flower', 'nutrition', 'mixture'] },
  { id: 'ch10', num: '10', part: 'c67', file: 'chapter-10.js', thumb: 'matter', badge: 'Class 7 · P1 & P2', title: { ml: 'ആസിഡ്-ബേസ്, ശരീരധർമ്മം, കൃഷി', en: 'Acids-Bases, Human Body & Farming' }, hook: { ml: 'ലിറ്റ്മസ്, pH, ദഹനം, രക്തം, പതിവയ്ക്കൽ', en: 'pH scale, digestion, heart, layering' }, tags: ['class 7', 'acid', 'base', 'ph', 'blood', 'heart'] },

  { id: 'ch11', num: '11', part: 'phychem', file: 'chapter-11.js', thumb: 'units', badge: 'Physics · Topic 1', title: { ml: 'അളവുകളും യൂണിറ്റുകളും', en: 'Measurements & Units' }, hook: { ml: 'SI അടിസ്ഥാന യൂണിറ്റുകൾ, ഉപകരണങ്ങൾ', en: '7 Base SI units, conversions, instruments' }, tags: ['measurements', 'units', 'si', 'physics'] },
  { id: 'ch12', num: '12', part: 'phychem', file: 'chapter-12.js', thumb: 'motion', badge: 'Physics · Topics 2–4', title: { ml: 'ചലനവും നിയമങ്ങളും', en: 'Motion, Equations & Laws' }, hook: { ml: 'v=u+at, ന്യൂട്ടന്റെ 3 നിയമങ്ങൾ, ആക്കം', en: 'Kinematics equations, Newton’s 3 laws' }, tags: ['motion', 'newton', 'inertia', 'class 6', 'physics'] },
  { id: 'ch13', num: '13', part: 'phychem', file: 'chapter-13.js', thumb: 'wave', badge: 'Physics · Topics 5–6', title: { ml: 'തരംഗചലനവും ശബ്ദവും', en: 'Wave Motion & Sound' }, hook: { ml: 'v=fλ, ആവൃത്തി, പ്രതിധ്വനി, അൾട്രാസൗണ്ട്', en: 'Waves, frequency, pitch, echo, ultrasound' }, tags: ['wave', 'sound', 'echo', 'physics'] },
  { id: 'ch14', num: '14', part: 'phychem', file: 'chapter-14.js', thumb: 'force', badge: 'Physics · Topics 7–8', title: { ml: 'ബലം, പ്രവൃത്തി, ഊർജം, പവർ', en: 'Force, Work, Energy & Power' }, hook: { ml: 'W=F×s, KE=½mv², PE=mgh, P=W/t', en: 'Force, friction, work, power, kWh' }, tags: ['force', 'work', 'energy', 'power', 'physics'] },
  { id: 'ch15', num: '15', part: 'phychem', file: 'chapter-15.js', thumb: 'grav', badge: 'Physics · Topics 9–10', title: { ml: 'ഗുരുത്വാകർഷണവും ദ്രവബലങ്ങളും', en: 'Gravitation & Forces in Fluids' }, hook: { ml: 'g=9.8, പ്ലവക്ഷമബലം, ആർക്കിമിഡീസ്, പാസ്കൽ', en: 'Gravity, buoyancy, Pascal, capillarity' }, tags: ['gravity', 'fluids', 'buoyancy', 'pascal', 'physics'] },
  { id: 'ch16', num: '16', part: 'phychem', file: 'chapter-16.js', thumb: 'heat', badge: 'Physics · Topic 11', title: { ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat & Thermal Physics' }, hook: { ml: '°C/°F/K, ചാലനം, സംവഹനം, വികിരണം', en: 'Scales, conduction, convection, radiation' }, tags: ['heat', 'temperature', 'class 7', 'physics'] },
  { id: 'ch17', num: '17', part: 'phychem', file: 'chapter-17.js', thumb: 'elec', badge: 'Physics · Topics 12–14', title: { ml: 'വൈദ്യുതിയും അതിന്റെ ഫലങ്ങളും', en: 'Electricity & Effects' }, hook: { ml: 'ഓം നിയമം V=IR, സീരീസ്/പാരലൽ, ഫ്യൂസ്', en: 'Static/Current, Ohm’s law, H=I²Rt' }, tags: ['electricity', 'ohm', 'fuse', 'class 7', 'physics'] },
  { id: 'ch18', num: '18', part: 'phychem', file: 'chapter-18.js', thumb: 'mag', badge: 'Physics · Topics 15–17', title: { ml: 'കാന്തികതയും പ്രേരണവും', en: 'Magnetism & EM Induction' }, hook: { ml: 'മോട്ടോർ, ജനറേറ്റർ, ട്രാൻസ്‌ഫോർമർ, ഫ്ലമിങ്', en: 'Magnetism, electromagnet, EMI, AC/DC' }, tags: ['magnetism', 'motor', 'generator', 'class 6', 'physics'] },
  { id: 'ch19', num: '19', part: 'phychem', file: 'chapter-19.js', thumb: 'light', badge: 'Physics · Topics 18–22', title: { ml: 'പ്രകാശം, കാഴ്ച, മലിനീകരണം', en: 'Light, Vision & Light Pollution' }, hook: { ml: 'പ്രതിപതനം, അപവർത്തനം, പ്രിസം, വിസരണം', en: 'Reflection, refraction, dispersion, eye' }, tags: ['light', 'vision', 'prism', 'class 7', 'physics'] },
  { id: 'ch20', num: '20', part: 'phychem', file: 'chapter-20.js', thumb: 'chem', badge: 'Phy 23 + Chemistry', title: { ml: 'ഊർജ പരിപാലനവും രാസമാറ്റങ്ങളും', en: 'Energy Management & Chemical Changes' }, hook: { ml: 'കലോറിക മൂല്യം, ഭൗതിക/രാസ മാറ്റങ്ങൾ', en: 'Green energy, physical vs chemical change' }, tags: ['energy management', 'chemical change', 'physical change', 'class 6', 'chemistry'] }
];

/* 100% Coverage Topic Registry (Every uploaded textbook unit + all 24 rankfile headings!) */
export const SYLLABUS_TOPICS = [
  // Class 5 SCERT PDFs
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ഒറ്റയല്ലൊരു ജീവിയും', en: 'No Living Being is Alone', ref: 'Part 1 · p.07', chapterId: 'ch01' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'വ്യാധികൾ പടരാതിരിക്കാൻ', en: 'Preventing Spread of Diseases', ref: 'Part 1 · p.27', chapterId: 'ch02' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ജലം നിത്യജീവിതത്തിൽ', en: 'Water in Daily Life', ref: 'Part 1 · p.39', chapterId: 'ch03' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ജീവനുള്ള വിത്തുകൾ', en: 'Living Seeds', ref: 'Part 1 · p.57', chapterId: 'ch04' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'കൈയെത്തും ദൂരത്ത് ആകാശം', en: 'Sky Within Reach', ref: 'Part 2 · p.87', chapterId: 'ch05' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ഊർജസ്രോതസ്സുകൾ', en: 'Energy Sources', ref: 'Part 2 · p.108', chapterId: 'ch06' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ഇന്ദ്രിയജാലം', en: 'World of Senses', ref: 'Part 2 · p.122', chapterId: 'ch07' },
  { group: 'SCERT Class 5 Basic Science (Parts 1 & 2)', ml: 'ജന്തുജാലങ്ങൾ', en: 'World of Animals', ref: 'Part 2 · p.138', chapterId: 'ch08' },

  // Class 6 SCERT PDFs
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'ആഹാരത്തിലൂടെ ആരോഗ്യം', en: 'Health Through Food', ref: 'Part 1 · p.07', chapterId: 'ch09' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'കാന്തികലോകത്തെ അദ്ഭുതം', en: 'Wonders of Magnetism', ref: 'Part 1 · p.25', chapterId: 'ch18' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'നിവർന്നുനിൽക്കാം', en: 'Let Us Stand Upright', ref: 'Part 1 · p.42', chapterId: 'ch09' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'പൂക്കാം കായ്ക്കാം', en: 'Flowers & Fruits', ref: 'Part 1 · p.59', chapterId: 'ch09' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'പദാർഥങ്ങളുടെ കൂട്ടായ്മ', en: 'Mixtures & Separation', ref: 'Part 1 · p.78', chapterId: 'ch09' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'ജീവന്റെ കുഞ്ഞറകൾ', en: 'Cells — Building Blocks', ref: 'Part 2 · p.103', chapterId: 'ch09' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'മാറ്റങ്ങളുടെ ലോകം', en: 'World of Changes', ref: 'Part 2 · p.116', chapterId: 'ch20' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'ചലനം നിത്യജീവിതത്തിൽ', en: 'Motion in Daily Life', ref: 'Part 2 · p.134', chapterId: 'ch12' },
  { group: 'SCERT Class 6 Basic Science (Parts 1 & 2)', ml: 'മാറ്റാം ജീവിതശൈലി നല്ല നാളേയ്ക്കായ്', en: 'Lifestyle Diseases', ref: 'Part 2 · p.150', chapterId: 'ch09' },

  // Class 7 SCERT PDFs
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'വിളയിക്കാം നൂറുമേനി', en: 'Reaping Bountiful Harvest', ref: 'Part 1 · p.07', chapterId: 'ch10' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'ആസിഡുകളും ബേസുകളും', en: 'Acids and Bases', ref: 'Part 1 · p.27', chapterId: 'ch10' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'വൈദ്യുതിയുടെ ലോകം', en: 'World of Electricity', ref: 'Part 1 · p.43', chapterId: 'ch17' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'പ്രകാശം പ്രതിപതിക്കുമ്പോൾ', en: 'When Light Reflects', ref: 'Part 1 · p.62', chapterId: 'ch19' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'ദഹനവും ശ്വസനവും', en: 'Digestion & Respiration', ref: 'Part 1 · p.81', chapterId: 'ch10' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'താപം നിത്യജീവിതത്തിൽ', en: 'Heat in Daily Life', ref: 'Part 2 · p.111', chapterId: 'ch16' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'രക്തപര്യയനം, വിസർജനം, നാഡീയ ഏകോപനം', en: 'Circulation, Excretion, Nerves', ref: 'Part 2 · p.127', chapterId: 'ch10' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'ആകാശവിസ്മയങ്ങൾ', en: 'Wonders of the Sky', ref: 'Part 2 · p.145', chapterId: 'ch05' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'പരിസ്ഥിതിയെ നോവിക്കാതെ', en: 'Without Hurting Nature', ref: 'Part 2 · p.161', chapterId: 'ch01' },
  { group: 'SCERT Class 7 Basic Science (Parts 1 & 2)', ml: 'സുരക്ഷിതഭക്ഷണം', en: 'Safe Food', ref: 'Part 2 · p.181', chapterId: 'ch10' },

  // All 24 Rankfile Topics from User Screenshots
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
