export default {
  id: 'ch08',
  num: '08',
  simId: 'animals',
  title: { ml: 'ജന്തുജാലങ്ങൾ', en: 'World of Animals' },
  modes: {
    easy: [
      {
        ask: { ml: 'ആന്റ് ലയൺ ലേസ്‌വിങ്ങിന്റെ (കുഴിയാന) പൂർണ്ണ രൂപാന്തരണ ഘട്ടങ്ങൾ ക്രമത്തിൽ വയ്ക്കൂ.', en: 'Build the complete metamorphosis lifecycle of the Antlion (കുഴിയാന).' },
        visual: {
          type: 'tiles', cols: 4,
          slots: [
            { id: 's1', label: { ml: '1', en: '1' }, accepts: 'egg' },
            { id: 's2', label: { ml: '2', en: '2' }, accepts: 'larva' },
            { id: 's3', label: { ml: '3', en: '3' }, accepts: 'pupa' },
            { id: 's4', label: { ml: '4', en: '4' }, accepts: 'adult' }
          ],
          tiles: [
            { id: 'pupa', label: { ml: 'പ്യൂപ്പ', en: 'Pupa' }, color: 's' },
            { id: 'egg', label: { ml: 'മുട്ട (Egg)', en: 'Egg' }, color: 'y' },
            { id: 'adult', label: { ml: 'Antlion Lacewing', en: 'Adult' }, color: 'g' },
            { id: 'larva', label: { ml: 'ലാർവ (കുഴിയാന)', en: 'Larva' }, color: 'p' }
          ]
        },
        examTip: { ml: 'പാറ്റയുടെ ജീവിതചക്രം: മുട്ട → നിംഫ് → പാറ്റ (പ്യൂപ്പ ഘട്ടമില്ല! പുറംചട്ട പൊഴിക്കുന്നു / Moulting).', en: 'Cockroach has incomplete metamorphosis: Egg → Nymph → Adult (no pupa).' }
      }
    ],
    try: [
      {
        ask: { ml: 'മത്സ്യങ്ങളിലെ ഊത്തകയറ്റവും കേരളത്തിലെ 5 വിഷപ്പാമ്പുകളെയും ടാപ്പ് ചെയ്ത് പഠിക്കൂ.', en: 'Explore Kerala’s 5 venomous snakes & fish spawning migration (ഊത്തകയറ്റം).' },
        visual: {
          type: 'flow', title: { ml: 'കേരളത്തിലെ 5 വിഷപ്പാമ്പുകൾ (SCERT V)', en: '5 Venomous Snakes of Kerala' },
          steps: [
            { badge: '1', label: { ml: 'മൂർഖൻ (Cobra)', en: 'Cobra' }, detail: { ml: 'വികസിപ്പിക്കാവുന്ന പത്തി; പിൻഭാഗത്ത് പരസ്പര ബന്ധിതമായ 2 വളയങ്ങൾ', en: 'Hood with spectacle mark' } },
            { badge: '2', label: { ml: 'രാജവെമ്പാല', en: 'King Cobra' }, detail: { ml: 'പത്തിയിൽ ∧ അടയാളം; 5 മീറ്റർ വരെ നീളം', en: 'Chevron ∧ mark on hood; up to 5m' } },
            { badge: '3', label: { ml: 'ശംഖുവരയൻ', en: 'Common Krait' }, detail: { ml: 'കറുത്ത ശരീരത്തിൽ കുറുകെ തെളിഞ്ഞ വെള്ള വരകൾ', en: 'Black body with white cross-bands' } },
            { badge: '4', label: { ml: 'അണലി', en: 'Russell’s Viper' }, detail: { ml: 'ത്രികോണാകൃതിയിലുള്ള തല; ചങ്ങലപോലെയുള്ള പുള്ളികൾ', en: 'Triangular head; chain-like oval spots' } },
            { badge: '5', label: { ml: 'കടൽപ്പാമ്പ്', en: 'Sea Snake' }, detail: { ml: 'പരന്ന തുഴപോലെയുള്ള വാൽ; ഇരുണ്ട വളയങ്ങൾ', en: 'Flat paddle-like tail; dark rings' } }
          ]
        }
      }
    ],
    spot: [
      {
        ask: { ml: 'ജീവികളെ ഉഭയജീവികൾ (Amphibians) vs സസ്തനികൾ (Mammals) ആയി വേർതിരിക്കൂ.', en: 'Sort animals into Amphibians and Mammals.' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'amp', label: { ml: 'ഉഭയജീവികൾ (Amphibians)', en: 'Amphibians' } }, { id: 'mam', label: { ml: 'സസ്തനികൾ (Mammals)', en: 'Mammals' } }],
          items: [
            { id: '1', label: { ml: 'സിസിലിയൻ (കുരുടി)', en: 'Caecilian' }, bucket: 'amp', color: 'g' },
            { id: '2', label: { ml: 'തിമിംഗലം', en: 'Whale' }, bucket: 'mam', color: 's' },
            { id: '3', label: { ml: 'വവ്വാൽ (Bat)', en: 'Bat' }, bucket: 'mam', color: 'y' },
            { id: '4', label: { ml: 'തവള', en: 'Frog' }, bucket: 'amp', color: 'g' },
            { id: '5', label: { ml: 'ഡോൾഫിൻ', en: 'Dolphin' }, bucket: 'mam', color: 's' },
            { id: '6', label: { ml: 'നീർനായ', en: 'Otter' }, bucket: 'mam', color: 'w' }
          ]
        },
        examTip: { ml: 'സിസിലിയനുകൾ (കുരുടികൾ) പാമ്പല്ല, ഉഭയജീവികളാണ്! തിമിംഗലം, ഡോൾഫിൻ, വവ്വാൽ എന്നിവ സസ്തനികളാണ്.', en: 'Trap Alert: Caecilians are amphibians (not snakes). Whales, dolphins & bats are mammals!' }
      }
    ],
    why: [
      {
        ask: { ml: 'കേരള തീരങ്ങളിൽ ജൂൺ–ജൂലൈ മാസങ്ങളിൽ ട്രോളിംഗ് നിരോധനം ഏർപ്പെടുത്തുന്നത് എന്തിനാണ്?', en: 'Why does Kerala enforce a trawling ban during June–July?' },
        visual: { type: 'thumb', preset: 'animals' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'മത്സ്യങ്ങളുടെ പ്രജനനകാലം / മുട്ടയിടുന്ന സമയം (ഊത്തകയറ്റം) സംരക്ഷിക്കാൻ', en: 'To protect spawning season & fish stocks' }, { ml: 'മഴ കൂടുതലായതിനാൽ മാത്രം', en: 'Only because of rain' }, { ml: 'ഇന്ധനം ലാഭിക്കാൻ', en: 'To save diesel' }],
          answer: 0,
          explain: { ml: 'കാലവർഷത്തിൽ മുട്ടയിടാൻ മത്സ്യങ്ങൾ നടത്തുന്ന യാത്രയാണ് ഊത്തകയറ്റം. മത്സ്യസമ്പത്ത് സംരക്ഷിക്കാനാണ് നിരോധനം.', en: 'Monsoon is the breeding season; protecting gravid fish sustains marine biodiversity.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'കുഴിയാന ഏത് പ്രാണിയുടെ ലാർവയാണ്?', en: 'Antlion (കുഴിയാന) is the larva of?' }, options: [{ ml: 'പാറ്റ', en: 'Cockroach' }, { ml: 'ആന്റ് ലയൺ ലേസ്‌വിങ്', en: 'Antlion lacewing' }, { ml: 'തുമ്പി', en: 'Dragonfly' }, { ml: 'കൊതുക്', en: 'Mosquito' }], answer: 1, explain: { ml: 'പൂഴിമണ്ണിൽ ഫണൽ ആകൃതിയിൽ കുഴിയുണ്ടാക്കി ഉറുമ്പിനെ പിടിക്കുന്നു.', en: 'It makes a funnel-shaped sand pit to trap ants.' } },
    { q: { ml: 'കൃഷിയിടങ്ങളിൽ കീടങ്ങളെ അകറ്റാൻ ഇടവിളയായി വളർത്താവുന്ന ചെടി (SCERT V)?', en: 'Flower intercropped to repel pests per SCERT V?' }, options: [{ ml: 'ചെണ്ടുമല്ലി (Marigold)', en: 'Marigold' }, { ml: 'റോസ്', en: 'Rose' }, { ml: 'താമര', en: 'Lotus' }, { ml: 'മുല്ല', en: 'Jasmine' }], answer: 0, explain: { ml: 'ചെണ്ടുമല്ലി ഉൽപാദിപ്പിക്കുന്ന രാസവസ്തുക്കൾ കീടങ്ങളെ അകറ്റുന്നു.', en: 'Marigold chemicals naturally repel pests.' } },
    { q: { ml: 'കേരളത്തിൽ കണ്ടുവരുന്ന ‘കുരുടികൾ’ (Caecilians) ഏത് വിഭാഗത്തിൽപ്പെടുന്നു?', en: 'Caecilians (കുരുടികൾ) belong to which group?' }, options: [{ ml: 'ഉരഗം (Snake)', en: 'Reptiles' }, { ml: 'ഉഭയജീവി (Amphibian)', en: 'Amphibians' }, { ml: 'മത്സ്യം', en: 'Fishes' }, { ml: 'സസ്തനി', en: 'Mammals' }], answer: 1, explain: { ml: 'കാഴ്ചയിൽ പാമ്പുപോലെ തോന്നുമെങ്കിലും ഇവ ഉഭയജീവികളാണ്.', en: 'They are legless amphibians with skin-covered eyes.' } },
    { q: { ml: 'പത്തിയിൽ തെളിഞ്ഞ ∧ അടയാളമുള്ള വിഷപ്പാമ്പ്?', en: 'Venomous snake with ∧ mark on its hood?' }, options: [{ ml: 'മൂർഖൻ', en: 'Cobra' }, { ml: 'രാജവെമ്പാല (King Cobra)', en: 'King Cobra' }, { ml: 'അണലി', en: 'Viper' }, { ml: 'ശംഖുവരയൻ', en: 'Krait' }], answer: 1, explain: { ml: '5 മീറ്റർ വരെ നീളമുള്ള രാജവെമ്പാലയാണ് ലോകത്തിലെ ഏറ്റവും വലിയ വിഷപ്പാമ്പ്.', en: 'King Cobra grows up to 5m long.' } },
    { q: { ml: 'പാമ്പുകടിയേറ്റാൽ ചെയ്യരുതാത്ത കാര്യം?', en: 'What should NEVER be done after a snakebite?' }, options: [{ ml: 'ഉടനെ ആശുപത്രിയിൽ എത്തിക്കുക', en: 'Take to hospital immediately' }, { ml: 'രോഗിയെ ശാന്തനാക്കുക', en: 'Keep patient calm' }, { ml: 'കടിയേറ്റ ഭാഗം മുറിച്ച് വിഷം വലിച്ചെടുക്കുക', en: 'Cut wound and suck venom' }, { ml: 'കടിയേറ്റ ഭാഗം അനക്കാതിരിക്കുക', en: 'Keep limb still' }], answer: 2, explain: { ml: 'മുറിവുണ്ടാക്കുന്നതും വിഷം വലിച്ചെടുക്കുന്നതും അത്യന്തം അപകടകരമാണ്.', en: 'Cutting or sucking venom worsens injury and delays hospital care.' } }
  ]
};
