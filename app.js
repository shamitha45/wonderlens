(() => {
  'use strict';

  // =========================================================================
  // 1. Rich Landmark Knowledge Base (4 Pre-Loaded Samples + Extra Demo Matches)
  // =========================================================================
  const SAMPLE_IDS = ['taj-mahal', 'colosseum', 'machu-picchu', 'fushimi-inari'];

  const LANDMARKS = {
    'taj-mahal': {
      id: 'taj-mahal',
      name: 'Taj Mahal',
      location: 'Agra, Uttar Pradesh',
      country: 'India',
      coordinates: '27.1751° N, 78.0421° E',
      eraBuilt: '1632 – 1653 CE',
      architecturalStyle: 'Mughal Architecture (Persian, Islamic & Indian)',
      tagline: 'An ivory-white marble poem of symmetry rising beside the Yamuna River.',
      image: 'assets/taj-mahal.jpg',
      accent: '#FF5E4D',
      accent2: '#F59E0B',
      softBg: '#FFF1EF',
      tags: ['UNESCO World Heritage', 'New 7 Wonders', 'Mughal Era'],
      trivia: 'The four outer minarets lean slightly outward so that in an earthquake they would fall away from the central tomb rather than onto it.',
      overviewSummary:
        'Commissioned in 1632 by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal, the Taj Mahal blends Persian pishtaq arches, delicate pietra dura semi-precious stone inlays, and perfectly balanced charbagh paradise gardens. Its Makrana marble subtly shifts hue with the sky—blushing pale pink at dawn, dazzling white at noon, and glowing amber under moonlight.',
      snapshot: [
        { label: 'Best Season', value: 'October – March (cool mornings)' },
        { label: 'Ideal Visit', value: '2.5 – 3 hours at sunrise' },
        { label: 'Craftspeople', value: '~20,000 artisans & 1,000 elephants' },
        { label: 'Protected Status', value: 'UNESCO Site (1983)' }
      ],
      timeline: [
        {
          year: '1631',
          title: 'Empress Mumtaz Mahal Passes',
          description:
            'Following the death of Mumtaz Mahal in Burhanpur, Emperor Shah Jahan resolved to build a mausoleum unmatched anywhere on Earth, selecting a bend along the Yamuna River in Agra.'
        },
        {
          year: '1632 – 1648',
          title: 'The Marble Mausoleum Rises',
          description:
            'Under chief architect Ustad Ahmad Lahori, teams transported luminous white marble from Makrana in Rajasthan alongside jasper, jade, lapis lazuli, and turquoise from across Asia.'
        },
        {
          year: '1653',
          title: 'Complex & Gardens Completed',
          description:
            'The flanking red-sandstone mosque, jawab guesthouse, monumental gateway, and four-part charbagh reflecting gardens reached completion after more than two decades.'
        },
        {
          year: '1900s – Present',
          title: 'Conservation & Global Icon',
          description:
            'After British-era garden restorations and modern environmental protections (including restricting nearby polluting vehicles), the Taj Mahal welcomes millions of visitors each year.'
        }
      ],
      highlights: [
        {
          badge: 'Best Photo Spot',
          title: 'Central Reflecting Pool & Diana Bench',
          description:
            'Standing along the raised marble lotus tank captures the iconic mirror reflection framed by manicured cypress trees.',
          secret: 'Arrive right as the East Gate opens at sunrise—the northernmost side of the pool often clears first while tour groups gather at the front bench.'
        },
        {
          badge: 'Artisan Detail',
          title: 'Pietra Dura Floral Inlays',
          description:
            'Thousands of hand-cut semi-precious stones—carnelian, malachite, and lapis—are inlaid flush into the marble walls with invisible seams.',
          secret: 'Look closely at the Quranic calligraphy around the main arch: the lettering grows subtly larger higher up so it appears uniform in size from the ground.'
        },
        {
          badge: 'Hidden Perspective',
          title: 'Mehtab Bagh Across the River',
          description:
            'Directly opposite the Taj on the northern bank of the Yamuna lies the "Moonlight Garden," originally built to align with the mausoleum axis.',
          secret: 'Legend spoke of a "Black Taj Mahal" planned on this bank, though excavations revealed it was actually a garden pool designed to mirror the white marble at night.'
        }
      ],
      suggestedPrompts: [
        'Why does the Taj Mahal change color during the day?',
        'What is the optical illusion on the main gateway?',
        'Best sunrise photography tips?',
        'What are the twin red buildings beside it?'
      ],
      qaKnowledge: {
        color:
          'Makrana marble is faintly translucent and reflects ambient light. At dawn it absorbs warm pink light, at midday it gleams pure ivory-white, at sunset it turns apricot-gold, and under a full moon it glows silver-blue.',
        illusion:
          'Two famous optical illusions appear here: as you walk through the Great Gate, the Taj appears to shrink rather than grow due to framing perspective, and the vertical calligraphy increases in letter size toward the top so every line reads at equal scale from below.',
        photo:
          'Enter via the East Gate 30 minutes before sunrise, bring a wide-angle lens (24mm) for the reflecting pool, and visit Mehtab Bagh across the Yamuna at sunset for uncrowded golden silhouettes.',
        twin:
          'The red sandstone building on the west is an active mosque, while the identical building on the east is the Jawab ("answer"), built purely to preserve flawless Mughal architectural symmetry.'
      },
      quiz: [
        {
          question: 'Why were the four outer minarets of the Taj Mahal built leaning slightly outward?',
          options: [
            'To improve acoustics during calls to prayer',
            'So they would fall away from the central tomb in an earthquake',
            'To compensate for soft Yamuna river soil',
            'To align with the winter solstice sunrise'
          ],
          correctIndex: 1,
          explanation:
            'Architects tilted the minarets roughly 2 inches outward so seismic collapse would spare the main marble mausoleum.'
        },
        {
          question: 'Where was the luminous white marble used on the Taj Mahal quarried?',
          options: [
            'Carrara, Italy',
            'Makrana, Rajasthan',
            'Jaipur, India',
            'Isfahan, Persia'
          ],
          correctIndex: 1,
          explanation:
            'Over 1,000 elephants and bullock carts hauled translucent white marble roughly 400 km from Makrana in Rajasthan.'
        },
        {
          question: 'What is the name of the moonlight garden located directly across the Yamuna River?',
          options: [
            'Shalimar Bagh',
            'Mehtab Bagh',
            'Humayun Terrace',
            'Nishat Garden'
          ],
          correctIndex: 1,
          explanation:
            'Mehtab Bagh ("Moonlight Garden") aligns perfectly with the Taj Mahal axis on the northern riverbank.'
        }
      ]
    },

    colosseum: {
      id: 'colosseum',
      name: 'Colosseum',
      location: 'Piazza del Colosseo, Rome',
      country: 'Italy',
      coordinates: '41.8902° N, 12.4922° E',
      eraBuilt: '72 – 80 CE',
      architecturalStyle: 'Ancient Roman Classical (Flavian Dynasty)',
      tagline: 'The monumental travertine amphitheatre that staged Rome’s grandest spectacles.',
      image: 'assets/colosseum.jpg',
      accent: '#E07A22',
      accent2: '#C2410C',
      softBg: '#FFF4EA',
      tags: ['UNESCO World Heritage', 'Ancient Rome', 'New 7 Wonders'],
      trivia: 'The arena originally had 80 numbered entrance arches, allowing 50,000+ spectators to fill or evacuate the stadium in under 15 minutes.',
      overviewSummary:
        'Constructed under Emperors Vespasian and Titus on the drained lakebed of Nero’s Golden House, the Flavian Amphitheatre—known worldwide as the Colosseum—remains the largest ancient amphitheatre ever built. Its four-tiered facade stacks Doric, Ionic, and Corinthian columns over an ingenious network of travertine vaults and subterranean stage machinery.',
      snapshot: [
        { label: 'Best Season', value: 'April – May & Sept – Oct' },
        { label: 'Capacity', value: '50,000 – 80,000 spectators' },
        { label: 'Ideal Visit', value: '2 – 2.5 hours (incl. Arena Floor)' },
        { label: 'Original Name', value: 'Amphitheatrum Flavium' }
      ],
      timeline: [
        {
          year: '72 CE',
          title: 'Vespasian Breaks Ground',
          description:
            'Seeking to return imperial land to the Roman public after Nero’s reign, Emperor Vespasian began building the amphitheatre using spoils from the Judean campaign.'
        },
        {
          year: '80 CE',
          title: '100-Day Inaugural Games',
          description:
            'Emperor Titus inaugurated the completed arena with 100 consecutive days of spectacles, including mock naval battles before the underground chambers were added.'
        },
        {
          year: '81 – 96 CE',
          title: 'The Hypogeum Underground Added',
          description:
            'Emperor Domitian constructed the two-level subterranean labyrinth of trapdoors, pulleys, and animal lifts beneath the wooden arena floor.'
        },
        {
          year: '1349 – Present',
          title: 'Earthquakes, Quarrying & Preservation',
          description:
            'A major 1349 earthquake collapsed the outer southern wall, and medieval builders reused fallen stones until Pope Benedict XIV consecrated the site in 1749.'
        }
      ],
      highlights: [
        {
          badge: 'Engineering Marvel',
          title: 'The Hypogeum Subterranean Maze',
          description:
            'Exposed beneath the missing wooden floor, these brick corridors once housed gladiators, wild beasts, and counterweighted elevators.',
          secret: 'Roman stagehands could hoist a full-grown lion or dramatic scenery straight through hidden arena trapdoors in seconds.'
        },
        {
          badge: 'Architectural Detail',
          title: 'The Three Classical Orders',
          description:
            'Each surviving northern facade level displays a different Greek column style stacked upward: Tuscan/Doric on ground, Ionic on second, Corinthian on third.',
          secret: 'Look for the 240 stone brackets near the top attic—they anchored wooden masts supporting the giant retractable linen sunshade called the Velarium.'
        },
        {
          badge: 'Best Photo Spot',
          title: 'Via Nicola Salvi Overlook',
          description:
            'Just above the Metro exit, this raised terrace frames the sweeping curve of the outer wall alongside the Arch of Constantine.',
          secret: 'The tiny rectangular pockmarks across the stone piers aren’t battle scars—medieval scavengers chipped into the travertine to extract valuable iron clamps.'
        }
      ],
      suggestedPrompts: [
        'Did the Colosseum really host naval battles?',
        'What are the small holes all over the stone walls?',
        'How did the Velarium sunshade work?',
        'Best ticket tip for visiting the Colosseum?'
      ],
      qaKnowledge: {
        naval:
          'Yes! Before Emperor Domitian built the permanent underground hypogeum tunnels, records by Cassius Dio and Martial confirm the early arena was briefly flooded in 80 CE for staged naumachiae (mock naval battles).',
        holes:
          'Roman builders locked travertine blocks together with over 300 tons of iron clamps sealed in lead. During the Middle Ages, iron was scarce, so people chiseled out the stone joints to pry out the metal, leaving thousands of pockmarks.',
        sunshade:
          'A detachment of sailors from the imperial fleet at Misenum operated the Velarium—a massive ring of canvas sails suspended from 240 wooden masts and tensioned by ropes anchored to stone bollards outside.',
        ticket:
          'Book timed-entry tickets directly via the official Parco Archeologico del Colosseo website several weeks ahead, and choose the "Full Experience Arena" pass to walk onto the reconstructed stage floor.'
      },
      quiz: [
        {
          question: 'What was the Colosseum originally called when it opened in 80 CE?',
          options: [
            'The Circus Maximus',
            'The Flavian Amphitheatre',
            'The Temple of Mars',
            'The Domus Aurea'
          ],
          correctIndex: 1,
          explanation:
            'It was named Amphitheatrum Flavium after the Flavian dynasty (Vespasian, Titus, and Domitian); "Colosseum" caught on centuries later due to Nero’s nearby colossal statue.'
        },
        {
          question: 'Why are there thousands of small holes carved into the Colosseum’s travertine stone?',
          options: [
            'Arrow damage from barbarian sieges',
            'Medieval scavengers pried out the iron clamps holding blocks together',
            'Mounting holes for gladiator banners',
            'Natural erosion from Roman fountains'
          ],
          correctIndex: 1,
          explanation:
            'Over 300 tons of iron clamps originally bound the travertine blocks without mortar—scavengers harvested the metal during the Middle Ages.'
        },
        {
          question: 'Who operated the giant retractable Velarium awning over the seating tiers?',
          options: [
            'Gladiator apprentices',
            'Roman Navy sailors from Misenum',
            'Vestal Virgins',
            'Guild carpenters from Ostia'
          ],
          correctIndex: 1,
          explanation:
            'Experienced sailors from the Roman fleet stationed at Misenum managed the complex rigging of ropes and canvas sails.'
        }
      ]
    },

    'machu-picchu': {
      id: 'machu-picchu',
      name: 'Machu Picchu',
      location: 'Urubamba Province, Cusco Region',
      country: 'Peru',
      coordinates: '13.1631° S, 72.5450° W',
      eraBuilt: 'c. 1450 CE',
      architecturalStyle: 'Classical Inca Dry-Stone Engineering',
      tagline: 'A cloud-forest citadel of precision stonework suspended high above the Urubamba Gorge.',
      image: 'assets/machu-picchu.jpg',
      accent: '#0EA5A4',
      accent2: '#059669',
      softBg: '#ECFDFD',
      tags: ['UNESCO World Heritage', 'Inca Empire', 'Cloud Forest'],
      trivia: 'Roughly 60% of Machu Picchu’s construction is invisible underground—deep stone drainage foundations prevent the mountain terraces from sliding in heavy rain.',
      overviewSummary:
        'Built around 1450 under Inca Emperor Pachacuti at 2,430 meters (7,970 ft) above sea level, Machu Picchu was a royal estate and sacred astronomical sanctuary hidden amid dramatic granite peaks. Its mortar-free ashlar walls lock together like puzzle pieces designed to flex and survive Andean earthquakes.',
      snapshot: [
        { label: 'Best Season', value: 'May – September (dry season)' },
        { label: 'Elevation', value: '2,430 m (7,972 ft)' },
        { label: 'Ideal Visit', value: '3 – 4 hours (Circuit 1 or 2)' },
        { label: 'Built Under', value: 'Emperor Pachacuti' }
      ],
      timeline: [
        {
          year: 'c. 1450 CE',
          title: 'Royal Estate Constructed',
          description:
            'At the height of Inca expansion, Emperor Pachacuti commissioned this mountain citadel, engineering 700+ agricultural terraces and gravity-fed stone water channels.'
        },
        {
          year: 'c. 1532 – 1572',
          title: 'Quietly Abandoned',
          description:
            'During the Spanish conquest of Peru, Machu Picchu lay off colonial trade routes, leaving its stone temples untouched by Spanish destruction.'
        },
        {
          year: '1911',
          title: 'Introduced to the World',
          description:
            'Guided by local Quechua farmer Melchor Arteaga and child guide Pablito Álvarez, Yale explorer Hiram Bingham reached the overgrown ruins on July 24.'
        },
        {
          year: '1983 – Present',
          title: 'Preservation & Circuit Protection',
          description:
            'Designated a UNESCO site in 1983, Machu Picchu now regulates daily visitors through timed one-way circuits to protect its fragile stonework.'
        }
      ],
      highlights: [
        {
          badge: 'Sacred Observatory',
          title: 'The Intihuatana Stone',
          description:
            'Carved directly from bedrock at the highest ceremonial plaza, this polygonal pillar served as an astronomical clock marking solstices and equinoxes.',
          secret: 'At both the March and September equinoxes, the sun stands directly above the pillar at midday, casting virtually no shadow on its pedestal.'
        },
        {
          badge: 'Iconic Panorama',
          title: 'The Guardhouse (Casa del Guardián)',
          description:
            'Perched above the agricultural terraces, this thatched stone hut offers the classic postcard sweep of the citadel framed by Huayna Picchu.',
          secret: 'Notice the slight trapezoidal tilt of Inca doorways and windows—every opening narrows toward the top for extraordinary seismic stability.'
        },
        {
          badge: 'Engineering Secret',
          title: 'Temple of the Sun & Spring Channels',
          description:
            'Curved ashlar granite wraps seamlessly around a natural cave outcrop while 16 stepped stone fountains carry pure mountain spring water through town.',
          secret: 'The Inca engineered the first fountain directly beside the Emperor’s residence so the ruler always received the cleanest water first.'
        }
      ],
      suggestedPrompts: [
        'How do the stone walls stay together without mortar?',
        'Which visitor circuit gives the classic postcard view?',
        'Why didn’t the Spanish find Machu Picchu?',
        'How does altitude affect visiting?'
      ],
      qaKnowledge: {
        mortar:
          'Inca stonemasons shaped hard granite blocks by hammering them with river stones and polishing surfaces with sand until joints fit tighter than a credit card. Trapezoidal walls and interlocking corners let stones "dance" during earthquakes and settle back into place.',
        circuit:
          'Circuit 1 (Panoramic) and Circuit 2 (Classic Designed Route) climb up to the Guardhouse terraces for the famous Huayna Picchu backdrop. Circuit 2 also continues down into the Sacred Plaza and Temple of the Sun.',
        spanish:
          'Machu Picchu sat along a steep cloud-forest ridge far from Cusco’s main silver roads, and the Inca abandoned it around the time of the conquest—so dense jungle canopy hid the site from colonial chroniclers.',
        altitude:
          'Interestingly, Machu Picchu sits at 2,430 m—significantly lower than Cusco (3,399 m)! Many travelers head straight from Cusco airport down into the Sacred Valley (Urubamba/Ollantaytambo) for their first night to acclimatize gently.'
      },
      quiz: [
        {
          question: 'Roughly how much of Machu Picchu’s engineering is hidden underground?',
          options: [
            'About 10%',
            'About 25%',
            'About 60%',
            'None — it sits directly on flat bedrock'
          ],
          correctIndex: 2,
          explanation:
            'Around 60% of the Inca construction consists of deep crushed-rock foundations and drainage channels that prevent torrential mountain rains from washing the terraces away.'
        },
        {
          question: 'What architectural shape did the Inca use for doors and windows to resist earthquakes?',
          options: [
            'Circular arches',
            'Trapezoids tapering toward the top',
            'Pointed Gothic vaults',
            'Timber A-frames'
          ],
          correctIndex: 1,
          explanation:
            'Inca doorways and niches tilt inward into a signature trapezoid shape, distributing seismic stress downward into the base.'
        },
        {
          question: 'Which city is actually higher in elevation?',
          options: [
            'Machu Picchu (2,430 m)',
            'Cusco (3,399 m)',
            'Lima (154 m)',
            'They are at the exact same altitude'
          ],
          correctIndex: 1,
          explanation:
            'Cusco sits nearly 1,000 meters higher than Machu Picchu, making the Sacred Valley a comfortable spot to acclimatize.'
        }
      ]
    },

    'fushimi-inari': {
      id: 'fushimi-inari',
      name: 'Fushimi Inari Shrine',
      location: 'Fushimi Ward, Kyoto',
      country: 'Japan',
      coordinates: '34.9671° N, 135.7727° E',
      eraBuilt: '711 CE (Current Main Hall: 1499)',
      architecturalStyle: 'Shinto Shrine Architecture (Nagare-zukuri)',
      tagline: 'A luminous mountain path of ten thousand vermilion torii gates winding up Mount Inari.',
      image: 'assets/fushimi-inari.jpg',
      accent: '#E11D48',
      accent2: '#F97316',
      softBg: '#FFF1F2',
      tags: ['Shinto Heritage', 'Kyoto', 'Mountain Sanctuary'],
      trivia: 'Every vermilion torii gate is donated by a Japanese individual or business—with their name and donation date carved in black kanji on the back.',
      overviewSummary:
        'Founded in 711 CE—predating Kyoto itself as Japan’s imperial capital—Fushimi Inari Taisha is the head shrine of roughly 30,000 Inari shrines dedicated to the Shinto kami of rice, prosperity, and commerce. Over 10,000 closely packed vermilion torii gates form glowing corridors winding 4 kilometers up wooded Mount Inari.',
      snapshot: [
        { label: 'Best Season', value: 'Spring & Autumn (or early dawn)' },
        { label: 'Hours & Entry', value: 'Open 24/7 • Free Admission' },
        { label: 'Summit Hike', value: '2 – 3 hours round trip (4 km)' },
        { label: 'Guardian Spirit', value: 'Kitsune (Sacred Foxes)' }
      ],
      timeline: [
        {
          year: '711 CE',
          title: 'Shrine Founded on Mount Inari',
          description:
            'The Hata clan established the shrine atop Mount Inari to honor Inari Okami, the deity of rice harvests and mountain springs, 83 years before Kyoto became capital.'
        },
        {
          year: '816 CE',
          title: 'Relocation to Mountain Base',
          description:
            'Buddhist monk Kukai (Kobo Daishi) helped establish the main shrine buildings at the foot of the mountain to welcome more worshippers.'
        },
        {
          year: '1499',
          title: 'Main Sanctuary Rebuilt',
          description:
            'After fires during the Onin War, the main Honden hall was rebuilt in ornate vermilion Nagare-zukuri style—the structure standing today.'
        },
        {
          year: 'Edo Period – Present',
          title: 'The Thousand Torii Tradition Blooms',
          description:
            'Merchants began donating wooden torii gates in gratitude for good fortune, steadily creating the famous Senbon Torii tunnels up the sacred peak.'
        }
      ],
      highlights: [
        {
          badge: 'Iconic Corridor',
          title: 'Senbon Torii (Twin Gate Tunnels)',
          description:
            'Where the main path splits into two parallel, tightly packed corridors of glowing vermilion gates beneath tall cedar trees.',
          secret: 'As you walk up through the gates, the front faces look blank and bright red—turn around to look back down, and every gate displays the black engraved names of donors and dates.'
        },
        {
          badge: 'Best Quiet View',
          title: 'Yotsutsuji Crossroads',
          description:
            'Halfway up Mount Inari (about 35 minutes from the base), the forest opens onto panoramic views across southern Kyoto.',
          secret: 'Most tour buses turn back right after the twin Senbon Torii tunnels—continuing past Yotsutsuji rewards you with near-empty forest paths and misty bamboo shrines.'
        },
        {
          badge: 'Cultural Detail',
          title: 'Kitsune Fox Statues & Omoikane Stones',
          description:
            'Pairings of stone fox messengers flank the shrine gates, often holding a granary key, scroll, or sacred jewel in their mouths.',
          secret: 'At Okusha-hohaisho (just beyond Senbon Torii), try lifting the "Heavy/Light Wishing Stone" (Omokaru-ishi): if it feels lighter than expected, your wish is said to come true!'
        }
      ],
      suggestedPrompts: [
        'Why are the torii gates painted vermilion red?',
        'What do the fox statues hold in their mouths?',
        'How long does it take to hike to the top?',
        'Best time to avoid crowds at Fushimi Inari?'
      ],
      qaKnowledge: {
        vermilion:
          'In Shinto tradition, vivid vermilion (shu-iro) symbolizes vitality, spring sunlight, and protection against evil spirits—historically mixed with cinnabar mercury compounds that also preserved the wood from rot.',
        fox:
          'The kitsune (fox) is Inari’s sacred messenger, not the god itself. Notice what they carry in their mouths: a rice granary key, a sheaf of rice, a sacred scroll of wisdom, or a wishing jewel.',
        hike:
          'A full loop to the Mount Inari summit (233 m) and back takes 2 to 3 hours at a relaxed pace. Walking just to the Yotsutsuji viewpoint and returning takes roughly 75 minutes.',
        crowds:
          'Because Fushimi Inari never closes and has no admission gate, arriving before 7:30 AM or after sunset (when subtle lanterns light the lower path) lets you experience the torii tunnels in peaceful quiet.'
      },
      quiz: [
        {
          question: 'Where do the engraved Japanese names on the torii gates appear?',
          options: [
            'Only on the front side facing uphill',
            'On the back side visible as you walk downhill',
            'Inside the stone fox pedestals',
            'On brass plaques at the train station'
          ],
          correctIndex: 1,
          explanation:
            'Donors’ names and dates are inscribed on the back of each gate—so they appear as you turn around or descend the mountain.'
        },
        {
          question: 'What role do the fox (kitsune) statues play at Fushimi Inari?',
          options: [
            'They are ancient emperors turned to stone',
            'They are sacred messengers of the deity Inari',
            'They mark hiking distance every 500 meters',
            'They represent Kyoto’s four seasons'
          ],
          correctIndex: 1,
          explanation:
            'Foxes serve as Inari’s messengers, often holding symbolic items like a rice granary key or sacred jewel.'
        },
        {
          question: 'When is Fushimi Inari Shrine open to visitors?',
          options: [
            '6:00 AM to 5:00 PM only',
            'Sunrise to sunset with a ticket',
            'Open 24 hours a day, free of charge',
            'Closed on Wednesdays'
          ],
          correctIndex: 2,
          explanation:
            'The shrine grounds are open 24/7 with free entry, making dawn or evening visits wonderfully tranquil.'
        }
      ]
    },

    // Extra built-in landmarks for Demo Mode filename detection when users upload their own photos
    'eiffel-tower': {
      id: 'eiffel-tower',
      name: 'Eiffel Tower',
      location: 'Champ de Mars, Paris',
      country: 'France',
      coordinates: '48.8584° N, 2.2945° E',
      eraBuilt: '1887 – 1889 CE',
      architecturalStyle: 'Puddled Wrought-Iron Lattice Engineering',
      tagline: 'Paris’s 330-meter iron lacework beacon built for the 1889 World’s Fair.',
      image: '',
      accent: '#4F46E5',
      accent2: '#0EA5A4',
      softBg: '#EEF2FF',
      tags: ['Belle Époque', 'Paris Landmark', 'Iron Engineering'],
      trivia: 'Summer heat makes the iron tower expand and grow up to 15 centimeters (6 inches) taller than in winter!',
      overviewSummary:
        'Designed by Gustave Eiffel’s engineering firm (led by Maurice Koechlin and Émile Nouguier) as the entrance arch for the 1889 Exposition Universelle, the Eiffel Tower was initially slated for demolition after 20 years. Its value as a high-altitude radio telegraphy antenna saved it, turning it into the world’s most visited paid monument.',
      snapshot: [
        { label: 'Best Season', value: 'May – June & September' },
        { label: 'Height', value: '330 m (1,083 ft)' },
        { label: 'Weight', value: '10,100 metric tons' },
        { label: 'Repainted', value: 'Every 7 years (60 tons of paint)' }
      ],
      timeline: [
        { year: '1887', title: 'Foundations Laid', description: 'Engineers sank hydraulic caissons beneath the Seine-side Champ de Mars to anchor four massive masonry piers.' },
        { year: '1889', title: 'World’s Fair Debut', description: 'Completed in just 2 years, 2 months, and 5 days using 18,038 prefabricated iron parts and 2.5 million rivets.' },
        { year: '1909', title: 'Saved by Radio', description: 'About to be dismantled when its 20-year permit expired, Eiffel proved its military radio value, securing its survival.' },
        { year: '2000 – Present', title: 'Sparkling Beacon', description: '20,000 bulbs were installed to sparkle for 5 minutes at the top of every evening hour.' }
      ],
      highlights: [
        { badge: 'Hidden Room', title: 'Gustave Eiffel’s Private Apartment', description: 'Tucked atop the summit level sits a cozy wood-paneled office where Eiffel hosted Thomas Edison.', secret: 'Only a select few guests were ever invited inside; today wax figures recreate Eiffel’s historic meeting with Edison.' },
        { badge: 'Best View', title: 'Trocadéro Esplanade', description: 'Across the Pont d’Iéna sits the classic elevated terrace framing the entire iron silhouette.', secret: 'For a calmer picnic shot without crowds, try Rue de l’Université near the western pillar.' },
        { badge: 'Design Detail', title: 'Three-Tone Paint Gradient', description: 'The tower is painted in three slightly lighter shades from bottom to top.', secret: 'This optical trick ensures the structure looks uniform in tone against the bright Parisian sky.' }
      ],
      suggestedPrompts: [
        'Why wasn’t the Eiffel Tower torn down after 20 years?',
        'Does it really grow taller in summer?',
        'Best spot to photograph the Eiffel Tower?',
        'When do the lights sparkle at night?'
      ],
      qaKnowledge: {
        torn: 'Gustave Eiffel installed a scientific weather station and military radio transmitter at the top, making the tower indispensable for wireless telegraphy.',
        summer: 'Yes! Thermal expansion in the puddled iron lattice causes the tower to grow by up to 15 cm on hot summer afternoons.',
        photo: 'Trocadéro Esplanade at sunrise offers dramatic symmetry, while Avenue de Camoëns and Pont Bir-Hakeim deliver cinematic Parisian street framing.',
        sparkle: 'After dusk, the tower’s golden illumination turns on and 20,000 strobe bulbs sparkle for 5 minutes at the start of every hour until midnight (11 PM in winter).'
      },
      quiz: [
        {
          question: 'What saved the Eiffel Tower from demolition in 1909?',
          options: ['UNESCO protection', 'Its strategic use as a radio antenna', 'A royal decree', 'Its observation restaurant'],
          correctIndex: 1,
          explanation: 'Its height made it priceless for early wireless telegraphy and military communications.'
        },
        {
          question: 'How much taller can the Eiffel Tower grow during hot summer days?',
          options: ['Up to 15 cm', 'Up to 2 meters', 'It shrinks in summer', 'Exactly 1 millimeter'],
          correctIndex: 0,
          explanation: 'Thermal expansion of iron adds up to 15 centimeters in summer heat.'
        }
      ]
    },

    petra: {
      id: 'petra',
      name: 'Petra (Al-Khazneh)',
      location: 'Ma’an Governorate',
      country: 'Jordan',
      coordinates: '30.3285° N, 35.4444° E',
      eraBuilt: 'c. 312 BCE – 106 CE',
      architecturalStyle: 'Nabataean Rock-Cut & Hellenistic Fusion',
      tagline: 'The Rose-Red City carved directly into towering sandstone cliffs.',
      image: '',
      accent: '#E11D48',
      accent2: '#D97706',
      softBg: '#FFF1F2',
      tags: ['UNESCO World Heritage', 'New 7 Wonders', 'Nabataean Capital'],
      trivia: 'Only about 15% of ancient Petra has been excavated—85% of the Nabataean city remains buried beneath the desert floor!',
      overviewSummary:
        'Capital of the Nabataean trading kingdom, Petra controlled frankincense and spice caravan routes linking Arabia, Egypt, and the Mediterranean. Entering through the narrow 1.2-kilometer Siq gorge reveals Al-Khazneh (The Treasury), a 40-meter monument sculpted top-down straight out of living rose sandstone.',
      snapshot: [
        { label: 'Best Season', value: 'March – May & Sept – Nov' },
        { label: 'Carving Method', value: 'Top-down cliff chiseling' },
        { label: 'Excavated', value: '~15% uncovered so far' },
        { label: 'Famous Canyon', value: 'The Siq (1.2 km gorge)' }
      ],
      timeline: [
        { year: 'c. 312 BCE', title: 'Nabataean Stronghold Thrives', description: 'Masters of desert water harvesting, the Nabataeans built dams, cisterns, and terracotta pipelines supporting a lush oasis city.' },
        { year: '1st Century CE', title: 'Al-Khazneh Carved', description: 'Probably serving as the royal tomb of King Aretas IV, artisans carved its Corinthian facade top-down from the cliff.' },
        { year: '106 CE', title: 'Annexed by Rome', description: 'Emperor Trajan absorbed Nabataea into Roman Arabia, adding colonnaded streets and a rock-cut theatre.' },
        { year: '1812', title: 'Rediscovered by Johann Burckhardt', description: 'Swiss explorer Johann Ludwig Burckhardt documented Petra to the Western world after centuries of local Bedouin stewardship.' }
      ],
      highlights: [
        { badge: 'Grand Reveal', title: 'The Siq to Al-Khazneh', description: 'Walking the winding sandstone slot canyon culminates in a dramatic slit-view of the illuminated Treasury.', secret: 'Look along the Siq walls for carved terracotta water channels—the Nabataeans piped drinking water quietly along both canyon flanks.' },
        { badge: 'Epic Climb', title: 'Ad-Deir (The Monastery)', description: '800+ rock-cut steps lead high into the mountains to a monument even larger than the Treasury.', secret: 'Unlike the crowded Treasury, the Monastery terrace is wonderfully serene in late afternoon when the sandstone turns deep copper.' },
        { badge: 'Carving Clues', title: 'Foothold Notches', description: 'Rows of square chisel holes flank the Treasury cliff.', secret: 'Carvers worked top-down without tall wooden scaffolding, cutting footholds straight into the rock as they descended!' }
      ],
      suggestedPrompts: [
        'How did the Nabataeans carve the Treasury top-down?',
        'How did Petra have enough water in the desert?',
        'Is the Monastery worth the 800 steps?'
      ],
      qaKnowledge: {
        carve: 'Artisans flattened the cliff face from the very top ledge downward, carving footholds into the sides of the rock and finishing fine details before moving lower—eliminating huge scaffolding.',
        water: 'The Nabataeans were desert hydrologists: they built flash-flood dams outside the Siq, hidden rock cisterns, and pressurized terracotta pipes that kept gardens and fountains flowing year-round.',
        monastery: 'Absolutely—Ad-Deir stands 47 meters wide by 48 meters high with sweeping canyon views and far fewer crowds than the Treasury.'
      },
      quiz: [
        {
          question: 'Approximately how much of ancient Petra has been excavated so far?',
          options: ['Around 85%', 'Around 50%', 'Around 15%', '100%'],
          correctIndex: 2,
          explanation: 'Archaeologists estimate roughly 85% of Petra still rests untouched beneath sand and debris.'
        },
        {
          question: 'In which direction did Nabataean artisans carve Al-Khazneh (The Treasury)?',
          options: ['Bottom to top', 'Top to bottom', 'Inside out from tunnels', 'Using precast stone blocks'],
          correctIndex: 1,
          explanation: 'They worked top-down directly into the cliff face, sculpting each tier before descending.'
        }
      ]
    }
  };

  // =========================================================================
  // 2. Application State & DOM Elements
  // =========================================================================
  const state = {
    activeLandmark: null,
    activeMode: 'demo', // 'demo' | 'gemini'
    geminiApiKey: '',
    currentImageSrc: '',
    currentImageBase64: '',
    currentImageMime: 'image/jpeg',
    currentSourceLabel: '',
    isCustomUpload: false,
    chatHistory: [], // { role: 'user' | 'ai', text: string }
    activeTimelineIdx: 0,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    isBusy: false
  };

  const els = {
    navToggle: document.getElementById('navToggle'),
    navLinks: document.getElementById('navLinks'),
    navModeBtn: document.getElementById('navModeBtn'),
    navModeText: document.getElementById('navModeText'),
    samplesGrid: document.getElementById('samplesGrid'),

    modeDemoBtn: document.getElementById('modeDemoBtn'),
    modeGeminiBtn: document.getElementById('modeGeminiBtn'),

    dropzone: document.getElementById('dropzone'),
    photoInput: document.getElementById('photoInput'),
    previewImage: document.getElementById('previewImage'),
    confidenceBadge: document.getElementById('confidenceBadge'),
    reanalyzeBtn: document.getElementById('reanalyzeBtn'),
    analyzingOverlay: document.getElementById('analyzingOverlay'),
    analyzingText: document.getElementById('analyzingText'),
    previewTitle: document.getElementById('previewTitle'),
    previewSource: document.getElementById('previewSource'),
    paletteDots: document.getElementById('paletteDots'),

    apiKeyCard: document.getElementById('apiKeyCard'),
    geminiKeyInput: document.getElementById('geminiKeyInput'),
    toggleKeyVisBtn: document.getElementById('toggleKeyVisBtn'),
    saveKeyBtn: document.getElementById('saveKeyBtn'),
    clearKeyBtn: document.getElementById('clearKeyBtn'),
    apiStatusTag: document.getElementById('apiStatusTag'),
    apiFeedback: document.getElementById('apiFeedback'),

    assistantLandmarkName: document.getElementById('assistantLandmarkName'),
    resetChatBtn: document.getElementById('resetChatBtn'),
    demoMatchBar: document.getElementById('demoMatchBar'),
    demoMatchChips: document.getElementById('demoMatchChips'),
    chatMessages: document.getElementById('chatMessages'),
    promptChips: document.getElementById('promptChips'),
    chatForm: document.getElementById('chatForm'),
    chatInput: document.getElementById('chatInput'),
    sendChatBtn: document.getElementById('sendChatBtn'),

    placeTags: document.getElementById('placeTags'),
    dashTitle: document.getElementById('dashTitle'),
    dashTagline: document.getElementById('dashTagline'),
    dashCoords: document.getElementById('dashCoords'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabPanels: document.querySelectorAll('.tab-panel'),

    factsGrid: document.getElementById('factsGrid'),
    overviewSummary: document.getElementById('overviewSummary'),
    snapshotList: document.getElementById('snapshotList'),

    prevEventBtn: document.getElementById('prevEventBtn'),
    nextEventBtn: document.getElementById('nextEventBtn'),
    timelineRail: document.getElementById('timelineRail'),
    timelineDetailCard: document.getElementById('timelineDetailCard'),

    highlightsGrid: document.getElementById('highlightsGrid'),

    quizTitle: document.getElementById('quizTitle'),
    quizProgressText: document.getElementById('quizProgressText'),
    quizScorePill: document.getElementById('quizScorePill'),
    quizProgressFill: document.getElementById('quizProgressFill'),
    quizBody: document.getElementById('quizBody')
  };

  // =========================================================================
  // 3. Utilities
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyTheme(landmark) {
    const root = document.documentElement.style;
    root.setProperty('--place-accent', landmark.accent || '#FF5E4D');
    root.setProperty('--place-accent-2', landmark.accent2 || '#F59E0B');
    root.setProperty('--place-soft', landmark.softBg || '#FFF1EF');
  }

  function extractPaletteFromImage(imgElement) {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 24;
      canvas.height = 24;
      ctx.drawImage(imgElement, 0, 0, 24, 24);
      const data = ctx.getImageData(0, 0, 24, 24).data;
      const samplePoints = [
        [4, 4],
        [18, 5],
        [12, 12],
        [6, 19],
        [19, 18]
      ];
      const colors = samplePoints.map(([x, y]) => {
        const idx = (y * 24 + x) * 4;
        return `rgb(${data[idx]}, ${data[idx + 1]}, ${data[idx + 2]})`;
      });
      renderPaletteDots(colors);
      return colors;
    } catch {
      const fallback = [state.activeLandmark?.accent || '#FF5E4D', '#F59E0B', '#0EA5A4', '#4F46E5'];
      renderPaletteDots(fallback);
      return fallback;
    }
  }

  function renderPaletteDots(colors) {
    els.paletteDots.innerHTML = colors
      .map((c) => `<span class="palette-dot" style="background:${escapeHtml(c)}"></span>`)
      .join('');
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result);
        const commaIdx = result.indexOf(',');
        resolve({
          dataUrl: result,
          base64: commaIdx >= 0 ? result.slice(commaIdx + 1) : result,
          mimeType: file.type || 'image/jpeg'
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function urlToBase64(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Could not read sample image bytes');
    const blob = await res.blob();
    return fileToBase64(new File([blob], 'sample.jpg', { type: blob.type || 'image/jpeg' }));
  }

  // =========================================================================
  // 4. Render Sample Cards, Dashboard, Timeline, Highlights & Quiz
  // =========================================================================
  function renderSampleCards() {
    els.samplesGrid.innerHTML = SAMPLE_IDS.map((id) => {
      const item = LANDMARKS[id];
      const isActive = state.activeLandmark?.id === id && !state.isCustomUpload;
      return `
        <article
          class="sample-card ${isActive ? 'active' : ''}"
          style="--card-accent: ${item.accent};"
          data-sample-id="${item.id}"
          role="listitem"
          tabindex="0"
          aria-label="Test ${escapeHtml(item.name)} in ${escapeHtml(item.country)}"
        >
          <div class="sample-thumb">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}, ${escapeHtml(item.country)}" loading="lazy" />
            <span class="sample-country-pill">${escapeHtml(item.country)}</span>
            <span class="sample-active-pill">Active</span>
          </div>
          <div class="sample-body">
            <h3>${escapeHtml(item.name)}</h3>
            <span class="sample-meta">${escapeHtml(item.location)} • ${escapeHtml(item.eraBuilt)}</span>
            <button type="button" class="sample-test-btn" data-sample-id="${item.id}">
              &#10022; Test with AI
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderDashboard(landmark) {
    applyTheme(landmark);

    // Banner
    els.placeTags.innerHTML = (landmark.tags || [])
      .map((tag) => `<span class="place-tag">${escapeHtml(tag)}</span>`)
      .join('');
    els.dashTitle.textContent = landmark.name;
    els.dashTagline.textContent = landmark.tagline;
    els.dashCoords.textContent = landmark.coordinates || 'Global Heritage Site';

    // Tab 1: Overview & Quick Facts
    const factColors = ['#FF5E4D', '#F59E0B', '#0EA5A4', '#4F46E5'];
    const facts = [
      {
        label: 'Location',
        value: `${landmark.location}, ${landmark.country}`,
        detail: landmark.coordinates ? `Coordinates: ${landmark.coordinates}` : 'Historic travel destination',
        color: factColors[0]
      },
      {
        label: 'Era Built',
        value: landmark.eraBuilt,
        detail: 'Primary construction & formative era',
        color: factColors[1]
      },
      {
        label: 'Architectural Style',
        value: landmark.architecturalStyle,
        detail: 'Signature craftsmanship & structural form',
        color: factColors[2]
      },
      {
        label: 'Fun Trivia',
        value: 'Did you know?',
        detail: landmark.trivia,
        color: factColors[3]
      }
    ];

    els.factsGrid.innerHTML = facts
      .map(
        (f) => `
      <article class="fact-card" style="--fact-color:${f.color}">
        <span class="fact-label">${escapeHtml(f.label)}</span>
        <div class="fact-value">${escapeHtml(f.value)}</div>
        <p class="fact-detail">${escapeHtml(f.detail)}</p>
      </article>
    `
      )
      .join('');

    els.overviewSummary.textContent = landmark.overviewSummary;
    els.snapshotList.innerHTML = (landmark.snapshot || [])
      .map(
        (row) => `
      <li class="snapshot-item">
        <span>${escapeHtml(row.label)}</span>
        <strong>${escapeHtml(row.value)}</strong>
      </li>
    `
      )
      .join('');

    // Tab 2: Detailed History Timeline
    state.activeTimelineIdx = 0;
    renderTimeline(landmark);

    // Tab 3: Visitor Highlights
    els.highlightsGrid.innerHTML = (landmark.highlights || [])
      .map(
        (h, idx) => `
      <article class="highlight-card">
        <span class="highlight-badge">${escapeHtml(h.badge)}</span>
        <h4>${escapeHtml(h.title)}</h4>
        <p>${escapeHtml(h.description)}</p>
        <div class="secret-box">
          <button
            type="button"
            class="reveal-secret-btn"
            aria-expanded="false"
            data-secret-idx="${idx}"
          >
            &#128274; Reveal Insider Secret
          </button>
          <div class="secret-content" id="secret-${idx}" hidden>
            <strong>Insider Secret:</strong> ${escapeHtml(h.secret)}
          </div>
        </div>
      </article>
    `
      )
      .join('');

    // Quiz Reset
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuiz(landmark);
  }

  function renderTimeline(landmark) {
    const events = landmark.timeline || [];
    if (!events.length) {
      els.timelineRail.innerHTML = '';
      els.timelineDetailCard.innerHTML = '<p>No timeline milestones available for this entry.</p>';
      return;
    }

    const idx = Math.max(0, Math.min(state.activeTimelineIdx, events.length - 1));
    state.activeTimelineIdx = idx;

    els.timelineRail.innerHTML = events
      .map(
        (ev, i) => `
      <button
        type="button"
        class="timeline-node ${i === idx ? 'active' : ''}"
        role="option"
        aria-selected="${i === idx}"
        data-timeline-idx="${i}"
      >
        <span class="timeline-year">${escapeHtml(ev.year)}</span>
        <span class="timeline-node-title">${escapeHtml(ev.title)}</span>
      </button>
    `
      )
      .join('');

    const activeEvent = events[idx];
    els.timelineDetailCard.innerHTML = `
      <span class="timeline-detail-year">${escapeHtml(activeEvent.year)}</span>
      <h4>${escapeHtml(activeEvent.title)}</h4>
      <p>${escapeHtml(activeEvent.description)}</p>
    `;

    els.prevEventBtn.disabled = idx === 0;
    els.nextEventBtn.disabled = idx >= events.length - 1;
  }

  function renderQuiz(landmark) {
    const questions = landmark.quiz || [];
    els.quizTitle.textContent = `${landmark.name} Mini-Quiz`;

    if (!questions.length) {
      els.quizProgressText.textContent = 'Unavailable';
      els.quizScorePill.textContent = 'Score: 0';
      els.quizProgressFill.style.width = '0%';
      els.quizBody.innerHTML = '<p>Upload a landmark photo or choose a sample destination to start a quiz.</p>';
      return;
    }

    if (state.quizIndex >= questions.length) {
      const total = questions.length;
      const pct = Math.round((state.quizScore / total) * 100);
      const badgeEmoji = pct === 100 ? '&#127942;' : pct >= 60 ? '&#127775;' : '&#129517;';
      const verdict =
        pct === 100
          ? 'Master Explorer! You nailed every question.'
          : pct >= 60
          ? 'Great job! You know your architectural history.'
          : 'Curious Traveler! Explore the History & Highlights tabs and try again.';

      els.quizProgressText.textContent = `Completed (${total}/${total})`;
      els.quizScorePill.textContent = `Score: ${state.quizScore} / ${total}`;
      els.quizProgressFill.style.width = '100%';

      els.quizBody.innerHTML = `
        <div class="quiz-summary">
          <div class="quiz-summary-badge" aria-hidden="true">${badgeEmoji}</div>
          <h3>You scored ${state.quizScore} out of ${total} (${pct}%)</h3>
          <p>${escapeHtml(verdict)}</p>
          <div class="quiz-summary-actions">
            <button type="button" class="btn btn-primary" id="retakeQuizBtn">Retake Quiz</button>
            <button type="button" class="btn btn-ghost" id="nextSampleQuizBtn">Try Another Destination &rarr;</button>
          </div>
        </div>
      `;
      return;
    }

    const q = questions[state.quizIndex];
    const letters = ['A', 'B', 'C', 'D'];
    els.quizProgressText.textContent = `Question ${state.quizIndex + 1} of ${questions.length}`;
    els.quizScorePill.textContent = `Score: ${state.quizScore}`;
    els.quizProgressFill.style.width = `${((state.quizIndex + 1) / questions.length) * 100}%`;

    els.quizBody.innerHTML = `
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-option" data-option-idx="${idx}">
            <span class="quiz-option-letter">${letters[idx] || idx + 1}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="quiz-explanation" id="quizExplanation" hidden></div>
    `;
  }

  // =========================================================================
  // 5. Chat Assistant Rendering & Prompt Chips
  // =========================================================================
  function renderChat() {
    els.chatMessages.innerHTML = state.chatHistory
      .map((msg) => {
        const isUser = msg.role === 'user';
        const paragraphs = String(msg.text)
          .split(/\n+/)
          .filter(Boolean)
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
        return `
          <div class="chat-bubble ${isUser ? 'user' : 'ai'}">
            <div class="chat-bubble-label">
              ${isUser ? 'You' : state.activeMode === 'gemini' ? 'Gemini Vision AI' : 'WonderLens Demo AI'}
            </div>
            ${paragraphs}
          </div>
        `;
      })
      .join('');
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  function showTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'chat-bubble ai';
    div.id = 'typingIndicator';
    div.innerHTML = `
      <div class="chat-bubble-label">${state.activeMode === 'gemini' ? 'Gemini Vision AI' : 'WonderLens Demo AI'}</div>
      <div class="typing-dots" aria-label="Thinking"><span></span><span></span><span></span></div>
    `;
    els.chatMessages.appendChild(div);
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const existing = document.getElementById('typingIndicator');
    if (existing) existing.remove();
  }

  function renderPromptChips(landmark) {
    const prompts = landmark.suggestedPrompts || [
      'What makes this place historically important?',
      'Any insider visitor tips?',
      'Best time for photography?'
    ];
    els.promptChips.innerHTML = prompts
      .map((p) => `<button type="button" class="prompt-chip">${escapeHtml(p)}</button>`)
      .join('');
  }

  // =========================================================================
  // 6. Demo Analyzer & Gemini Live Vision API
  // =========================================================================
  function matchLandmarkByFilename(filename) {
    const lower = filename.toLowerCase();
    const rules = [
      { id: 'taj-mahal', keys: ['taj', 'mahal', 'agra', 'mumtaz'] },
      { id: 'colosseum', keys: ['colosseum', 'coliseum', 'rome', 'roman', 'flavian'] },
      { id: 'machu-picchu', keys: ['machu', 'picchu', 'inca', 'peru', 'cusco'] },
      { id: 'fushimi-inari', keys: ['fushimi', 'inari', 'torii', 'kyoto', 'shrine'] },
      { id: 'eiffel-tower', keys: ['eiffel', 'paris', 'champ'] },
      { id: 'petra', keys: ['petra', 'khazneh', 'jordan', 'treasury'] }
    ];
    for (const rule of rules) {
      if (rule.keys.some((k) => lower.includes(k))) {
        return LANDMARKS[rule.id];
      }
    }
    return null;
  }

  function buildCustomDemoLandmark(filename, palette) {
    const cleanName = filename
      .replace(/\.[^/.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim() || 'Uploaded Travel Photo';

    return {
      id: 'custom-demo',
      name: cleanName,
      location: 'Custom Uploaded Photo',
      country: 'Demo Analysis Mode',
      coordinates: 'Add Gemini Key for GPS & Landmark Match',
      eraBuilt: 'Visual Demo Scan',
      architecturalStyle: 'Color & Composition Preview',
      tagline: `Visual scan completed for "${cleanName}". Paste a Gemini API key above for real worldwide landmark recognition.`,
      image: state.currentImageSrc,
      accent: '#4F46E5',
      accent2: '#0EA5A4',
      softBg: '#EEF2FF',
      tags: ['Uploaded Photo', 'Demo Visual Scan'],
      trivia: `Extracted ${palette.length} dominant color tones directly from your uploaded image in the browser.`,
      overviewSummary:
        'Demo Mode runs completely offline in your browser: it matches common landmark filenames (like taj, colosseum, machu, inari, eiffel, or petra) and extracts a visual palette from any photo. To automatically identify any monument, building, or landscape anywhere in the world—and generate live history, secrets, and a custom quiz—paste a Google Gemini API key into the card on the left.',
      snapshot: [
        { label: 'Analyzer Mode', value: 'Offline Demo Scanner' },
        { label: 'Source File', value: filename },
        { label: 'Extracted Swatches', value: `${palette.length} dominant colors` },
        { label: 'Live Recognition', value: 'Paste Gemini API Key' }
      ],
      timeline: [
        {
          year: 'Step 1',
          title: 'Photo Loaded in Browser',
          description: 'Your image is previewed locally using the HTML5 FileReader API—never leaving your computer in Demo Mode.'
        },
        {
          year: 'Step 2',
          title: 'Local Visual Palette Scan',
          description: 'An offscreen HTML5 Canvas sampled color values across the frame to style the live preview palette dots.'
        },
        {
          year: 'Step 3',
          title: 'Unlock Gemini Live AI (Optional)',
          description: 'Paste a Gemini API key and click "Identify Place" to run real multimodal vision recognition on this exact photo.'
        }
      ],
      highlights: [
        {
          badge: 'Quick Tip',
          title: 'Try Demo Filename Matching',
          description: 'Want to test automatic offline detection? Rename an image to include "eiffel", "petra", "taj", or "colosseum" and drop it in!',
          secret: 'You can also pick one of the matched landmark chips inside the AI Assistant bar above to inspect a full profile right away.'
        },
        {
          badge: 'Gemini Live Vision',
          title: 'Any Monument Worldwide',
          description: 'With a Gemini API key, WonderLens sends your image to Gemini 2.5 Flash and populates the entire dashboard dynamically.',
          secret: 'Your API key is kept only in browser memory for this session unless you choose to replace or clear it.'
        },
        {
          badge: 'Interactive Chat',
          title: 'Ask Travel Questions',
          description: 'Even before adding a key, ask the assistant about photography lighting, packing tips, or switch back to any of the 4 sample wonders.',
          secret: 'Click any of the 4 sample destination cards at the top anytime to compare architecture and timelines.'
        }
      ],
      suggestedPrompts: [
        'How do I enable real Gemini photo recognition?',
        'What colors were detected in this photo?',
        'How can I test a pre-loaded monument?'
      ],
      qaKnowledge: {
        gemini:
          'Paste your Google Gemini API key into the "Optional Gemini API Key" field below the preview, click "Activate Key", and then click "Identify Place" on the photo!',
        color:
          `The local canvas scanner sampled ${palette.join(', ')} from your image to build the color strip below the preview.`,
        test:
          'Scroll up to the 4 Pre-Loaded Sample Destinations (Taj Mahal, Colosseum, Machu Picchu, Fushimi Inari) and click "Test with AI" on any card!'
      },
      quiz: [
        {
          question: 'How does WonderLens Demo Mode identify an uploaded photo without an API key?',
          options: [
            'By uploading it to a third-party social network',
            'By matching landmark keywords in the filename and scanning local canvas colors',
            'By reading your browser bookmarks',
            'It requires a paid subscription'
          ],
          correctIndex: 1,
          explanation:
            'Demo Mode works 100% locally using filename keyword matching + HTML5 Canvas color extraction, while Gemini Live AI handles real open-ended vision recognition.'
        }
      ]
    };
  }

  async function callGeminiVisionIdentify(base64, mimeType) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      state.geminiApiKey
    )}`;

    const systemPrompt = `You are WonderLens, an expert travel historian and architectural landmark identifier.
Analyze the provided photograph. Identify the landmark, monument, or place shown (or describe the architectural/geographic scene if it is not a single famous monument).
Return ONLY valid JSON (no markdown fences) matching this exact structure:
{
  "name": "Landmark Name",
  "location": "City or Region",
  "country": "Country",
  "coordinates": "Lat/Long string",
  "eraBuilt": "Construction dates or era",
  "architecturalStyle": "Architectural style",
  "confidence": "e.g. 98% Match",
  "tagline": "One vivid poetic sentence",
  "tags": ["Tag 1", "Tag 2", "Tag 3"],
  "trivia": "One surprising factual trivia sentence",
  "overviewSummary": "2-3 rich sentences explaining significance and design",
  "snapshot": [
    {"label": "Best Season", "value": "..."},
    {"label": "Ideal Visit", "value": "..."},
    {"label": "Key Material", "value": "..."},
    {"label": "Recognition", "value": "..."}
  ],
  "timeline": [
    {"year": "...", "title": "...", "description": "..."},
    {"year": "...", "title": "...", "description": "..."},
    {"year": "...", "title": "...", "description": "..."}
  ],
  "highlights": [
    {"badge": "Must-See", "title": "...", "description": "...", "secret": "..."},
    {"badge": "Architecture", "title": "...", "description": "...", "secret": "..."},
    {"badge": "Photo Spot", "title": "...", "description": "...", "secret": "..."}
  ],
  "suggestedPrompts": ["Question 1?", "Question 2?", "Question 3?"],
  "assistantGreeting": "Friendly 2-3 sentence identification message explaining visual clues you noticed in the photo.",
  "quiz": [
    {"question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..."},
    {"question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 1, "explanation": "..."},
    {"question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 2, "explanation": "..."}
  ]
}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: systemPrompt },
              {
                inlineData: {
                  mimeType: mimeType || 'image/jpeg',
                  data: base64
                }
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: 'application/json'
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error?.message || `Gemini API error (${response.status})`);
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    return JSON.parse(cleaned);
  }

  async function callGeminiChat(userMessage, landmark) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      state.geminiApiKey
    )}`;

    const contextText = `You are WonderLens AI Place Assistant. The user is currently viewing "${landmark.name}" (${landmark.location}, ${landmark.country}).
Facts: Built ${landmark.eraBuilt}. Style: ${landmark.architecturalStyle}. Summary: ${landmark.overviewSummary}.
Recent chat: ${state.chatHistory
      .slice(-6)
      .map((m) => `${m.role}: ${m.text}`)
      .join('\n')}
Answer the user's question concisely, warmly, and accurately in 2-4 sentences: "${userMessage}"`;

    const parts = [{ text: contextText }];
    if (state.currentImageBase64) {
      parts.push({
        inlineData: {
          mimeType: state.currentImageMime || 'image/jpeg',
          data: state.currentImageBase64
        }
      });
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { temperature: 0.65 }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error?.message || `Gemini API error (${response.status})`);
    }
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'I could not generate a response right now.';
  }

  function generateDemoChatReply(userMessage, landmark) {
    const q = userMessage.toLowerCase();
    const qa = landmark.qaKnowledge || {};

    // Check specific knowledge entries first
    for (const [keyword, answer] of Object.entries(qa)) {
      if (q.includes(keyword)) return answer;
    }

    if (q.includes('when') && (q.includes('built') || q.includes('old') || q.includes('year') || q.includes('history'))) {
      const firstEv = landmark.timeline?.[0];
      return `${landmark.name} dates primarily to ${landmark.eraBuilt}. ${
        firstEv ? `${firstEv.year}: ${firstEv.description}` : landmark.overviewSummary
      }`;
    }
    if (q.includes('where') || q.includes('location') || q.includes('country') || q.includes('coord')) {
      return `${landmark.name} is located in ${landmark.location}, ${landmark.country} (${landmark.coordinates}).`;
    }
    if (q.includes('style') || q.includes('architect') || q.includes('built') || q.includes('made')) {
      return `Its design exemplifies ${landmark.architecturalStyle}. ${landmark.trivia}`;
    }
    if (q.includes('secret') || q.includes('hidden') || q.includes('highlight') || q.includes('see')) {
      const h = landmark.highlights?.[0];
      return h
        ? `A favorite highlight is "${h.title}": ${h.description} Insider secret: ${h.secret}`
        : landmark.trivia;
    }
    if (q.includes('best time') || q.includes('season') || q.includes('crowd') || q.includes('visit') || q.includes('tip')) {
      const snap = landmark.snapshot?.[0];
      const snap2 = landmark.snapshot?.[1];
      return `For ${landmark.name}, ${snap ? `${snap.label}: ${snap.value}. ` : ''}${
        snap2 ? `${snap2.label}: ${snap2.value}. ` : ''
      }Check the Visitor Highlights tab below for uncrowded viewpoints and insider secrets!`;
    }
    if (q.includes('photo') || q.includes('picture') || q.includes('camera')) {
      const photoSpot = landmark.highlights?.[0];
      return photoSpot
        ? `Top photo tip for ${landmark.name}: head to "${photoSpot.title}". ${photoSpot.secret}`
        : `Golden hour right after sunrise gives the warmest tones on ${landmark.name}.`;
    }

    return `${landmark.name} (${landmark.location}, ${landmark.country}) is renowned for ${landmark.architecturalStyle}. Fun fact: ${landmark.trivia} Try asking about its architecture, best visiting season, photo tips, or hidden secrets!`;
  }

  // =========================================================================
  // 7. Selection & Identification Orchestration
  // =========================================================================
  function setAnalyzing(isAnalyzing, message = 'Analyzing architectural features...') {
    state.isBusy = isAnalyzing;
    els.analyzingText.textContent = message;
    els.analyzingOverlay.hidden = !isAnalyzing;
    els.reanalyzeBtn.disabled = isAnalyzing;
  }

  function activateLandmark(landmark, options = {}) {
    const {
      sourceLabel = `${landmark.location}, ${landmark.country}`,
      confidenceText = 'Identified • 99% Match',
      greeting = null,
      showDemoMatchBar = false,
      isSample = false
    } = options;

    state.activeLandmark = landmark;
    state.isCustomUpload = !isSample;
    state.currentSourceLabel = sourceLabel;

    if (isSample && landmark.image) {
      state.currentImageSrc = landmark.image;
      state.currentImageBase64 = '';
    }

    // Update Preview Card
    els.previewImage.src = state.currentImageSrc || landmark.image;
    els.previewImage.alt = `${landmark.name} preview`;
    els.previewTitle.textContent = landmark.name;
    els.previewSource.textContent = sourceLabel;
    els.confidenceBadge.textContent = confidenceText;

    // Update Assistant Panel
    els.assistantLandmarkName.textContent = landmark.name;
    els.demoMatchBar.hidden = !showDemoMatchBar;

    const initialGreeting =
      greeting ||
      `I've loaded **${landmark.name}** in ${landmark.location}, ${landmark.country} (${landmark.eraBuilt}).\n${landmark.overviewSummary}\nAsk me anything below—or pick a quick question chip!`.replace(/\*\*/g, '');

    state.chatHistory = [{ role: 'ai', text: initialGreeting }];
    renderChat();
    renderPromptChips(landmark);

    // Update Sample Cards, Dashboard & Quiz
    renderSampleCards();
    renderDashboard(landmark);
  }

  async function selectSample(sampleId) {
    const landmark = LANDMARKS[sampleId];
    if (!landmark) return;

    state.currentImageSrc = landmark.image;
    state.currentImageBase64 = '';
    state.currentImageMime = 'image/jpeg';

    activateLandmark(landmark, {
      isSample: true,
      sourceLabel: `Sample Destination • ${landmark.location}, ${landmark.country}`,
      confidenceText: `Sample • ${landmark.country}`,
      greeting: `Welcome to ${landmark.name} in ${landmark.location}, ${landmark.country}! Built around ${landmark.eraBuilt} in ${landmark.architecturalStyle}, here’s a fun starter fact: ${landmark.trivia}\n\nWhat would you like to know about visiting or its history?`
    });
  }

  async function runIdentificationOnCurrentPhoto(filenameHint = 'uploaded-photo.jpg') {
    if (state.isBusy) return;

    // Gemini Live Vision Mode
    if (state.activeMode === 'gemini' && state.geminiApiKey) {
      setAnalyzing(true, 'Sending photo to Gemini Vision AI...');
      try {
        let base64 = state.currentImageBase64;
        let mime = state.currentImageMime;

        if (!base64 && state.currentImageSrc) {
          const converted = await urlToBase64(state.currentImageSrc);
          base64 = converted.base64;
          mime = converted.mimeType;
          state.currentImageBase64 = base64;
          state.currentImageMime = mime;
        }

        const aiData = await callGeminiVisionIdentify(base64, mime);
        const paletteColors = ['#4F46E5', '#0EA5A4', '#FF5E4D'];
        const dynamicLandmark = {
          id: 'gemini-live-' + Date.now(),
          name: aiData.name || 'Identified Landmark',
          location: aiData.location || 'Unknown Location',
          country: aiData.country || '',
          coordinates: aiData.coordinates || 'Location via Gemini Vision',
          eraBuilt: aiData.eraBuilt || 'Historical Era',
          architecturalStyle: aiData.architecturalStyle || 'Architectural Landmark',
          tagline: aiData.tagline || 'Identified live via Google Gemini Vision.',
          image: state.currentImageSrc,
          accent: paletteColors[0],
          accent2: paletteColors[1],
          softBg: '#EEF2FF',
          tags: aiData.tags || ['Gemini Live AI', 'Vision Identified'],
          trivia: aiData.trivia || 'Analyzed in real time using Gemini multimodal vision.',
          overviewSummary: aiData.overviewSummary || '',
          snapshot: aiData.snapshot || [],
          timeline: aiData.timeline || [],
          highlights: aiData.highlights || [],
          suggestedPrompts: aiData.suggestedPrompts || [
            'What architectural details stand out?',
            'Best time of day to visit?',
            'Tell me an interesting hidden secret!'
          ],
          quiz: aiData.quiz || []
        };

        activateLandmark(dynamicLandmark, {
          isSample: false,
          sourceLabel: `Gemini Vision • ${dynamicLandmark.location}${dynamicLandmark.country ? ', ' + dynamicLandmark.country : ''}`,
          confidenceText: aiData.confidence || 'Gemini Live Match',
          greeting:
            aiData.assistantGreeting ||
            `I identified this photo as ${dynamicLandmark.name} (${dynamicLandmark.location}, ${dynamicLandmark.country}). Ask me any follow-up questions below!`
        });
        setAnalyzing(false);
        return;
      } catch (err) {
        setAnalyzing(false);
        state.chatHistory.push({
          role: 'ai',
          text: `Gemini Live analysis hit an issue (${err.message}). Falling back to Demo Mode analysis so you can keep exploring!`
        });
        renderChat();
        // Fall through to Demo Mode below
      }
    }

    // Demo Analyzer Mode
    setAnalyzing(true, 'Scanning visual palette & landmark clues...');
    await new Promise((r) => setTimeout(r, 650));

    const matched = matchLandmarkByFilename(filenameHint);
    const palette = extractPaletteFromImage(els.previewImage);

    if (matched) {
      const cloned = { ...matched, image: state.currentImageSrc };
      activateLandmark(cloned, {
        isSample: false,
        sourceLabel: `Uploaded Photo (${filenameHint}) • ${matched.location}, ${matched.country}`,
        confidenceText: 'Demo Match • 96%',
        greeting: `Demo Analyzer matched your photo "${filenameHint}" to ${matched.name} in ${matched.location}, ${matched.country}!\nStyle: ${matched.architecturalStyle}. Fun fact: ${matched.trivia}\nAsk follow-up questions below, or add a Gemini API key for unrestricted vision recognition.`
      });
    } else {
      const custom = buildCustomDemoLandmark(filenameHint, palette);
      activateLandmark(custom, {
        isSample: false,
        sourceLabel: `Uploaded Photo • ${filenameHint}`,
        confidenceText: 'Demo Visual Scan',
        showDemoMatchBar: true,
        greeting: `I've loaded your photo "${filenameHint}" and extracted its dominant color palette! In offline Demo Mode, I can automatically recognize landmarks named in the file (like "taj", "colosseum", "eiffel", or "petra").\n\nPick a close match from the yellow bar above, explore the sample destinations, or paste a Gemini API key on the left for live recognition of any photo.`
      });
    }

    setAnalyzing(false);
  }

  async function handleFileUpload(file) {
    if (!file || !file.type.startsWith('image/')) {
      els.apiFeedback.textContent = 'Please upload a valid image file (JPG, PNG, or WebP).';
      els.apiFeedback.className = 'api-feedback error';
      return;
    }

    try {
      const { dataUrl, base64, mimeType } = await fileToBase64(file);
      state.currentImageSrc = dataUrl;
      state.currentImageBase64 = base64;
      state.currentImageMime = mimeType;
      els.previewImage.src = dataUrl;

      els.previewImage.onload = () => extractPaletteFromImage(els.previewImage);
      await runIdentificationOnCurrentPhoto(file.name);
    } catch {
      els.apiFeedback.textContent = 'Could not read that image file. Please try another photo.';
      els.apiFeedback.className = 'api-feedback error';
    }
  }

  // =========================================================================
  // 8. Mode & API Key Management
  // =========================================================================
  function updateModeUI() {
    const isLive = state.activeMode === 'gemini' && Boolean(state.geminiApiKey);
    if (state.activeMode === 'gemini' && !state.geminiApiKey) {
      els.apiFeedback.textContent = 'Paste and activate a Gemini API key below to use Gemini Live AI.';
      els.apiFeedback.className = 'api-feedback';
    }

    els.modeDemoBtn.classList.toggle('active', state.activeMode === 'demo');
    els.modeGeminiBtn.classList.toggle('active', state.activeMode === 'gemini');

    els.navModeBtn.classList.toggle('live', isLive);
    els.navModeText.textContent = isLive ? 'Gemini Live AI' : 'Demo Analyzer';

    els.apiStatusTag.classList.toggle('live', isLive);
    els.apiStatusTag.textContent = isLive ? 'Gemini Key Active' : 'Demo Mode Active';
    els.clearKeyBtn.hidden = !state.geminiApiKey;
  }

  function renderDemoMatchChips() {
    const options = ['taj-mahal', 'colosseum', 'machu-picchu', 'fushimi-inari', 'eiffel-tower', 'petra'];
    els.demoMatchChips.innerHTML = options
      .map(
        (id) => `<button type="button" class="demo-match-chip" data-match-id="${id}">${escapeHtml(LANDMARKS[id].name)}</button>`
      )
      .join('');
  }

  // =========================================================================
  // 9. Event Listeners
  // =========================================================================
  function bindEvents() {
    // Mobile nav toggle
    els.navToggle.addEventListener('click', () => {
      const open = els.navLinks.classList.toggle('open');
      els.navToggle.setAttribute('aria-expanded', String(open));
    });

    els.navLinks.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link')) {
        els.navLinks.classList.remove('open');
        els.navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Navbar mode pill scrolls smoothly to API key config
    els.navModeBtn.addEventListener('click', () => {
      els.apiKeyCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      els.geminiKeyInput.focus({ preventScroll: true });
    });

    // Sample Destination click-to-test
    els.samplesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-sample-id]');
      if (!card) return;
      selectSample(card.dataset.sampleId);
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.samplesGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.sample-card');
        if (card) {
          e.preventDefault();
          selectSample(card.dataset.sampleId);
        }
      }
    });

    // Segmented Mode Toggle
    els.modeDemoBtn.addEventListener('click', () => {
      state.activeMode = 'demo';
      updateModeUI();
    });

    els.modeGeminiBtn.addEventListener('click', () => {
      state.activeMode = 'gemini';
      updateModeUI();
      if (!state.geminiApiKey) {
        els.geminiKeyInput.focus();
      }
    });

    // Drag-and-Drop / Click-to-Upload
    els.dropzone.addEventListener('click', () => els.photoInput.click());
    els.dropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        els.photoInput.click();
      }
    });

    els.photoInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) handleFileUpload(file);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach((evtName) => {
      els.dropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        els.dropzone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach((evtName) => {
      els.dropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        els.dropzone.classList.remove('drag-over');
      });
    });

    els.dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFileUpload(file);
    });

    // Re-analyze current photo
    els.reanalyzeBtn.addEventListener('click', () => {
      const hint = state.activeLandmark?.name || 'landmark.jpg';
      runIdentificationOnCurrentPhoto(hint);
    });

    // Extract palette whenever preview image loads
    els.previewImage.addEventListener('load', () => {
      extractPaletteFromImage(els.previewImage);
    });

    // API Key Controls
    els.toggleKeyVisBtn.addEventListener('click', () => {
      const isHidden = els.geminiKeyInput.type === 'password';
      els.geminiKeyInput.type = isHidden ? 'text' : 'password';
      els.toggleKeyVisBtn.textContent = isHidden ? 'Hide' : 'Show';
    });

    els.saveKeyBtn.addEventListener('click', () => {
      const key = els.geminiKeyInput.value.trim();
      if (!key) {
        els.apiFeedback.textContent = 'Please paste a Gemini API key first, or keep exploring in Demo Mode.';
        els.apiFeedback.className = 'api-feedback error';
        return;
      }
      state.geminiApiKey = key;
      state.activeMode = 'gemini';
      els.apiFeedback.textContent = 'Gemini API key activated for this session! Upload a photo or click "Identify Place".';
      els.apiFeedback.className = 'api-feedback success';
      updateModeUI();
    });

    els.clearKeyBtn.addEventListener('click', () => {
      state.geminiApiKey = '';
      state.activeMode = 'demo';
      els.geminiKeyInput.value = '';
      els.apiFeedback.textContent = 'API key cleared. Switched back to offline Demo Analyzer.';
      els.apiFeedback.className = 'api-feedback';
      updateModeUI();
    });

    // Demo Match Chips
    els.demoMatchChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-match-id]');
      if (!btn) return;
      const matched = LANDMARKS[btn.dataset.matchId];
      if (!matched) return;
      const currentUploadSrc = state.currentImageSrc;
      const cloned = { ...matched, image: currentUploadSrc || matched.image };
      activateLandmark(cloned, {
        isSample: false,
        sourceLabel: `Matched with ${matched.name} • ${matched.location}`,
        confidenceText: 'Manual Demo Match',
        showDemoMatchBar: false,
        greeting: `Loaded full profile for ${matched.name} while keeping your uploaded photo in the live preview! Ask any follow-up questions below.`
      });
    });

    // Chat Interactions
    async function sendUserQuestion(text) {
      const trimmed = text.trim();
      if (!trimmed || !state.activeLandmark) return;

      state.chatHistory.push({ role: 'user', text: trimmed });
      renderChat();
      els.chatInput.value = '';
      showTypingIndicator();

      try {
        let reply;
        if (state.activeMode === 'gemini' && state.geminiApiKey) {
          reply = await callGeminiChat(trimmed, state.activeLandmark);
        } else {
          await new Promise((r) => setTimeout(r, 380));
          reply = generateDemoChatReply(trimmed, state.activeLandmark);
        }
        removeTypingIndicator();
        state.chatHistory.push({ role: 'ai', text: reply });
        renderChat();
      } catch (err) {
        removeTypingIndicator();
        const fallback = generateDemoChatReply(trimmed, state.activeLandmark);
        state.chatHistory.push({
          role: 'ai',
          text: `(Gemini API note: ${err.message}) Here is what I know from the local guide:\n${fallback}`
        });
        renderChat();
      }
    }

    els.chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendUserQuestion(els.chatInput.value);
    });

    els.promptChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.prompt-chip');
      if (chip) sendUserQuestion(chip.textContent);
    });

    els.resetChatBtn.addEventListener('click', () => {
      if (!state.activeLandmark) return;
      state.chatHistory = [
        {
          role: 'ai',
          text: `Fresh conversation started for ${state.activeLandmark.name}! Ask me about its architecture, history, best visiting times, or hidden secrets.`
        }
      ];
      renderChat();
    });

    // Dashboard Tabs
    els.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        els.tabBtns.forEach((b) => {
          const active = b.dataset.tab === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        els.tabPanels.forEach((panel) => {
          const match = panel.id === `panel-${target}`;
          panel.classList.toggle('active', match);
          panel.hidden = !match;
        });
      });
    });

    // Timeline Controls
    els.timelineRail.addEventListener('click', (e) => {
      const node = e.target.closest('[data-timeline-idx]');
      if (!node || !state.activeLandmark) return;
      state.activeTimelineIdx = Number(node.dataset.timelineIdx);
      renderTimeline(state.activeLandmark);
    });

    els.prevEventBtn.addEventListener('click', () => {
      if (!state.activeLandmark || state.activeTimelineIdx <= 0) return;
      state.activeTimelineIdx -= 1;
      renderTimeline(state.activeLandmark);
    });

    els.nextEventBtn.addEventListener('click', () => {
      if (!state.activeLandmark) return;
      const max = (state.activeLandmark.timeline?.length || 1) - 1;
      if (state.activeTimelineIdx >= max) return;
      state.activeTimelineIdx += 1;
      renderTimeline(state.activeLandmark);
    });

    // Reveal Insider Secret Toggles
    els.highlightsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.reveal-secret-btn');
      if (!btn) return;
      const idx = btn.dataset.secretIdx;
      const content = document.getElementById(`secret-${idx}`);
      if (!content) return;
      const isHidden = content.hidden;
      content.hidden = !isHidden;
      btn.setAttribute('aria-expanded', String(isHidden));
      btn.innerHTML = isHidden ? '&#128275; Hide Insider Secret' : '&#128274; Reveal Insider Secret';
    });

    // Interactive Mini-Quiz Events
    els.quizBody.addEventListener('click', (e) => {
      const landmark = state.activeLandmark;
      if (!landmark) return;

      const optBtn = e.target.closest('.quiz-option');
      if (optBtn && !state.quizAnswered) {
        const chosenIdx = Number(optBtn.dataset.optionIdx);
        const q = landmark.quiz[state.quizIndex];
        state.quizAnswered = true;

        const isCorrect = chosenIdx === q.correctIndex;
        if (isCorrect) state.quizScore += 1;

        const allOpts = els.quizBody.querySelectorAll('.quiz-option');
        allOpts.forEach((btn, idx) => {
          btn.disabled = true;
          if (idx === q.correctIndex) btn.classList.add('correct');
          else if (idx === chosenIdx && !isCorrect) btn.classList.add('incorrect');
        });

        els.quizScorePill.textContent = `Score: ${state.quizScore}`;
        const expBox = document.getElementById('quizExplanation');
        if (expBox) {
          expBox.hidden = false;
          const isLast = state.quizIndex >= landmark.quiz.length - 1;
          expBox.innerHTML = `
            <p><strong>${isCorrect ? 'Correct!' : 'Not quite!'}</strong> ${escapeHtml(q.explanation)}</p>
            <button type="button" class="btn btn-primary" id="nextQuizQuestionBtn">
              ${isLast ? 'See Results' : 'Next Question &rarr;'}
            </button>
          `;
        }
        return;
      }

      if (e.target.closest('#nextQuizQuestionBtn')) {
        state.quizIndex += 1;
        state.quizAnswered = false;
        renderQuiz(landmark);
        return;
      }

      if (e.target.closest('#retakeQuizBtn')) {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizAnswered = false;
        renderQuiz(landmark);
        return;
      }

      if (e.target.closest('#nextSampleQuizBtn')) {
        const curIdx = SAMPLE_IDS.indexOf(landmark.id);
        const nextId = SAMPLE_IDS[(curIdx + 1) % SAMPLE_IDS.length];
        selectSample(nextId);
        document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // =========================================================================
  // 10. Initialize App
  // =========================================================================
  function init() {
    renderDemoMatchChips();
    updateModeUI();
    bindEvents();
    selectSample('taj-mahal');
  }

  init();
})();

