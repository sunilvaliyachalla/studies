export default {
  id: 'ch04',
  num: '04',
  simId: 'seeds',
  title: { ml: 'ജീവനുള്ള വിത്തുകൾ', en: 'Living Seeds' },
  modes: {
    easy: [
      {
        ask: { ml: 'ഏകബീജപത്ര (Monocot) vs ദ്വിബീജപത്ര (Dicot) സവിശേഷതകൾ ഡാഷ് ബോക്സിൽ വയ്ക്കൂ.', en: 'Build the Monocot & Dicot feature board.' },
        visual: {
          type: 'tiles', cols: 2,
          slots: [
            { id: 'm1', label: { ml: 'ഏകബീജപത്ര വേര്', en: 'Monocot Root' }, accepts: 'fib' },
            { id: 'd1', label: { ml: 'ദ്വിബീജപത്ര വേര്', en: 'Dicot Root' }, accepts: 'tap' },
            { id: 'm2', label: { ml: 'ഏകബീജപത്ര സിരാവിന്യാസം', en: 'Monocot Venation' }, accepts: 'par' },
            { id: 'd2', label: { ml: 'ദ്വിബീജപത്ര സിരാവിന്യാസം', en: 'Dicot Venation' }, accepts: 'ret' }
          ],
          tiles: [
            { id: 'ret', label: { ml: 'ജാലികാ സിരാവിന്യാസം', en: 'Reticulate' }, color: 'p' },
            { id: 'fib', label: { ml: 'നാരുവേരുപടലം', en: 'Fibrous root' }, color: 's' },
            { id: 'par', label: { ml: 'സമാന്തര സിരാവിന്യാസം', en: 'Parallel' }, color: 'y' },
            { id: 'tap', label: { ml: 'തായ്‌വേരുപടലം', en: 'Taproot' }, color: 'g' }
          ]
        },
        examTip: { ml: 'വേര് → സിരാവിന്യാസം ബന്ധം UPST പരീക്ഷകളിൽ ആവർത്തിച്ചു ചോദിക്കുന്നു!', en: 'Exam Favorite: Fibrous root ↔ Parallel venation ↔ 1 Cotyledon (Monocot).' }
      }
    ],
    try: [
      {
        ask: { ml: 'ബട്ടണുകൾ ഓണും ഓഫും ആക്കി വിത്ത് മുളയ്ക്കാൻ സൂര്യപ്രകാശം വേണോ എന്ന് പരിശോധിക്കൂ!', en: 'Toggle Water, Air, Warmth & Light to test what is essential for germination.' },
        visual: { type: 'sim', simId: 'seeds' },
        bullets: [
          { ml: 'ജലം + വായു + അനുയോജ്യമായ താപം എന്നിവ നിർബന്ധം.', en: 'Water + Air (O₂) + Warmth are mandatory.' },
          { ml: 'വിത്ത് മുളയ്ക്കാൻ സൂര്യപ്രകാശം ആവശ്യമില്ല (ഇല വരുന്നതുവരെ ബീജപത്രം ഭക്ഷണം നൽകും).', en: 'Sunlight is NOT required for germination!' }
        ]
      }
    ],
    spot: [
      {
        ask: { ml: 'സസ്യങ്ങളെ ഏകബീജപത്ര / ദ്വിബീജപത്ര സസ്യങ്ങളായി തരംതിരിക്കൂ.', en: 'Sort plants into Monocots (1 cotyledon) and Dicots (2 cotyledons).' },
        visual: {
          type: 'classifier',
          buckets: [{ id: 'mono', label: { ml: 'ഏകബീജപത്രം (Monocot)', en: 'Monocot' } }, { id: 'di', label: { ml: 'ദ്വിബീജപത്രം (Dicot)', en: 'Dicot' } }],
          items: [
            { id: '1', label: { ml: 'ചോളം / Maize', en: 'Maize' }, bucket: 'mono', color: 'y' },
            { id: '2', label: { ml: 'പയർ / Pea', en: 'Pea / Bean' }, bucket: 'di', color: 'g' },
            { id: '3', label: { ml: 'തെങ്ങ് / Coconut', en: 'Coconut' }, bucket: 'mono', color: 's' },
            { id: '4', label: { ml: 'മാവ് / Mango', en: 'Mango' }, bucket: 'di', color: 'p' },
            { id: '5', label: { ml: 'നെല്ല് / Paddy', en: 'Paddy' }, bucket: 'mono', color: 'y' },
            { id: '6', label: { ml: 'പ്ലാവ് / Jackfruit', en: 'Jackfruit' }, bucket: 'di', color: 'g' }
          ]
        }
      }
    ],
    why: [
      {
        ask: { ml: 'അപ്പൂപ്പൻതാടി (Milkweed/Dandelion) വിത്തുകൾ വിതരണം ചെയ്യപ്പെടുന്നത് ഏത് മാർഗം?', en: 'How are Appooppanthadi seeds dispersed?' },
        visual: { type: 'figure', simId: 'seeds' },
        check: {
          kind: 'mcq',
          options: [{ ml: 'കാറ്റിലൂടെ (Wind)', en: 'By Wind' }, { ml: 'ജലത്തിലൂടെ (Water)', en: 'By Water' }, { ml: 'പൊട്ടിത്തെറിക്കൽ (Explosion)', en: 'By Explosion' }],
          answer: 0,
          explain: { ml: 'ഭാരം കുറഞ്ഞതും രോമങ്ങളുള്ളതുമായതിനാൽ കാറ്റിലൂടെ ദൂരത്തേക്ക് പറക്കുന്നു.', en: 'Light weight and silky hairs help wind carry them far.' }
        }
      }
    ]
  },
  quiz: [
    { q: { ml: 'വിത്തുമുളയ്ക്കാൻ അത്യാവശ്യമല്ലാത്ത ഘടകം ഏത്?', en: 'Which factor is NOT necessary for seed germination?' }, options: [{ ml: 'ജലം', en: 'Water' }, { ml: 'വായു', en: 'Air' }, { ml: 'സൂര്യപ്രകാശം', en: 'Sunlight' }, { ml: 'അനുയോജ്യമായ താപം', en: 'Suitable warmth' }], answer: 2, explain: { ml: 'ഇല മുളയ്ക്കുന്നതുവരെ ബീജപത്രത്തിലെ/ബീജാന്നത്തിലെ ഭക്ഷണം ഉപയോഗിക്കുന്നു.', en: 'Seeds germinate in the dark using stored food in cotyledons/endosperm.' } },
    { q: { ml: 'പയർ വിത്തിൽ എത്ര ബീജപത്രങ്ങൾ (Cotyledons) ഉണ്ട്?', en: 'How many cotyledons does a pea/bean seed have?' }, options: [{ ml: '1', en: '1' }, { ml: '2', en: '2' }, { ml: '3', en: '3' }, { ml: '0', en: '0' }], answer: 1, explain: { ml: 'പയർ ദ്വിബീജപത്ര (Dicot) സസ്യമാണ്.', en: 'Pea is a dicot plant with 2 cotyledons.' } },
    { q: { ml: 'സമാന്തര സിരാവിന്യാസമുള്ള സസ്യത്തിന് ഏത് തരം വേരാണ് ഉണ്ടാവുക?', en: 'Root type in a plant with parallel venation?' }, options: [{ ml: 'തായ്‌വേരുപടലം', en: 'Taproot' }, { ml: 'നാരുവേരുപടലം', en: 'Fibrous root' }, { ml: 'ഊന്നുവേര്', en: 'Prop root' }, { ml: 'വായുവേര്', en: 'Aerial root' }], answer: 1, explain: { ml: 'ഏകബീജപത്രസസ്യങ്ങൾക്ക് സമാന്തര സിരാവിന്യാസവും നാരുവേരുപടലവുമാണ്.', en: 'Parallel venation always pairs with fibrous roots.' } },
    { q: { ml: 'വിത്തുവിതരണം നടക്കാനുള്ള പ്രധാന കാരണം?', en: 'Why is seed dispersal important?' }, options: [{ ml: 'ഭംഗിക്ക് വേണ്ടി', en: 'For beauty' }, { ml: 'മണ്ണ്, വെള്ളം, വെളിച്ചം എന്നിവയ്ക്കുള്ള മത്സരം കുറയ്ക്കാൻ', en: 'To avoid overcrowding & competition' }, { ml: 'മഴ പെയ്യാൻ', en: 'To bring rain' }, { ml: 'പൂക്കൾ ഉണ്ടാകാൻ', en: 'To make flowers' }], answer: 1, explain: { ml: 'ഒരിടത്തു തന്നെ മുളച്ചാൽ ആവശ്യത്തിന് സൂര്യപ്രകാശവും ധാതുക്കളും ലഭിക്കില്ല.', en: 'Spreading reduces competition for soil, water & sunlight.' } },
    { q: { ml: 'വെള്ളത്തിലൂടെ വിത്തുവിതരണം നടക്കുന്നതിന് ഉദാഹരണം?', en: 'Example of seed dispersal by water?' }, options: [{ ml: 'തേങ്ങ (Coconut)', en: 'Coconut' }, { ml: 'അപ്പൂപ്പൻതാടി', en: 'Appooppanthadi' }, { ml: 'ആവക്കാഡോ', en: 'Avocado' }, { ml: 'കശാപ്പുകത്തി', en: 'Balsam' }], answer: 0, explain: { ml: 'നാരുള്ള പുറന്തോട് തേങ്ങയെ ജലത്തിൽ പൊങ്ങിക്കിടക്കാൻ സഹായിക്കുന്നു.', en: 'Coconut’s fibrous husk keeps it buoyant in water.' } }
  ]
};
