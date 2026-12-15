/* =====================================================================
   MAP LOGO TWEAKS: how each logo looks ON THE MAP.
   Keyed by "<folder>/<party id>" (folder = the parties.js key's first part,
   lower case: "ES-CT" -> es). After editing, double-click update-logos.bat.

     crop: [x, y, w, h]   keep only part of the logo; fractions of the original
                          image, e.g. [0, 0, 0.5, 1] = left half
     mode: "auto"         default. White background removed; parts in the
                          party/logo colour turn white; other colours kept;
                          a coloured box with white text loses the box.
           "knockout"     force: logo colour -> white, white -> see-through
           "box"          force: logo colour -> see-through, white -> white
           "white"        the whole logo in one colour (white, or dark on light colours)
           "original"     the logo's own colours (minus the party colour)
           "asis"         the logo exactly as it is (only the outside removed)
           "keep"         like asis, but near-white parts and soft edges keep their own colours too
     ink: "#hex"          colour used instead of white
     keys: ["#hex", ...]  extra colours to treat as "the logo colour"
     scale: 1.2           make this logo bigger/smaller on the map
     protect: [[x,y,w,h]] parts that keep their own colours (fractions of the cropped logo)
     erase: [[x,y,w,h]]   parts to blank out (fractions of the cropped logo)
     pad: true            for logos whose shapes touch the image edge
     logoFile: "Name.svg" use this exact Wikipedia/Commons file (then run download-logos.bat)
   ===================================================================== */
window.LOGO_TWEAKS = {
  // Germany
  "de/cdu":        { protect: [[0, 0, 0.25, 1]] },  // flag bars keep their colours
  "de/spd":        { crop: [0, 0, 0.62, 1] },
  // de/gruene: your sunflower file, no tweaks needed
  "de/fw":         { scale: 1.4 },
  "de/partei":     { mode: "white" },
  "de/tierschutz": { crop: [0.29, 0.08, 0.42, 0.52] },
  "de/familie":    { crop: [0, 0, 0.685, 0.76] },

  // France
  "fr/rn":    { crop: [0.215, 0.2, 0.075, 0.61], erase: [[0.9, 0, 0.1, 0.45], [0.93, 0.5, 0.07, 0.5]] },   // just the R and N
  "fr/lfi":   { crop: [0, 0, 0.29, 1] },
  "fr/ps":    { crop: [0, 0, 0.27, 1] },
  "fr/lr":    { crop: [0.33, 0, 0.35, 0.74] },
  "fr/eco":   { crop: [0, 0.17, 0.175, 0.83], erase: [[0.66, 0, 0.34, 0.43]], mode: "original" },   // just the flower
  "fr/hor":   { crop: [0, 0, 0.49, 1] },
  "fr/udr":   { crop: [0, 0, 1, 0.78] },
  "fr/udi":   { crop: [0, 0, 1, 0.66] },
  "fr/pcf":   { crop: [0, 0, 0.55, 0.83], erase: [[0.93, 0.66, 0.07, 0.34]] },   // just the star
  "fr/rec":   { crop: [0, 0, 1, 0.86] },
  "fr/modem": { logoFile: "MoDem logo 2019.svg", crop: [0.007, 0, 0.311, 1] },   // just the "Mo Dem" box

  // Italy
  "it/pd": { crop: [0, 0, 1, 0.7] },
  "it/iv": { crop: [0.05, 0.1, 0.9, 0.6] },

  // Spain
  "es/sumar": { crop: [0, 0.2, 1, 0.8] },
  "es/cs":    { crop: [0, 0, 1, 0.62] },
  "es/bng":   { mode: "asis" },
  "es/gb":    { crop: [0.2, 0, 0.6, 0.7], mode: "white" },

  // Portugal
  "pt/psd": { crop: [0, 0, 1, 0.8] },
  "pt/cds": { mode: "knockout" },
  "pt/pan": { crop: [0, 0, 1, 0.78] },

  // UK & Ireland
  "gb/wlab":  { crop: [0, 0, 0.48, 1] },
  "gb/wcon":  { crop: [0.53, 0, 0.47, 1] },
  "gb/wld":   { crop: [0, 0, 1, 0.5] },
  "ie/aontu": { crop: [0, 0, 1, 0.72] },

  // Benelux
  "nl/cda":     { logoFile: "CDA logo 2021.svg" },
  "nl/fvd":     { crop: [0, 0, 0.22, 1] },
  "nl/cu":      { crop: [0, 0, 1, 0.55] },
  "nl/bij1":    { mode: "asis" },
  "be/nva":     { crop: [0, 0, 1, 0.72] },
  "be/engages": { crop: [0.2, 0, 0.6, 0.42] },
  "be/csp":     { crop: [0, 0, 1, 0.72] },
  "lu/csv":     { mode: "asis" },
  "lu/dp":      { crop: [0, 0, 1, 0.62], mode: "knockout" },

  // Alpine & microstates
  "at/neos":    { crop: [0, 0, 0.68, 1] },
  "at/bier":    { mode: "asis" },
  "ch/svp":     { crop: [0, 0, 1, 0.85] },
  "ch/fdp":     { crop: [0, 0, 1, 0.8] },
  "ch/mitte":   { crop: [0, 0, 1, 0.75] },
  "ch/evp":     { mode: "asis" },
  "ch/edu":     { crop: [0, 0, 1, 0.6] },
  "ch/mcg":     { crop: [0, 0, 1, 0.75] },
  "li/vu":      { crop: [0, 0, 1, 0.55] },
  "mc/unm":     { crop: [0, 0, 1, 0.6] },
  "sm/libera":  { crop: [0, 0, 1, 0.85] },
  "ad/concord": { crop: [0, 0, 1, 0.78] },
  "mt/adpd":    { mode: "original" },

  // Nordics
  "se/s":  { crop: [0, 0, 1, 0.8] },
  "se/m":  { mode: "asis" },
  "se/kd": { mode: "asis" },
  "dk/a":  { crop: [0.33, 0, 0.24, 0.6] },
  "fi/ps": { mode: "asis" },
  "is/p":  { crop: [0.06, 0.2, 0.3, 0.6], mode: "original" },

  // Central Europe
  "cz/ano":     { crop: [0, 0, 1, 0.78] },
  "hu/lmp":     { crop: [0, 0, 0.42, 1] },
  "sk/sas":     { mode: "asis" },
  "si/sds":     { crop: [0, 0, 1, 0.62] },
  "si/resnica": { crop: [0, 0, 1, 0.55] },

  // Baltics
  "lv/prog": { crop: [0, 0, 1, 0.62] },
  "lv/lpv":  { mode: "asis" },

  // South-east
  "gr/nd":     { crop: [0, 0, 1, 0.8] },
  "gr/syriza": { crop: [0, 0, 1, 0.75] },
  "gr/sye":    { crop: [0, 0, 0.23, 1] },
  "gr/pasok":  { crop: [0, 0, 1, 0.78] },
  "rs/ds":     { crop: [0, 0, 0.78, 1] },
  "rs/svm":    { crop: [0, 0, 1, 0.72] },
  "ba/hdzbih": { crop: [0, 0, 1, 0.72] },
  "me/dnp":    { mode: "asis" },
  "me/snp":    { crop: [0, 0, 1, 0.65] },
  "al/ps":     { mode: "white" }
};

// ---- Review pass: readability and crops ("white" = one solid colour that stands out) ----
Object.assign(window.LOGO_TWEAKS, {
  "it/avs": { crop: [0.2, 0.03, 0.6, 0.37] },          // just "Alleanza Verdi Sinistra"
  "it/iv":  { crop: [0.3, 0.12, 0.42, 0.42] },         // just the V
  "it/nm":  { crop: [0.05, 0.25, 0.9, 0.42] },         // just "NOI MODERATI"
  "es/podemos": { mode: "white" },
  "es/erc":     { mode: "white" },
  "pt/ps":  { mode: "white" },
  "pt/cds": { crop: [0, 0, 1, 0.8], mode: "white" },
  "pt/adn": { mode: "asis" },
  "gb/sdlp": { mode: "white" },
  "ie/lab":  { mode: "box" },
  "ie/i4c":  { mode: "white" },
  "nl/pro":  { mode: "white" },
  "nl/dna":  { crop: [0.2, 0.33, 0.78, 0.52], mode: "white" },
  "nl/opnl": { crop: [0, 0.05, 0.38, 0.9] },
  "be/groen":   { mode: "white" },
  "be/mr":      { crop: [0.08, 0.15, 0.84, 0.7] },
  "be/engages": { crop: [0.2, 0, 0.6, 0.47] },
  "lu/dp":  { crop: [0, 0, 0.72, 0.64], mode: "knockout" },
  "ch/sp":  { crop: [0.12, 0.25, 0.56, 0.5] },
  "ch/fdp": { crop: [0, 0, 0.52, 0.45] },
  "sm/pdcs": { mode: "white" },
  "dk/b":    { mode: "white" },
  "gl/dem":  { mode: "white" },
  "gl/naleraq": { mode: "knockout" },
  "fo/f":    { mode: "asis" },
  "fo/d":    { crop: [0.78, 0, 0.22, 1], mode: "asis" },
  "no/frp":  { mode: "knockout" },
  "no/h":    { mode: "white" },
  "pl/lewica": { mode: "box" },
  "pl/psl":    { mode: "white" },
  "cz/spd":    { mode: "knockout" },
  "cz/top09":  { crop: [0, 0, 1, 0.55], mode: "asis" },
  "cz/prisaha": { crop: [0, 0, 1, 0.72], mode: "white" },
  "sk/smer":   { mode: "white" },
  "sk/slovensko": { crop: [0.07, 0.05, 0.86, 0.9] },
  "si/sls":    { mode: "white" },
  "hr/mozemo": { mode: "white" },
  "hr/sdss":   { mode: "white" },
  "cy/tdp":    { mode: "white" },
  "ro/psd":    { crop: [0.08, 0.08, 0.84, 0.84] },
  "ro/udmr":   { crop: [0.04, 0.04, 0.92, 0.92], mode: "knockout" },
  "ro/pot":    { mode: "white" },
  "ro/fd":     { mode: "white" },
  "md/pn":     { mode: "asis" },
  "rs/ssp":    { mode: "white" },
  "rs/srce":   { mode: "white" },
  "ba/snsd":   { mode: "white" },
  "me/dps":    { mode: "white" },
  "me/nsd":    { mode: "white" },
  "me/dnp":    { mode: "box" },
  "me/dcg":    { mode: "white" },
  "xk/ldk":    { mode: "white" },
  "xk/aak":    { crop: [0.25, 0.2, 0.5, 0.6], mode: "white" },
  "ua/es":     { mode: "white" },
  "by/br":     { mode: "white" },
  "ge/fnua":   { mode: "white" },
  "kz/ppk":    { mode: "asis" }
});
// ---- Review pass 2 ----
Object.assign(window.LOGO_TWEAKS, {
  "it/iv":  { crop: [0.12, 0.07, 0.57, 0.41], mode: "white" },   // just the V
  "it/nm":  { crop: [0.04, 0.27, 0.92, 0.36] },                  // just "NOI MODERATI"
  "pt/cds": { crop: [0.03, 0.04, 0.94, 0.73], mode: "white" },   // arrows and circle
  "ie/lab": { crop: [0.05, 0.05, 0.9, 0.9], mode: "box" },
  "lu/dp":  { crop: [0, 0, 0.72, 0.61], pad: true }               // just "D:P"
});Object.assign(window.LOGO_TWEAKS, {
  "it/nm":  { crop: [0.04, 0.2, 0.92, 0.39], erase: [[0, 0, 0.1, 0.62], [0.9, 0, 0.1, 0.62]] },
  "ie/lab": { crop: [0.1, 0.22, 0.82, 0.6] }
});Object.assign(window.LOGO_TWEAKS, {
  "it/nm":  { crop: [0.04, 0.2, 0.92, 0.39], erase: [[0, 0, 0.12, 1], [0.88, 0, 0.12, 1], [0, 0, 1, 0.22]] },
  "me/dnp": { crop: [0.05, 0.27, 0.92, 0.36], mode: "white" },   // just the letters
  "xk/aak": { crop: [0.22, 0.15, 0.56, 0.7], mode: "asis" },     // the dark centre of the seal
  "ro/psdu": { mode: "white" },
  "gr/elas": { mode: "white", crop: [0, 0, 1, 0.68] }
});Object.assign(window.LOGO_TWEAKS, {
  "it/nm":  { crop: [0.04, 0.27, 0.92, 0.36], erase: [[0, 0, 0.17, 0.36], [0.83, 0, 0.17, 0.36]] },
  "me/dnp": { mode: "asis" },
  "xk/aak": { crop: [0.13, 0.08, 0.74, 0.84], mode: "asis" }
});Object.assign(window.LOGO_TWEAKS, {
  "it/nm":  { crop: [0.05, 0.2, 0.9, 0.43], erase: [[0, 0, 0.18, 0.45], [0.82, 0, 0.18, 0.45]] }
});
// ---- Less text: keep only the recognisable part ----
Object.assign(window.LOGO_TWEAKS, {
  "se/mp":   { crop: [0.67, 0, 0.33, 1], mode: "asis" },          // dandelion
  "dk/i":    { crop: [0.34, 0, 0.32, 1] },                         // "LA" circle
  "dk/m":    { crop: [0, 0, 0.17, 1], mode: "box" },               // the M
  "gb/lab":  { crop: [0, 0, 0.19, 1], mode: "white" },             // rose
  "gb/slab": { crop: [0, 0, 0.2, 1], mode: "white" },              // thistle
  "gb/wlab": { crop: [0.47, 0, 0.055, 0.62], mode: "white" },      // rose
  "ua/es":   { crop: [0, 0, 0.33, 1] },                            // ЄС
  "es/psoe": { crop: [0.52, 0, 0.48, 1], mode: "box", pad: true }, // fist and rose
  "es/psc":  { crop: [0.52, 0, 0.48, 1], mode: "box", pad: true },
  "es/pse":  { crop: [0.05, 0.18, 0.9, 0.32], mode: "white" },     // "PSE-EE"
  "sk/smer": { crop: [0, 0, 1, 0.86], mode: "white" },
  "sk/hlas": { mode: "box", erase: [[0.22, 0.5, 0.62, 0.13]] },
  "gr/sye":  { crop: [0, 0, 0.28, 1], mode: "asis" },              // shield
  "gr/paron": { crop: [0.05, 0, 0.9, 0.57] },
  "gr/elpida": { erase: [[0.48, 0.77, 0.52, 0.23]] },
  "gr/spartans": { crop: [0.2, 0, 0.6, 0.78] },                    // helmet
  "gr/el":   { crop: [0, 0, 0.33, 1], mode: "asis" },              // compass
  "gr/pe":   { crop: [0, 0, 1, 0.55] },                            // ships
  "gr/fl":   { crop: [0.35, 0, 0.3, 0.5] },                        // symbol
  "gr/dem":  { crop: [0, 0, 1, 0.4] }
});Object.assign(window.LOGO_TWEAKS, {
  "es/pse":  { crop: [0.05, 0.2, 0.9, 0.27], mode: "white" },
  "gb/lab":  { crop: [0, 0, 0.165, 1], mode: "white" },
  "gb/wlab": { mapFrom: "gb/lab", crop: [0, 0, 0.165, 1], mode: "white" },   // same rose as UK Labour
  "dk/i":    { crop: [0.36, 0, 0.28, 1] },
  "sk/smer": { crop: [0.18, 0, 0.7, 0.66], mode: "white" },                  // the rose
  "sk/hlas": { crop: [0.12, 0.2, 0.78, 0.3], mode: "white" }                 // "HLAS"
});Object.assign(window.LOGO_TWEAKS, {
  "es/pse":  { crop: [0.02, 0.2, 0.96, 0.27], mode: "white", pad: true },
  "gb/lab":  { crop: [0, 0, 0.165, 1], mode: "white", pad: true },
  "gb/wlab": { mapFrom: "gb/lab", crop: [0, 0, 0.165, 1], mode: "white", pad: true },
  "dk/i":    { crop: [0.375, 0, 0.255, 1], mode: "white", pad: true },
  "sk/hlas": { crop: [0.1, 0.22, 0.84, 0.22], mode: "white", pad: true }
});Object.assign(window.LOGO_TWEAKS, { "gb/lab": { crop: [0, 0, 0.165, 1], mode: "knockout", pad: true } });
Object.assign(window.LOGO_TWEAKS, { "gb/lab": { crop: [0, 0, 0.165, 1], mode: "box", pad: true } });
Object.assign(window.LOGO_TWEAKS, { "gb/lab": { crop: [0, 0, 0.165, 1], mode: "asis", pad: true } });
Object.assign(window.LOGO_TWEAKS, {
  "gb/lab":  { crop: [0, 0, 0.165, 1], mode: "invert" },                      // rose is cut out of a red tile
  "gb/wlab": { mapFrom: "gb/lab", crop: [0, 0, 0.165, 1], mode: "invert" }
});Object.assign(window.LOGO_TWEAKS, {
  "sk/hlas": { crop: [0.1, 0.18, 0.84, 0.34], mode: "box" },
  "dk/i":    { crop: [0.355, 0, 0.268, 1], mode: "white", pad: true }
});Object.assign(window.LOGO_TWEAKS, { "sk/hlas": { crop: [0.12, 0.22, 0.8, 0.34], mode: "box", erase: [[0.82, 0, 0.18, 0.3], [0, 0, 0.04, 1]] } });
Object.assign(window.LOGO_TWEAKS, { "sk/hlas": { crop: [0.1, 0.22, 0.83, 0.34], mode: "box", erase: [[0.55, 0.82, 0.45, 0.18], [0.88, 0, 0.12, 0.22]] } });
Object.assign(window.LOGO_TWEAKS, { "sk/hlas": { crop: [0.1, 0.22, 0.83, 0.34], mode: "whiteonly", erase: [[0.55, 0.82, 0.45, 0.18]] } });
Object.assign(window.LOGO_TWEAKS, { "sk/hlas": { crop: [0.1, 0.22, 0.83, 0.34], mode: "whiteonly", erase: [[0.55, 0.82, 0.45, 0.18], [0.9, 0, 0.1, 0.16]] } });

// ---- Logo files chosen by name ----
Object.assign(window.LOGO_TWEAKS, {
  "ch/fdp": { logoFile: "Logo FDP Die Liberalen de.svg" },          // German version, matches the sidebar name
  "nl/pro": { logoFile: "Progressief Nederland Logo Staand.svg" }    // new PRO logo
});
// ---- Text trim pass 3 (user's list) ----
Object.assign(window.LOGO_TWEAKS, {
  "ad/psda": { crop: [0.52, 0, 0.48, 1], mode: "invert" },
  "ad/lda":  { crop: [0, 0, 0.24, 1], mode: "white" },
  "al/pl":   { crop: [0.12, 0.15, 0.78, 0.35], mode: "whiteonly" },
  "am/cc":   { crop: [0.17, 0.15, 0.66, 0.65] },
  "am/pa":   { crop: [0, 0, 0.55, 1], mode: "white" },
  "am/arf":  { crop: [0.22, 0.12, 0.56, 0.72], mode: "asis", pad: true },
  "am/bha":  { erase: [[0.15, 0.58, 0.8, 0.42]], mode: "asis" },
  "am/strong": { crop: [0.05, 0, 0.62, 0.33], mode: "asis" },
  "ax/lib":  { crop: [0, 0, 0.25, 1] },
  "ax/c":    { crop: [0.77, 0, 0.23, 0.55], mode: "asis" },
  "ax/m":    { crop: [0, 0, 0.17, 1] },
  "ax/s":    { crop: [0, 0, 0.17, 1] },
  "ax/aaf":  { crop: [0, 0, 0.18, 1], mode: "asis" },
  "az/musavat": { crop: [0, 0, 1, 0.8] },
  "ba/dns":  { crop: [0, 0, 0.48, 1] },
  "ba/sp":   { crop: [0, 0, 1, 0.84] },
  "ba/snsd": { crop: [0.25, 0, 0.5, 0.58], mode: "white" },
  "ba/sda":  { crop: [0, 0, 0.27, 1], mode: "asis" },
  "ba/sdp":  { crop: [0, 0, 0.33, 1], mode: "white" },
  "ba/nip":  { crop: [0, 0, 0.32, 1], mode: "asis" },
  "ba/df":   { crop: [0, 0.15, 1, 0.85], mode: "asis" },
  "ba/hdzbih": { crop: [0, 0, 1, 0.82], pad: true },
  "bg/pp":   { crop: [0, 0, 0.21, 1], mode: "asis" },
  "bg/db":   { crop: [0, 0, 0.22, 1], mode: "asis" },
  "bg/vaz":  { crop: [0.12, 0, 0.66, 0.78], mode: "white" },
  "bg/bsp":  { crop: [0, 0, 1, 0.72], mode: "asis" },
  "bg/velichie": { crop: [0.2, 0.12, 0.6, 0.73], mode: "white" },
  "by/br":   { crop: [0, 0, 0.44, 1], mode: "white" },
  "by/rptc": { crop: [0.25, 0.22, 0.5, 0.45], mode: "asis" },
  "ch/gps":  { crop: [0, 0, 1, 0.55] },
  "ch/evp":  { crop: [0.1, 0.25, 0.8, 0.38], mode: "white" },
  "cz/ano":  { crop: [0, 0, 0.66, 0.73], mode: "white" },
  "cz/pirati": { crop: [0, 0, 0.26, 1], mode: "white" },
  "cy/disy": { crop: [0, 0, 0.35, 1], mode: "white" },
  "cy/diko": { crop: [0.12, 0.13, 0.76, 0.6], mode: "whiteonly" },
  "cy/dd":   { crop: [0, 0, 0.22, 1], mode: "asis" },
  "cy/alma": { crop: [0, 0, 1, 0.75] },
  "cy/greens": { crop: [0, 0, 0.18, 1], mode: "asis" },
  "cy/dpn":  { crop: [0.2, 0.15, 0.6, 0.62], mode: "white" },
  "cy/hp":   { crop: [0, 0, 1, 0.68], mode: "white" },
  "dk/v":    { crop: [0, 0, 0.19, 1], mode: "white" },
  "dk/c":    { crop: [0, 0, 0.26, 1], mode: "white" },
  "dk/æ":    { crop: [0.68, 0, 0.17, 0.48], mode: "white" },
  "dk/b":    { crop: [0.87, 0, 0.13, 1], mode: "white" },
  "ee/ekre": { crop: [0.18, 0.15, 0.64, 0.68], mode: "white" },
  "ee/sde":  { crop: [0, 0, 0.21, 1], mode: "white" },
  "ee/parem": { crop: [0, 0, 0.25, 0.5], mode: "white" },
  "es/pacma": { crop: [0.29, 0, 0.42, 0.8], mode: "white" },
  "es/cc":   { crop: [0, 0, 1, 0.66], mode: "asis" },
  "es/do":   { crop: [0.25, 0.35, 0.5, 0.3], mode: "whiteonly" },
  "es/pnv":  { crop: [0, 0, 0.6, 0.65], mode: "asis" },
  "es/erc":  { crop: [0, 0, 0.36, 1], mode: "white" },
  "es/cup":  { crop: [0.2, 0.2, 0.62, 0.62], mode: "asis" },
  "es/ac":   { crop: [0, 0, 0.38, 1], mode: "white" },
  "fi/kok":  { crop: [0, 0, 0.21, 1], mode: "white" },
  "fi/kesk": { crop: [0, 0, 1, 0.73], mode: "white" },
  "fi/vas":  { crop: [0, 0, 1, 0.67], mode: "white" },
  "fi/vihr": { crop: [0, 0, 0.32, 1], mode: "white" },
  "fi/rkp":  { crop: [0.36, 0, 0.27, 1], mode: "asis" },
  "gb/cons": { crop: [0, 0, 0.2, 1], mode: "white" },
  "gb/ld":   { crop: [0.58, 0, 0.42, 0.72], mode: "white" },
  "gb/green": { crop: [0, 0, 0.21, 1], mode: "white" },
  "gb/wpb":  { crop: [0, 0, 0.17, 1], mode: "asis" },
  "gb/sdp":  { crop: [0, 0, 1, 0.63], mode: "white" },
  "gb/plaid": { crop: [0, 0, 0.17, 1], mode: "white" },
  "gb/wcon": { crop: [0, 0, 0.13, 1], mode: "white" },
  "gb/wld":  { crop: [0.58, 0.2, 0.35, 0.55], mode: "white" },
  "gb/wgreen": { crop: [0.1, 0, 0.8, 0.6], mode: "white" },
  "gb/scon": { crop: [0.7, 0, 0.3, 1], mode: "white" },
  "gb/sld":  { crop: [0.68, 0.15, 0.3, 0.48], mode: "white" },
  "im/mlp":  { crop: [0, 0, 1, 0.84], mode: "asis" },
  "je/rj":   { crop: [0.22, 0, 0.17, 0.95], mode: "white" },
  "gb/sf":   { crop: [0, 0, 0.24, 1], mode: "white" },
  "gb/dup":  { crop: [0, 0, 0.45, 0.82], mode: "white" },
  "gb/uup":  { crop: [0, 0.1, 0.45, 0.82], mode: "white" },
  "gb/sdlp": { crop: [0, 0, 0.27, 1], mode: "white" },
  "gb/pbp":  { crop: [0, 0, 0.3, 1], mode: "white" },
  "ge/gd":   { crop: [0.15, 0.15, 0.7, 0.7], mode: "asis" },
  "ge/unm":  { crop: [0.2, 0.23, 0.6, 0.5], mode: "white" },
  "ge/fnua": { crop: [0, 0, 1, 0.82], mode: "white" },
  "ge/uo":   { crop: [0.2, 0.15, 0.6, 0.7], mode: "asis" },
  "gi/gsd":  { crop: [0, 0, 1, 0.8], mode: "white" },
  "gl/naleraq": { crop: [0, 0, 0.35, 1], mode: "white" },
  "gl/siumut": { crop: [0, 0, 1, 0.82], mode: "white" },
  "gl/dem":  { crop: [0, 0, 0.32, 1], mode: "white" },
  "gr/pasok": { crop: [0, 0, 1, 0.82], mode: "white" },
  "gr/na":   { crop: [0, 0, 0.2, 1], mode: "white" },
  "hr/dp":   { crop: [0, 0, 0.25, 1], mode: "white" },
  "hr/ids":  { crop: [0, 0, 0.3, 1], mode: "asis" },
  "hu/tisza": { crop: [0, 0, 0.42, 1], mode: "white" },
  "hu/mihazank": { crop: [0.15, 0, 0.75, 0.68], mode: "white" },
  "hu/jobbik": { crop: [0, 0, 0.32, 1], mode: "asis" },
  "hu/mmm":  { crop: [0, 0, 0.37, 1], mode: "white" },
  "hu/momentum": { crop: [0.25, 0, 0.5, 0.75], mode: "white" },
  "ie/ff":   { crop: [0.3, 0, 0.4, 0.6], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "ie/fg":   { crop: [0.3, 0, 0.4, 0.65], mode: "asis" },
  "ie/sf":   { crop: [0, 0, 0.24, 1], mode: "white" },
  "ie/lab":  { crop: [0.1, 0.22, 0.82, 0.6], mode: "whiteonly" },
  "ie/gp":   { crop: [0.15, 0, 0.75, 0.6], mode: "white" },
  "ie/pbp":  { crop: [0, 0, 0.3, 1], mode: "white" },
  "ie/aontu": { crop: [0, 0, 1, 0.65], mode: "white" },
  "is/c":    { crop: [0, 0, 0.27, 1], mode: "white" },
  "is/m":    { crop: [0.2, 0, 0.6, 0.78], mode: "white" },
  "is/v":    { crop: [0.2, 0, 0.6, 0.8], mode: "asis" },
  "kz/auyl": { crop: [0, 0, 0.36, 1], mode: "white" },
  "kz/akzhol": { crop: [0, 0, 0.42, 0.85], mode: "white" },
  "kz/nsdp": { crop: [0.12, 0.08, 0.76, 0.84], mode: "asis" },
  "li/fbp":  { crop: [0, 0, 1, 0.75], mode: "white" },
  "li/dpl":  { crop: [0, 0, 0.6, 0.62], mode: "white" },
  "lt/lsdp": { crop: [0, 0, 0.28, 1], mode: "white" },
  "lt/pn":   { crop: [0.08, 0, 0.84, 0.78], mode: "white" },
  "lt/dsvl": { crop: [0, 0, 1, 0.75], mode: "white" },
  "lt/lvzs": { crop: [0, 0, 1, 0.78], mode: "white" },
  "lt/ls":   { crop: [0, 0, 0.42, 1], mode: "asis" },
  "lt/lp":   { crop: [0, 0.1, 1, 0.9], mode: "white" },
  "lt/awpl": { crop: [0.18, 0.2, 0.55, 0.6], mode: "white" },
  "lu/piraten": { crop: [0.18, 0, 0.64, 0.6], mode: "white" },
  "lv/jv":   { crop: [0, 0, 1, 0.33], mode: "asis" },
  "lv/na":   { crop: [0, 0.07, 1, 0.75], mode: "white" },
  "lv/zzs":  { crop: [0, 0, 0.25, 1], mode: "asis" },
  "lv/as":   { crop: [0, 0, 0.32, 1], mode: "asis" },
  "lv/stab": { crop: [0, 0, 1, 0.55], mode: "white" },
  "lv/prog": { crop: [0, 0, 1, 1], mode: "box", pad: true, erase: [[0.25, 0.65, 0.75, 0.35]] },
  "mc/unm":  { crop: [0, 0, 0.25, 0.72], mode: "white" },
  "md/psrm": { crop: [0.12, 0, 0.76, 0.66], mode: "white" },
  "me/dcg":  { crop: [0, 0, 0.5, 0.6], mode: "white" },
  "me/bs":   { crop: [0, 0, 0.32, 1], mode: "white" },
  "mk/vmro": { crop: [0, 0, 0.16, 1], mode: "white" },
  "mt/pl":   { crop: [0, 0, 0.66, 0.42], mode: "white" },
  "mt/pn":   { crop: [0.05, 0.05, 0.9, 0.75], mode: "white" },
  "nl/pvdd": { crop: [0, 0, 0.38, 1], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "no/ap":   { crop: [0, 0, 0.13, 1], mode: "white" },
  "no/frp":  { crop: [0, 0, 0.19, 1], mode: "asis" },
  "no/h":    { crop: [0, 0, 0.45, 1], mode: "white" },
  "no/sp":   { crop: [0.32, 0, 0.5, 0.75], mode: "white" },
  "no/r":    { crop: [0.2, 0, 0.6, 0.65], mode: "white" },
  "no/v":    { crop: [0.15, 0, 0.7, 0.75], mode: "white" },
  "pl/ko":   { crop: [0, 0, 0.32, 1], mode: "white" },
  "pl/konf": { crop: [0, 0, 1, 0.82], mode: "asis" },
  "pl/kkp":  { crop: [0, 0, 0.22, 1], mode: "asis" },
  "pl/psl":  { crop: [0, 0, 0.33, 1], mode: "white" },
  "pl/pl2050": { crop: [0, 0, 0.22, 1], mode: "white" },
  "pl/uc":   { crop: [0, 0, 1, 0.78], mode: "white" },
  "pt/ps":   { crop: [0, 0, 0.53, 1], mode: "white" },
  "pt/chega": { crop: [0.05, 0.25, 0.92, 0.45], mode: "white" },
  "pt/psd":  { crop: [0, 0, 1, 0.88], mode: "asis", pad: true },
  "pt/il":   { crop: [0, 0, 0.1, 1], mode: "white" },
  "pt/pcp":  { crop: [0, 0, 0.27, 1], mode: "white" },
  "pt/pan":  { crop: [0, 0, 0.36, 0.82], mode: "asis" },
  "pt/adn":  { crop: [0, 0, 0.88, 0.8], mode: "asis" },
  "ro/psd":  { crop: [0.08, 0.08, 0.84, 0.84], mode: "whiteonly" },
  "ro/pnl":  { crop: [0.05, 0.05, 0.9, 0.9], mode: "white" },
  "ro/udmr": { crop: [0.05, 0.05, 0.9, 0.9], mode: "asis" },
  "ro/pot":  { crop: [0, 0, 1, 0.83], mode: "white" },
  "ro/pace": { crop: [0, 0.3, 1, 0.3], mode: "white" },
  "ro/psdu": { crop: [0, 0, 1, 0.84], mode: "white" },
  "ro/fd":   { crop: [0.3, 0, 0.4, 0.7], mode: "white" },
  "rs/sns":  { crop: [0, 0, 0.5, 1], mode: "asis" },
  "rs/sps":  { crop: [0, 0, 1, 0.84], mode: "white" },
  "rs/ssp":  { crop: [0, 0, 0.36, 1], mode: "white" },
  "rs/zlf":  { crop: [0, 0, 0.42, 1], mode: "asis" },
  "rs/nps":  { crop: [0, 0, 0.31, 1], mode: "asis" },
  "rs/dss":  { crop: [0, 0, 0.27, 1], mode: "asis" },
  "rs/ds":   { crop: [0.78, 0, 0.22, 1], mode: "asis" },
  "rs/srce": { crop: [0, 0, 0.37, 1], mode: "white" },
  "ru/er":   { crop: [0, 0, 1, 0.73], mode: "asis" },
  "ru/kprf": { crop: [0.2, 0.15, 0.6, 0.65], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "ru/sr":   { crop: [0, 0, 1, 0.66], mode: "white" },
  "se/afs":  { crop: [0, 0, 0.33, 1], mode: "asis" },
  "se/orebro": { crop: [0, 0.03, 1, 0.82], mode: "white" },
  "si/levica": { crop: [0, 0, 0.37, 1], mode: "white" },
  "si/vesna": { crop: [0, 0, 0.36, 1], mode: "white" },
  "si/demokrati": { crop: [0, 0.2, 0.2, 0.8], mode: "white", erase: [] },
  "si/pirati": { crop: [0, 0, 0.36, 1], mode: "asis" },
  "sk/sas":  { crop: [0.12, 0.25, 0.75, 0.38], mode: "asis" },
  "sk/republika": { crop: [0.08, 0.3, 0.84, 0.42], mode: "white" },
  "sk/demokrati": { crop: [0.2, 0, 0.6, 0.78], mode: "asis" },
  "sk/aliancia": { crop: [0, 0, 0.28, 1], mode: "asis" },
  "sm/pdcs": { crop: [0.2, 0.1, 0.6, 0.8], mode: "white" },
  "sm/psd":  { crop: [0.15, 0.15, 0.7, 0.55], mode: "asis" },
  "sm/ar":   { crop: [0.27, 0.15, 0.46, 0.55], mode: "white" },
  "sm/dml":  { crop: [0.25, 0.05, 0.5, 0.42], mode: "asis" },
  "tr/akp":  { crop: [0, 0, 1, 0.84], mode: "asis" },
  "tr/chp":  { crop: [0.12, 0.1, 0.8, 0.82], mode: "whiteonly" },
  "tr/dem":  { crop: [0.08, 0.03, 0.84, 0.66], mode: "asis" },
  "tr/iyi":  { crop: [0, 0, 0.55, 1], mode: "asis" },
  "tr/yrp":  { crop: [0.1, 0.03, 0.8, 0.75], mode: "whiteonly" },
  "tr/zafer": { crop: [0.1, 0, 0.8, 0.66], mode: "asis" },
  "tr/deva": { crop: [0, 0, 0.24, 1], mode: "white" },
  "tr/gelecek": { crop: [0, 0, 1, 0.76], mode: "white" },
  "tr/saadet": { crop: [0.15, 0.1, 0.75, 0.62], mode: "whiteonly" },
  "ua/bat":  { crop: [0, 0, 0.16, 1], mode: "white" },
  "ua/zm":   { crop: [0, 0, 1, 0.8], mode: "asis" },
  "ua/svoboda": { crop: [0.78, 0, 0.22, 1], mode: "asis" },
  "ua/rp":   { crop: [0, 0, 1, 0.78], mode: "white" },
  "ua/es":   { crop: [0, 0, 0.33, 1], mode: "knockout" },
  "xk/vv":   { crop: [0, 0.42, 1, 0.58], mode: "white" },
  "xk/aak":  { crop: [0.22, 0.15, 0.56, 0.7], mode: "white" },
  // other fixes
  "be/mr":   { mode: "whiteonly" },
  "be/pvda": { crop: [0.12, 0.1, 0.78, 0.66], mode: "whiteonly" },
  "be/trump": { crop: [0.25, 0.1, 0.55, 0.75], mode: "white" },
  "be/vb":   { mode: "asis" },
  "cz/top09": { mode: "asis" },
  "cz/spd":  { mode: "knockout", protect: [[0.4, 0, 0.6, 0.5]] },
  "cz/stan": { mode: "box" },
  "dk/i":    { crop: [0.35, 0, 0.295, 1], mode: "white", pad: true },
  "es/salf": { mode: "original", pad: true },
  "fr/lfi":  { crop: [0, 0, 0.24, 1], mode: "white" },
  "fr/rn":   { crop: [0, 0, 0.285, 0.92], mode: "knockout" },
  "fr/ps":   { crop: [0, 0, 0.3, 1], mode: "asis", pad: true },
  "it/fi":   { mode: "whiteonly" },
  "it/ev":   { mode: "asis", pad: true },
  "it/si":   { crop: [0.2, 0.08, 0.6, 0.55], mode: "whiteonly" },
  "hu/dk":   { mode: "asis" },
  "lt/tslkd": { noDominant: true },
  "nl/pro":  { crop: [0.3, 0.1, 0.42, 0.48], mode: "original" },
  "nl/fvd":  { crop: [0, 0, 0.34, 1], mode: "box", pad: true },
  "lv/prog": { crop: [0, 0.03, 1, 0.64], mode: "whiteonly" },
  "gb/your": { mode: "asis" },
  "ro/pnl":  { crop: [0, 0, 1, 1], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "gb/lab":  { crop: [0, 0, 0.17, 1], mode: "invert" },
  "gb/wlab": { mapFrom: "gb/lab", crop: [0, 0, 0.17, 1], mode: "invert" },
  "ad/psda": { crop: [0.53, 0, 0.47, 1], mode: "whiteonly" },
  "mt/pl":   { crop: [0, 0, 0.62, 0.38], mode: "white" },
  "sm/pdcs": { crop: [0.18, 0.1, 0.64, 0.82], mode: "white" },
  "ch/gps":  { crop: [0, 0, 1, 0.44], mode: "white" },
  "dk/æ":    { crop: [0.69, 0, 0.16, 0.47], mode: "white", pad: true },
  "dk/i":    { crop: [0.36, 0, 0.27, 1], mode: "white", pad: true, erase: [[0.93, 0, 0.07, 1]] },
  "dk/m":    { crop: [0, 0, 0.16, 1], mode: "box" },
  "lu/fokus": { mode: "whiteonly" },
  "at/mfg":  { mode: "white" },
  "sm/ar":   { crop: [0.27, 0.15, 0.46, 0.55], mode: "white" },
  "es/do":   { crop: [0.27, 0.36, 0.46, 0.28], mode: "white" },
  "gl/siumut": { crop: [0, 0, 1, 0.82], mode: "white", noDominant: true },
  "gi/gsd":  { crop: [0.25, 0, 0.75, 0.8], mode: "white" },
  "gb/dup":  { crop: [0, 0, 0.42, 0.62], mode: "white" },
  "gb/wld":  { crop: [0.58, 0.2, 0.33, 0.5], mode: "white" },
  "ie/gp":   { crop: [0.15, 0, 0.75, 0.62], mode: "white" },
  "ie/i4c":  { mode: "white", minContrast: 5 },
  "ie/lab":  { crop: [0.12, 0.22, 0.82, 0.6], mode: "whiteonly", pad: true },
  "be/tfa":  { crop: [0, 0, 1, 0.66] },
  "be/csp":  { crop: [0, 0, 1, 0.72], mode: "white" },
  "be/pff":  { crop: [0, 0, 1, 0.78] },
  "nl/opnl": { crop: [0, 0, 0.36, 1], mode: "asis" }
});Object.assign(window.LOGO_TWEAKS, {
  "no/h":    { crop: [0, 0, 0.45, 1], mode: "asis" },
  "no/r":    { crop: [0.2, 0, 0.6, 0.62], mode: "white", pad: true },
  "no/ap":   { crop: [0, 0, 0.12, 1], mode: "white", pad: true },
  "is/v":    { crop: [0.2, 0, 0.6, 0.8], mode: "asis", pad: true },
  "ax/m":    { crop: [0, 0, 0.17, 1], mode: "asis" },
  "ax/c":    { crop: [0.77, 0, 0.23, 0.55], mode: "white" },
  "ax/ob":   { mode: "white" },
  "fo/e":    { mode: "asis" },
  "hu/tisza": { crop: [0, 0, 0.42, 1], mode: "asis" },
  "hu/jobbik": { crop: [0, 0, 0.32, 1], mode: "white" },
  "hu/mihazank": { crop: [0.15, 0, 0.75, 0.68], mode: "white", erase: [[0, 0.88, 1, 0.12]] },
  "cz/ano":  { crop: [0, 0, 0.65, 0.73], mode: "white", pad: true },
  "cz/spd":  { mode: "asis" },
  "sk/slovensko": { crop: [0.07, 0.05, 0.86, 0.9], mode: "whiteonly" },
  "sk/republika": { crop: [0.12, 0.38, 0.76, 0.3], mode: "white" },
  "sk/demokrati": { crop: [0.2, 0, 0.6, 0.78], mode: "asis", pad: true },
  "si/demokrati": { crop: [0, 0.1, 0.24, 0.9], mode: "white" },
  "si/resnica": { crop: [0, 0, 1, 0.45] },
  "hr/dp":   { crop: [0, 0, 0.25, 1], mode: "asis" },
  "pl/lewica": { mode: "whiteonly" },
  "pl/konf": { crop: [0, 0, 1, 0.78], mode: "asis" }
});Object.assign(window.LOGO_TWEAKS, {
  "lt/ls":   { crop: [0, 0, 0.42, 1], mode: "white" },
  "cy/dpn":  { crop: [0.1, 0, 0.8, 0.85], mode: "white" },
  "cy/diko": { crop: [0.18, 0.28, 0.64, 0.42], mode: "white" },
  "lv/as":   { crop: [0, 0, 0.33, 1], mode: "asis", pad: true },
  "gr/syriza": { crop: [0, 0, 1, 0.82], mode: "white" },
  "cy/dd":   { crop: [0, 0, 0.21, 1], mode: "white" },
  "lv/jv":   { crop: [0, 0, 1, 0.3], mode: "white" },
  "lv/zzs":  { crop: [0, 0, 0.25, 1], mode: "asis", pad: true },
  "cy/alma": { crop: [0, 0, 1, 0.75], mode: "white" },
  "ee/ekre": { crop: [0.22, 0.2, 0.56, 0.6], mode: "white" },
  "lt/awpl": { crop: [0.2, 0.25, 0.5, 0.5], mode: "white" },
  "gr/paron": { crop: [0.05, 0, 0.9, 0.57], mode: "white" },
  "bg/gerb": { mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "bg/bsp":  { crop: [0, 0, 1, 0.75], mode: "box" },
  "bg/velichie": { crop: [0.15, 0.05, 0.7, 0.8], mode: "white", pad: true },
  "ba/nip":  { crop: [0, 0, 0.28, 1], mode: "white" },
  "ba/sda":  { crop: [0, 0, 0.27, 1], mode: "white", pad: true },
  "ba/df":   { crop: [0, 0.18, 1, 0.82], mode: "asis", pad: true },
  "me/dnp":  { crop: [0, 0.2, 1, 0.55], mode: "box", pad: true },
  "ro/pnl":  { mode: "asis", pad: true },
  "ro/pace": { crop: [0, 0.3, 1, 0.24], mode: "white" },
  "ro/fd":   { crop: [0.3, 0, 0.4, 0.62], mode: "white", pad: true },
  "rs/sns":  { crop: [0, 0, 0.5, 1], mode: "asis", pad: true },
  "rs/zlf":  { crop: [0, 0, 0.42, 1], mode: "asis", pad: true },
  "rs/ds":   { crop: [0.78, 0, 0.22, 1], mode: "whiteonly" },
  "me/nsd":  { mode: "white" },
  "me/dcg":  { crop: [0, 0, 0.5, 0.58], mode: "white", pad: true },
  "bg/pp":   { crop: [0, 0, 0.21, 1], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "xk/aak":  { crop: [0.22, 0.15, 0.56, 0.7], mode: "asis" },
  "xk/vv":   { crop: [0, 0.4, 1, 0.6], mode: "whiteonly" },
  "ua/zm":   { crop: [0, 0, 1, 0.8], mode: "white" },
  "ua/svoboda": { crop: [0.8, 0, 0.2, 1], mode: "asis", pad: true },
  "ua/es":   { crop: [0, 0, 0.33, 1], mode: "asis", pad: true },
  "by/rptc": { crop: [0.27, 0.24, 0.46, 0.42], mode: "asis", pad: true },
  "ru/kprf": { crop: [0.22, 0.17, 0.56, 0.6], mode: "white", pad: true },
  "ru/sr":   { crop: [0, 0, 1, 0.66], mode: "asis", pad: true },
  "ru/ldpr": { mode: "asis" },
  "tr/zafer": { crop: [0.1, 0, 0.8, 0.66], mode: "white" },
  "ge/unm":  { crop: [0.22, 0.25, 0.56, 0.45], mode: "white", pad: true },
  "al/pl":   { crop: [0.12, 0.15, 0.78, 0.35], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "am/bha":  { crop: [0, 0, 1, 0.62], mode: "asis", pad: true },
  "am/strong": { crop: [0, 0, 0.58, 0.4], mode: "asis", pad: true },
  "am/arf":  { crop: [0.18, 0.08, 0.62, 0.8], mode: "asis" },
  "az/arf":  { mapFrom: "am/arf", crop: [0.18, 0.08, 0.62, 0.8], mode: "asis" },
  "ge/fnua": { crop: [0, 0, 1, 0.84], mode: "white" },
  "az/um":   { crop: [0, 0, 0.53, 1], mode: "asis" },
  "kz/akzhol": { crop: [0, 0, 0.45, 1], mode: "white" },
  "kz/adilet": { mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "lu/fokus": { crop: [0.08, 0.6, 0.84, 0.25], mode: "whiteonly" },
  "cz/ano":   { crop: [0, 0, 0.66, 0.78], mode: "white", pad: true },
  "sk/republika": { crop: [0.07, 0.25, 0.86, 0.5], mode: "white", noDominant: true, erase: [[0, 0, 1, 0.08]] },
  "si/demokrati": { crop: [0, 0.25, 0.12, 0.75], mode: "white", pad: true },
  "mt/pl":    { crop: [0, 0, 0.6, 0.42], mode: "white", pad: true },
  "no/r":     { crop: [0.2, 0, 0.8, 0.6], mode: "white", pad: true },
  "ch/gps":   { crop: [0.05, 0, 0.9, 0.42], mode: "white", pad: true },
  "ba/df":    { crop: [0.05, 0.2, 0.9, 0.78], mode: "asis", pad: true },
  "me/dnp":   { crop: [0, 0.22, 1, 0.5], mode: "whiteonly" }
});Object.assign(window.LOGO_TWEAKS, {
  "cz/ano":   { crop: [0, 0, 1, 0.78], fill: [[0.66, 0.1, 0.3, 0.75, "#261060"]], mode: "white", pad: true },
  "mt/pl":    { crop: [0, 0, 0.84, 0.36], mode: "white", pad: true },
  "si/demokrati": { erase: [[0.1, 0, 0.66, 1]], mode: "white", pad: true },
  "me/dnp":   { erase: [[0, 0, 0.22, 0.28]], mode: "knockout", pad: true }
});Object.assign(window.LOGO_TWEAKS, {
  "me/dnp":   { erase: [[0, 0, 0.22, 0.28]], mode: "asis" },
  "si/demokrati": { crop: [0.76, 0, 0.24, 1], mode: "white", pad: true }   // the symbol (the D is too far from it to keep both legible)
});
// ---- Review notes, round 4 ----
Object.assign(window.LOGO_TWEAKS, {
  "gl/ia":    { crop: [0.18, 0.08, 0.66, 0.84], mode: "whiteonly" },
  "is/v":     { crop: [0.2, 0, 0.6, 0.8], mode: "white", pad: true },
  "ie/lab":   { crop: [0.03, 0.22, 0.94, 0.6], mode: "whiteonly", pad: true },
  "ie/ii":    { mode: "white" },
  "ie/pbp":   { crop: [0, 0, 0.37, 1], mode: "white" },
  "gb/pbp":   { crop: [0, 0, 0.37, 1], mode: "white" },
  "ie/aontu": { crop: [0.75, 0, 0.25, 0.78], mode: "white" },
  "gb/dup":   { crop: [0, 0, 0.45, 0.43], mode: "white", pad: true },
  "gb/uup":   { crop: [0, 0.1, 0.45, 0.82], mode: "asis" },
  "gb/tuv":   { protect: [[0, 0.15, 0.4, 0.33]], mode: "knockout" },
  "gb/plaid": { crop: [0, 0, 0.2, 1], mode: "asis", pad: true },
  "gb/green": { crop: [0, 0, 0.25, 1], mode: "white", pad: true },
  "gb/wpb":   { crop: [0, 0, 0.2, 1], mode: "asis", pad: true },
  "pt/psd":   { crop: [0, 0, 0.31, 0.95], mode: "asis", pad: true },
  "pt/chega": { crop: [0.03, 0.1, 0.94, 0.75], mode: "white" },
  "pt/ps":    { crop: [0.1, 0.15, 0.33, 0.7], mode: "white" },
  "pt/il":    { crop: [0, 0, 0.11, 1], mode: "knockout", pad: true },
  "pt/pcp":   { crop: [0, 0, 0.24, 1], mode: "white" },
  "pt/cds":   { crop: [0.03, 0.04, 0.94, 0.73], mode: "white", erase: [[0, 0, 0.04, 1], [0.96, 0, 0.04, 1]] },
  "pt/adn":   { crop: [0.03, 0.05, 0.66, 0.68], mode: "asis" },
  "gi/gsd":   { crop: [0, 0, 0.26, 0.78], mode: "asis" },
  "es/do":    { crop: [0.18, 0.28, 0.64, 0.42], mode: "asis" },
  "es/pnv":   { crop: [0, 0, 0.6, 0.62], mode: "asis", pad: true },
  "es/cup":   { mode: "box" },
  "fr/rn":    { crop: [0, 0, 0.285, 1], mode: "knockout", pad: true },
  "fr/lfi":   { crop: [0, 0, 0.28, 1], mode: "white", pad: true },
  "fr/hor":   { crop: [0, 0, 0.53, 1], pad: true },
  "fr/rec":   { crop: [0, 0, 1, 0.82] },
  "lu/dp":    { crop: [0, 0, 0.72, 0.61], pad: true, ink: "#000000" },
  "lu/piraten": { crop: [0.18, 0, 0.64, 0.66], mode: "white", pad: true },
  "it/pd":    { crop: [0, 0.07, 1, 0.63] },
  "it/fi":    { mode: "whiteonly", erase: [[0, 0, 0.03, 1], [0.97, 0, 0.03, 1]] },
  "ch/svp":   { crop: [0, 0, 1, 0.88], erase: [[0.55, 0, 0.45, 0.3]] },
  "ch/fdp":   { crop: [0, 0, 1, 0.38] },
  "ch/gps":   { crop: [0, 0, 0.8, 0.58], mode: "white", pad: true },
  "de/bsw":   { keepDark: true },
  "de/fdp":   { mode: "asis" },
  "dk/v":     { crop: [0, 0, 0.22, 1], mode: "white", pad: true },
  "dk/i":     { crop: [0.32, 0, 0.33, 1], mode: "white", pad: true, erase: [[0.93, 0, 0.07, 1]] },
  "dk/æ":     { crop: [0.68, 0, 0.17, 0.48], mode: "original", pad: true },
  "no/sp":    { crop: [0.3, 0, 0.62, 0.74], mode: "white", pad: true },
  "no/r":     { crop: [0.2, 0, 0.8, 0.68], mode: "white", pad: true },
  "no/mdg":   { mode: "whiteonly" },
  "se/sd":    { crop: [0, 0, 0.47, 1], mode: "asis", pad: true },
  "se/orebro": { crop: [0, 0, 1, 0.85], mode: "white", pad: true },
  "ee/ekre":  { crop: [0.26, 0.23, 0.48, 0.54], mode: "white" },
  "lv/jv":    { crop: [0, 0, 1, 0.3], mode: "asis" },
  "lv/na":    { crop: [0, 0.07, 1, 0.75], mode: "white", scale: 1.4 },
  "lv/as":    { crop: [0, 0, 0.3, 1], mode: "asis", pad: true },
  "lt/awpl":  { crop: [0.1, 0.1, 0.8, 0.8], mode: "white", pad: true },
  "si/resnica": { crop: [0, 0, 1, 0.56] },
  "si/demokrati": { crop: [0.73, 0, 0.27, 1], mode: "white", pad: true },
  "hu/mihazank": { crop: [0.15, 0, 0.75, 0.78], mode: "white", pad: true },
  "hu/mkkp":  { mode: "white" },
  "cz/pirati": { crop: [0, 0, 0.3, 1], mode: "white", pad: true },
  "sk/sas":   { crop: [0.1, 0.2, 0.8, 0.5], mode: "asis", pad: true },
  "sk/demokrati": { crop: [0.16, 0, 0.7, 0.78], mode: "asis", pad: true },
  "pl/uc":    { crop: [0, 0, 1, 0.86], mode: "white", pad: true },
  "by/kpb":   { mode: "asis" },
  "by/rptc":  { mode: "asis" },
  "ua/bat":   { crop: [0, 0, 0.19, 1], mode: "white", pad: true },
  "ua/zm":    { crop: [0, 0, 1, 0.8], mode: "asis" },
  "ro/pace":  { crop: [0, 0.27, 1, 0.38], mode: "white", pad: true },
  "ro/psdu":  { crop: [0, 0, 1, 0.93], mode: "white", pad: true },
  "ba/sda":   { mode: "knockout", pad: true },
  "ba/nip":   { crop: [0, 0, 0.32, 1], mode: "white", pad: true },
  "ba/df":    { crop: [0.05, 0.2, 0.9, 0.78], mode: "white", pad: true },
  "rs/sns":   { crop: [0, 0, 0.56, 1], mode: "asis", pad: true },
  "rs/zlf":   { crop: [0, 0, 0.42, 1], mode: "white", pad: true },
  "rs/kp":    { mode: "asis" },
  "rs/srce":  { crop: [0, 0, 0.41, 1], mode: "white", pad: true },
  "me/pes":   { mode: "asis" },
  "me/dnp":   { erase: [[0, 0, 0.22, 0.28]], mode: "white" },
  "me/dcg":   { crop: [0, 0, 0.5, 0.68], mode: "white", pad: true },
  "me/bs":    { crop: [0, 0, 0.3, 1], mode: "white", pad: true },
  "al/pl":    { mode: "knockout" },
  "mk/levica": { crop: [0, 0, 0.42, 1], mode: "white", pad: true },
  "bg/pp":    { crop: [0, 0, 0.21, 1], mode: "asis" },
  "bg/db":    { crop: [0, 0, 0.22, 1], mode: "white" },
  "bg/vaz":   { crop: [0.08, 0, 0.78, 0.9], mode: "white", pad: true },
  "bg/bsp":   { crop: [0, 0, 1, 0.75], mode: "white" },
  "bg/itn":   { mode: "knockout", noDominant: true },
  "bg/mech":  { mode: "asis" },
  "bg/velichie": { crop: [0.15, 0, 0.7, 0.9], mode: "white", pad: true },
  "tr/dem":   { crop: [0.08, 0.03, 0.84, 0.66], mode: "white" },
  "cy/diko":  { mode: "asis" },
  "cy/dd":    { crop: [0, 0, 0.24, 1], mode: "white", pad: true },
  "cy/greens": { crop: [0, 0, 0.21, 1], mode: "asis", pad: true },
  "cy/tdp":   { mode: "asis" },
  "am/arf":   { crop: [0.1, 0.02, 0.8, 0.96], mode: "asis", pad: true },
  "az/arf":   { mapFrom: "am/arf", crop: [0.1, 0.02, 0.8, 0.96], mode: "asis", pad: true },
  "am/bha":   { crop: [0, 0, 1, 0.72], mode: "asis", pad: true },
  "az/fm":    { mode: "asis" },
  "az/um":    { crop: [0, 0, 0.57, 1], mode: "asis", pad: true },
  "az/just":  { mode: "asis" },
  "ge/sg":    { mode: "knockout" },
  "ge/gfg":   { mode: "asis" },
  "ge/nykhas": { mode: "asis" },
  "kz/akzhol": { crop: [0, 0, 0.5, 1], mode: "white", pad: true },
  "kz/nsdp":  { mode: "asis" }
});Object.assign(window.LOGO_TWEAKS, { "mt/adpd": { logoFile: "AD+PD logo.svg", mode: "original" } });

// ---- Review notes, round 4 (fix-ups after review) ----
Object.assign(window.LOGO_TWEAKS, {
  "it/pd":    { crop: [0, 0.07, 1, 0.63], mode: "knockout" },
  "dk/v":     { crop: [0, 0, 0.205, 1], mode: "white", pad: true },
  "no/mdg":   { mode: "box" },
  "no/r":     { crop: [0.2, 0, 0.8, 0.6], mode: "white", pad: true },
  "no/sp":    { crop: [0.27, 0, 0.66, 0.74], mode: "white", pad: true },
  "ch/svp":   { crop: [0, 0, 1, 0.88], erase: [[0.5, 0, 0.5, 0.42]] },
  "pl/uc":    { crop: [0, 0, 1, 0.8], mode: "white", pad: true },
  "sk/sas":   { crop: [0.1, 0.2, 0.8, 0.42], mode: "asis", pad: true },
  "hu/mihazank": { crop: [0.15, 0, 0.75, 0.7], mode: "white", pad: true },
  "hr/drito": { mode: "white", ink: "#1A1A1A" },
  "hr/nps":   { mode: "knockout" },
  "cy/greens": { crop: [0, 0, 0.19, 1], mode: "asis", pad: true },
  "bg/vaz":   { crop: [0.08, 0, 0.78, 0.8], mode: "white", pad: true },
  "bg/velichie": { crop: [0.15, 0.08, 0.7, 0.82], mode: "white", pad: true },
  "ro/pace":  { crop: [0, 0.27, 1, 0.45], mode: "white", pad: true },
  "ro/psdu":  { mode: "white", pad: true },
  "md/psde":  { mode: "knockout" },
  "rs/sns":   { crop: [0, 0, 0.58, 1], mode: "asis", pad: true },
  "me/dcg":   { crop: [0, 0, 0.5, 0.62], mode: "white", pad: true },
  "mk/spm":   { mode: "white", ink: "#B5121B" },
  "mk/levica": { crop: [0, 0, 0.4, 1], mode: "white", pad: true },
  "az/um":    { crop: [0, 0, 0.5, 1], mode: "asis", pad: true },
  "az/just":  { mode: "knockout" },
  "kz/akzhol": { crop: [0, 0, 0.4, 1], mode: "white", pad: true }
});Object.assign(window.LOGO_TWEAKS, {
  "it/pd":    { crop: [0, 0.07, 1, 0.63] },
  "hr/drito": { mode: "auto" }
});Object.assign(window.LOGO_TWEAKS, {
  "it/pd":    { crop: [0, 0, 1, 0.7] },
  "pt/psd":   { crop: [0, 0, 0.31, 1], mode: "asis", pad: true },
  "pt/adn":   { crop: [0.03, 0.05, 0.66, 0.68], mode: "white" },
  "gb/wpb":   { crop: [0, 0, 0.19, 1], mode: "asis", pad: true },
  "dk/v":     { crop: [0, 0, 0.185, 1], mode: "white", pad: true },
  "dk/i":     { crop: [0.32, 0, 0.33, 1], mode: "white", pad: true, erase: [[0.9, 0, 0.1, 1]] },
  "no/sp":    { crop: [0.22, 0, 0.7, 0.74], mode: "white", pad: true },
  "hr/drito": { mode: "white" },
  "hu/mihazank": { crop: [0.15, 0, 0.75, 0.78], mode: "white", pad: true, erase: [[0, 0.88, 1, 0.12]] },
  "me/dcg":   { crop: [0, 0, 0.5, 0.6], mode: "white", pad: true },
  "kz/akzhol": { crop: [0, 0, 0.42, 1], mode: "white", pad: true },
  "ro/psdu":  { mode: "white", pad: true },
  "az/um":    { crop: [0, 0, 0.6, 1], mode: "asis", pad: true, erase: [[0.95, 0.3, 0.05, 0.7]] }
});Object.assign(window.LOGO_TWEAKS, { "hr/drito": { mode: "asis" }, "it/pd": { crop: [0, 0, 1, 0.7], mode: "asis" } });

// ---- Your logo files (old crops removed). Tiles are shown as you made them. ----
Object.assign(window.LOGO_TWEAKS, {
 "gb/your": {},
 "gb/ia": {
  "mode": "asis"
 },
 "gb/dup": {},
 "pt/chega": {},
 "pt/ps": {
  "mode": "asis"
 },
 "pt/adn": {
  "mode": "asis"
 },
 "pt/psd": {
  "mode": "asis"
 },
 "es/do": {
  "mode": "asis"
 },
 "fr/rn": {
  "mode": "asis"
 },
 "fr/hor": {
  "mode": "asis"
 },
 "fr/udi": {},
 "be/trump": {},
 "it/m5s": {},
 "it/lega": {},
 "it/scn": {},
 "it/fi": {},
 "it/iv": {},
 "it/nm": {},
 "sm/psd": {},
 "sm/ar": {},
 "sm/dml": {},
 "ch/svp": {
  "mode": "asis"
 },
 "ch/gps": {},
 "lu/dp": {
  "mode": "asis"
 },
 "lv/jv": {},
 "lt/awpl": {
  "mode": "asis"
 },
 "si/demokrati": {},
 "sk/republika": {},
 "ro/pnl": {},
 "ro/udmr": {
  "mode": "asis"
 },
 "ro/pace": {
  "mode": "asis"
 },
 "ba/sda": {},
 "ba/df": {
  "mode": "asis"
 },
 "rs/sns": {},
 "rs/kp": {},
 "rs/ds": {},
 "me/pes": {},
 "me/dnp": {},
 "me/dcg": {},
 "me/snp": {},
 "al/pl": {
  "mode": "asis"
 },
 "bg/pp": {
  "mode": "asis"
 },
 "bg/vaz": {},
 "bg/itn": {
  "mode": "asis"
 },
 "tr/dem": {
  "mode": "asis"
 },
 "am/arf": {},
 "am/bha": {},
 "am/strong": {},
 "az/um": {},
 "ge/unm": {},
 "ru/kprf": {},
 "kz/akzhol": {},
 "kz/nsdp": {},
 "pl/onrp": {},
 "pl/wid": {},
 "hr/domino": {},
 "ee/koos": {},
 "lv/mmn": {
  "mode": "asis"
 },
 "lt/plt": {
  "mode": "asis"
 },
 "gr/oakke": {},
 "cy/kekk": {
  "mode": "asis"
 },
 "bg/pb": {},
 "bg/sds": {},
 "bg/siyanie": {},
 "md/pacc": {},
 "md/pvm": {},
 "md/pcp": {
  "mode": "asis"
 },
 "rs/rp": {},
 "rs/rsr": {},
 "rs/studlist": {},
 "rs/nls": {},
 "rs/pdd": {},
 "rs/eu": {},
 "ba/gs": {},
 "ba/pda": {},
 "ba/bhz": {},
 "me/ash": {},
 "mk/tdp": {},
 "ua/dovira": {},
 "ua/uoh": {},
 "ua/nk": {},
 "ru/frl": {},
 "ge/unityso": {},
 "am/ctl": {},
 "am/republic": {},
 "am/newpower": {},
 "az/ralt": {
  "mode": "asis"
 },
 "az/dmp": {},
 "az/nr": {
  "mode": "asis"
 }
});
Object.assign(window.LOGO_TWEAKS, {
  "be/trump": { mode: "whitecontent" },
  "it/fi": { mode: "asis" }, "it/lega": { mode: "asis" }, "it/iv": { mode: "asis" },
  "it/scn": { mode: "asis" }, "it/m5s": { mode: "asis" },
  "gb/dup": { mode: "asis" }, "lv/jv": { mode: "asis" },
  "rs/ds": { mode: "asis" }, "rs/rsr": { mode: "asis" },
  "me/dnp": { mode: "asis" }, "me/pes": { mode: "asis" },
  "ru/frl": { mode: "asis" }, "ba/pda": { mode: "asis" },
  "tr/dem": { mode: "whiteonly" }, "am/republic": { mode: "whiteonly" }
});Object.assign(window.LOGO_TWEAKS, { "tr/dem": { mode: "raw" }, "me/dnp": { mode: "raw" }, "be/trump": { mode: "raw" }, "ge/unityso": { mode: "raw" }, "am/republic": { mode: "whiteonly", ink: "#FFFFFF" } });
Object.assign(window.LOGO_TWEAKS, { "tr/dem": { mode: "box" }, "me/dnp": { mode: "box", pad: true } });
Object.assign(window.LOGO_TWEAKS, {
  "nl/pro": { logoFile: "Progressief Nederland Logo Staand.svg", crop: [0.3, 0.1, 0.42, 0.48], mode: "original" },
  "xk/vv":  { crop: [0, 0.45, 1, 0.55], mode: "white" }
});Object.assign(window.LOGO_TWEAKS, {
  "nl/pro": { logoFile: "Progressief Nederland Logo Staand.svg", crop: [0.33, 0.04, 0.36, 0.52], mode: "original" },
  "ge/aruaa": { crop: [0, 0, 1, 0.75], mode: "white" },
  "lt/lrp": { mode: "asis" },
  "lt/lzp": { mode: "box" }
});Object.assign(window.LOGO_TWEAKS, { "lt/lzp": { mode: "whiteonly", pad: true } });
Object.assign(window.LOGO_TWEAKS, { "cy/ykp": { mode: "raw" }, "cz/socdem": { crop: [0, 0, 1, 0.53], mode: "whiteonly" }, "md/pevm": { mode: "asis" }, "it/piueuropa": { mode: "asis" } });
Object.assign(window.LOGO_TWEAKS, { "mc/primo": { mode: "white" }, "mc/horizon": { mode: "white" }, "mc/um": { mode: "white" }, "mc/nim": { mode: "asis" }, "sm/ps": { crop: [0, 0.15, 0.62, 0.85], mode: "asis" }, "al/psd": { mode: "asis" }, "mt/imperium": { mode: "asis" } });
Object.assign(window.LOGO_TWEAKS, { "sm/ps": { mode: "asis" }, "al/psd": { mode: "white" } });
Object.assign(window.LOGO_TWEAKS, { "pl/rplus": { mode: "asis" }, "ua/plp": { mode: "asis" }, "ee/vasakliit": { mode: "box" }, "ro/pmp": { mode: "asis" }, "ro/ema": { mode: "asis" }, "ro/pncr": { mode: "asis" }, "ro/proro": { mode: "asis" } });
Object.assign(window.LOGO_TWEAKS, { "ro/pmp": { mode: "white" }, "ro/pncr": { mode: "white" }, "ro/proro": { mode: "white" } });

// ---- 16 Oct: your logo files, shown as you made them (no recolouring) ----
Object.assign(window.LOGO_TWEAKS, {
 "sm/psd": {
  "mode": "asis"
 },
 "sm/dml": {
  "mode": "asis"
 },
 "tr/emep": {
  "mode": "asis"
 },
 "je/pf": {
  "mode": "asis"
 },
 "je/vj": {
  "mode": "asis"
 },
 "es/fa": {
  "mode": "asis"
 },
 "pt/psd": {
  "mode": "asis"
 },
 "pt/ps": {
  "mode": "asis"
 },
 "pt/adn": {
  "mode": "asis"
 },
 "ad/sdp": {
  "mode": "asis"
 },
 "ad/cc": {
  "mode": "asis"
 },
 "ad/acc": {
  "mode": "asis"
 },
 "it/svp": {
  "mode": "asis"
 },
 "ch/svp": {
  "mode": "asis"
 },
 "de/bsw": {
  "mode": "asis"
 },
 "de/tierschutz": {
  "mode": "asis"
 },
 "de/bd": {
  "mode": "asis"
 },
 "lu/piraten": {
  "mode": "asis"
 },
 "lu/kpl": {
  "mode": "asis"
 },
 "be/vooru": {
  "mode": "asis"
 },
 "be/collcit": {
  "mode": "asis"
 },
 "be/bub": {
  "mode": "asis"
 },
 "be/uf": {
  "mode": "asis"
 },
 "be/vivapal": {
  "mode": "asis"
 },
 "nl/bvnl": {
  "mode": "asis"
 },
 "lu/dp": {
  "mode": "asis"
 },
 "be/tfa": {
  "mode": "asis"
 },
 "dk/v": {
  "mode": "asis"
 },
 "no/sp": {
  "mode": "asis"
 },
 "no/r": {
  "mode": "asis"
 },
 "no/mdg": {
  "mode": "asis"
 },
 "no/pp": {
  "mode": "asis"
 },
 "no/nd": {
  "mode": "asis"
 },
 "no/gp": {
  "mode": "asis"
 },
 "se/kd": {
  "mode": "asis"
 },
 "se/orebro": {
  "mode": "asis"
 },
 "fi/vas": {
  "mode": "asis"
 },
 "fi/vl": {
  "mode": "asis"
 },
 "lv/jv": {
  "mode": "asis"
 },
 "lv/as": {
  "mode": "asis"
 },
 "lv/prog": {
  "mode": "asis"
 },
 "lv/suv": {
  "mode": "asis"
 },
 "lv/mmn": {
  "mode": "asis"
 },
 "lv/saskana": {
  "mode": "asis"
 },
 "lv/ajl": {
  "mode": "asis"
 },
 "lv/ulsl": {
  "mode": "asis"
 },
 "lt/lp": {
  "mode": "asis"
 },
 "lt/awpl": {
  "mode": "asis"
 },
 "lt/nacs": {
  "mode": "asis"
 },
 "lt/tts": {
  "mode": "asis"
 },
 "lt/llp": {
  "mode": "asis"
 },
 "sk/sas": {
  "mode": "asis"
 },
 "hu/mihazank": {
  "mode": "asis"
 },
 "md/pcp": {
  "mode": "asis"
 },
 "md/psde": {
  "mode": "asis"
 },
 "ro/psd": {
  "mode": "asis"
 },
 "ro/pnl": {
  "mode": "asis"
 },
 "sm/pdcs": {
  "mode": "asis"
 },
 "hr/dp": {
  "mode": "asis"
 },
 "ba/sda": {
  "mode": "asis"
 },
 "rs/sdas": {
  "mode": "asis"
 },
 "ba/df": {
  "mode": "asis"
 },
 "rs/kp": {
  "mode": "asis"
 },
 "rs/pups": {
  "mode": "asis"
 },
 "me/ucg": {
  "mode": "asis"
 },
 "me/civis": {
  "mode": "asis"
 },
 "me/forca": {
  "mode": "asis"
 },
 "me/sd": {
  "mode": "asis"
 },
 "me/hgi": {
  "mode": "asis"
 },
 "al/pdiu": {
  "mode": "asis"
 },
 "al/bashke": {
  "mode": "asis"
 },
 "al/pl": {
  "mode": "asis"
 },
 "mk/levica": {
  "mode": "asis"
 },
 "mk/znam": {
  "mode": "asis"
 },
 "mk/spm": {
  "mode": "asis"
 },
 "bg/db": {
  "mode": "asis"
 },
 "bg/aps": {
  "mode": "asis"
 },
 "bg/itn": {
  "mode": "asis"
 },
 "bg/velichie": {
  "mode": "asis"
 },
 "bg/pb": {
  "mode": "asis"
 },
 "cy/greens": {
  "mode": "asis"
 },
 "cy/ykp": {
  "mode": "asis"
 },
 "am/republic": {
  "mode": "asis"
 },
 "am/rpa": {
  "mode": "asis"
 },
 "am/wings": {
  "mode": "asis"
 },
 "am/merit": {
  "mode": "asis"
 },
 "am/epa": {
  "mode": "asis"
 },
 "am/bright": {
  "mode": "asis"
 },
 "am/ndp": {
  "mode": "asis"
 },
 "am/sasna": {
  "mode": "asis"
 },
 "az/nr": {
  "mode": "asis"
 },
 "az/uap": {
  "mode": "asis"
 },
 "az/vatan": {
  "mode": "asis"
 },
 "ru/kprf": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "be/collcit": { mode: "raw" }, "mk/levica": { mode: "raw" } });

Object.assign(window.LOGO_TWEAKS, { "no/sp": { mode: "asis" }, "tr/yeni": { mode: "asis" }, "am/anc": { mode: "asis" } });

// ---- 16 Oct (2): your logo files, shown as you made them ----
Object.assign(window.LOGO_TWEAKS, {
 "be/trump": {
  "mode": "raw",
  "scale": 1.4
 },
 "ch/pda": {
  "mode": "asis"
 },
 "ch/lega": {
  "mode": "asis"
 },
 "sm/rete": {
  "mode": "asis"
 },
 "li/du": {
  "mode": "asis"
 },
 "li/mim": {
  "mode": "asis"
 },
 "sk/kss": {
  "mode": "asis"
 },
 "sk/pirati": {
  "mode": "asis"
 },
 "hr/hns": {
  "mode": "asis"
 },
 "hr/hsu": {
  "mode": "asis"
 },
 "hr/nps": {
  "mode": "asis"
 },
 "hr/glas": {
  "mode": "asis"
 },
 "hr/hs": {
  "mode": "asis"
 },
 "hr/dosip": {
  "mode": "asis"
 },
 "hr/domino": {
  "mode": "asis"
 },
 "hr/rf": {
  "mode": "asis"
 },
 "hr/buz": {
  "mode": "asis"
 },
 "hr/pernar": {
  "mode": "asis"
 },
 "hr/kalisara": {
  "mode": "asis"
 },
 "hr/bz": {
  "mode": "asis"
 },
 "hr/republika": {
  "mode": "asis"
 },
 "ba/sda": {
  "mode": "asis"
 },
 "rs/sdas": {
  "mode": "asis"
 },
 "ba/demos": {
  "mode": "asis"
 },
 "ba/us": {
  "mode": "asis"
 },
 "ba/zpr": {
  "mode": "asis"
 },
 "ba/bhi": {
  "mode": "asis"
 },
 "ba/sbih": {
  "mode": "asis"
 },
 "ba/sdbih": {
  "mode": "asis"
 },
 "ba/hdz1990": {
  "mode": "asis"
 },
 "ba/hds": {
  "mode": "asis"
 },
 "ba/hnp": {
  "mode": "asis"
 },
 "ba/zng": {
  "mode": "asis"
 },
 "sk/demokrati": {
  "mode": "asis"
 },
 "pl/nn": {
  "mode": "asis"
 },
 "pl/rn": {
  "mode": "asis"
 },
 "cy/by": {
  "mode": "asis"
 },
 "az/edalet": {
  "mode": "asis"
 },
 "ge/kpra": {
  "mode": "asis"
 },
 "ru/navalny": {
  "mode": "asis"
 },
 "ru/boak": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "ba/boss": { mode: "asis" } });

Object.assign(window.LOGO_TWEAKS, { "ba/boss": { mode: "asis" }, "be/collcit": { mode: "asis" } });

// ---- 17 Oct: your logo files, shown as you made them ----
Object.assign(window.LOGO_TWEAKS, {
 "rs/uss": {
  "mode": "asis"
 },
 "cy/akel": {
  "mode": "asis"
 },
 "be/trump": {
  "mode": "raw",
  "scale": 1.8
 },
 "sk/republika": {
  "scale": 1.4
 },
 "gb/aontu": {
  "crop": [
   0.75,
   0,
   0.25,
   0.78
  ],
  "mode": "white"
 },
 "fo/e": {
  "mode": "asis"
 },
 "fo/f": {
  "mode": "asis"
 },
 "fo/d": {
  "mode": "asis"
 },
 "ie/ifp": {
  "mode": "asis"
 },
 "ie/na": {
  "mode": "asis"
 },
 "ie/np": {
  "mode": "asis"
 },
 "gb/gpni": {
  "mode": "asis"
 },
 "gb/pup": {
  "mode": "asis"
 },
 "gb/tuv": {
  "mode": "asis"
 },
 "gb/als": {
  "mode": "asis"
 },
 "gb/sov": {
  "mode": "asis"
 },
 "gb/igv": {
  "mode": "asis"
 },
 "gb/sfp": {
  "mode": "asis"
 },
 "gb/isp": {
  "mode": "asis"
 },
 "gb/ssp": {
  "mode": "asis"
 },
 "im/mlp": {
  "mode": "asis"
 },
 "gb/wlab": {
  "mode": "asis"
 },
 "gb/heritage": {
  "mode": "asis"
 },
 "gb/propel": {
  "mode": "asis"
 },
 "gb/gwlad": {
  "mode": "asis"
 },
 "gb/ia": {
  "mode": "asis"
 },
 "gb/lab": {
  "mode": "asis"
 },
 "es/drago": {
  "mode": "asis"
 },
 "es/ugc": {
  "mode": "asis"
 },
 "es/pnc": {
  "mode": "asis"
 },
 "es/ahora": {
  "mode": "asis"
 },
 "pt/rir": {
  "mode": "asis"
 },
 "pt/volt": {
  "mode": "asis"
 },
 "pt/pctp": {
  "mode": "asis"
 },
 "pt/nd": {
  "mode": "asis"
 },
 "gi/gsd": {
  "mode": "asis"
 },
 "gi/lpg": {
  "mode": "asis"
 },
 "es/fo": {
  "mode": "asis"
 },
 "es/ev": {
  "mode": "asis"
 },
 "es/rc": {
  "mode": "asis"
 },
 "es/pumj": {
  "mode": "asis"
 },
 "es/pcte": {
  "mode": "asis"
 },
 "es/do": {
  "mode": "asis"
 },
 "es/pnv": {
  "mode": "asis"
 },
 "fr/rn": {
  "mode": "asis"
 },
 "fr/hor": {
  "mode": "asis"
 },
 "it/nm": {
  "mode": "asis"
 },
 "it/pd": {
  "mode": "asis"
 },
 "it/fn": {
  "mode": "asis"
 },
 "it/cd": {
  "mode": "asis"
 },
 "it/pld": {
  "mode": "asis"
 },
 "it/ci": {
  "mode": "asis"
 },
 "it/ora": {
  "mode": "asis"
 },
 "it/pap": {
  "mode": "asis"
 },
 "at/lmp": {
  "mode": "asis"
 },
 "at/gaza": {
  "mode": "asis"
 },
 "de/bp": {
  "mode": "asis"
 },
 "de/basis": {
  "mode": "asis"
 },
 "de/todenhofer": {
  "mode": "asis"
 },
 "de/mlpd": {
  "mode": "asis"
 },
 "lu/konservativ": {
  "mode": "asis"
 },
 "lu/liberte": {
  "mode": "asis"
 },
 "lu/volt": {
  "mode": "asis"
 },
 "be/pvdanl": {
  "mode": "asis"
 },
 "be/bbb": {
  "mode": "asis"
 },
 "be/pvdabru": {
  "mode": "asis"
 },
 "be/dieranimal": {
  "mode": "asis"
 },
 "be/volt": {
  "mode": "asis"
 },
 "no/inp": {
  "mode": "asis"
 },
 "no/k": {
  "mode": "asis"
 },
 "no/for": {
  "mode": "asis"
 },
 "ax/hi": {
  "mode": "asis"
 },
 "fi/liber": {
  "mode": "asis"
 },
 "fi/vkk": {
  "mode": "asis"
 },
 "pl/bs": {
  "mode": "asis"
 },
 "pl/pjj": {
  "mode": "asis"
 },
 "cz/nc": {
  "mode": "asis"
 },
 "cz/pro": {
  "mode": "asis"
 },
 "ax/c": {
  "mode": "asis"
 },
 "ax/ob": {
  "mode": "asis"
 },
 "pl/konf": {
  "mode": "asis"
 },
 "pl/zieloni": {
  "mode": "asis"
 },
 "pl/cdp": {
  "mode": "asis"
 },
 "cz/auto": {
  "mode": "asis"
 },
 "ua/zm": {
  "mode": "asis"
 },
 "ua/svoboda": {
  "mode": "asis"
 },
 "md/obnovlenie": {
  "mode": "asis"
 },
 "ua/dovira": {
  "mode": "asis"
 },
 "ua/sic": {
  "mode": "asis"
 },
 "ua/usg": {
  "mode": "asis"
 },
 "ua/udar": {
  "mode": "asis"
 },
 "ua/strong": {
  "mode": "asis"
 },
 "ua/samopomich": {
  "mode": "asis"
 },
 "ua/propozytsia": {
  "mode": "asis"
 },
 "ua/pz": {
  "mode": "asis"
 },
 "sk/smer": {
  "mode": "asis"
 },
 "sk/sns": {
  "mode": "asis"
 },
 "sk/patriot": {
  "mode": "asis"
 },
 "sk/ku": {
  "mode": "asis"
 },
 "sk/vidiecka": {
  "mode": "asis"
 },
 "hu/kdnp": {
  "mode": "asis"
 },
 "hr/most": {
  "mode": "asis"
 },
 "ba/sds": {
  "mode": "asis"
 },
 "rs/zs": {
  "mode": "asis"
 },
 "rs/ps": {
  "mode": "asis"
 },
 "rs/nada": {
  "mode": "asis"
 },
 "rs/migin": {
  "mode": "asis"
 },
 "rs/psg": {
  "mode": "asis"
 },
 "me/dnp": {
  "mode": "asis"
 },
 "xk/aak": {
  "mode": "asis"
 },
 "mk/levica": {
  "mode": "asis"
 },
 "mk/spm": {
  "mode": "asis"
 },
 "mk/nsdp": {
  "mode": "asis"
 },
 "mk/ldp": {
  "mode": "asis"
 },
 "mk/ash": {
  "mode": "asis"
 },
 "mt/pl": {
  "mode": "asis"
 },
 "mt/pn": {
  "mode": "asis"
 },
 "mt/ahwa": {
  "mode": "asis"
 },
 "gr/kke": {
  "mode": "asis"
 },
 "gr/paron": {
  "mode": "asis"
 },
 "gr/patriotes": {
  "mode": "asis"
 },
 "gr/pdy": {
  "mode": "asis"
 },
 "gr/oikologoi": {
  "mode": "asis"
 },
 "cy/diko": {
  "mode": "asis"
 },
 "cy/alma": {
  "mode": "asis"
 },
 "cy/kekk": {
  "mode": "asis"
 },
 "cy/dipa": {
  "mode": "asis"
 },
 "tr/dsp": {
  "mode": "asis"
 },
 "tr/dem": {
  "mode": "asis"
 },
 "tr/dbp": {
  "mode": "asis"
 },
 "tr/dp": {
  "mode": "asis"
 },
 "tr/bbp": {
  "mode": "asis"
 },
 "tr/ap": {
  "mode": "asis"
 },
 "tr/genc": {
  "mode": "asis"
 },
 "tr/vatan": {
  "mode": "asis"
 },
 "tr/millet": {
  "mode": "asis"
 },
 "tr/tkp": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "ua/udar": { mode: "raw" } });

// ---- 19 Oct: your logo files ----
Object.assign(window.LOGO_TWEAKS, {
 "az/drp": {
  "mode": "asis"
 },
 "am/ftr": {
  "mode": "asis"
 },
 "am/npp": {
  "mode": "asis"
 },
 "al/ead": {
  "mode": "asis"
 },
 "al/hashtag": {
  "mode": "asis"
 },
 "al/lzhk": {
  "mode": "asis"
 },
 "ru/greens": {
  "mode": "asis"
 },
 "ru/kr": {
  "mode": "asis"
 },
 "ru/ppd": {
  "mode": "asis"
 },
 "se/nyans": {
  "mode": "asis"
 },
 "se/ambition": {
  "mode": "asis"
 },
 "se/fv": {
  "mode": "asis"
 },
 "se/enhet": {
  "mode": "asis"
 },
 "de/dava": {
  "mode": "asis"
 }
});

// ---- 20 Oct: your logo files ----
Object.assign(window.LOGO_TWEAKS, {
 "ro/psrom": {
  "mode": "asis"
 },
 "ro/pac": {
  "mode": "asis"
 },
 "ro/per": {
  "mode": "asis"
 },
 "ro/pv": {
  "mode": "asis"
 },
 "ro/ria": {
  "mode": "asis"
 },
 "ro/prm": {
  "mode": "asis"
 },
 "bg/sb": {
  "mode": "asis"
 },
 "bg/pz": {
  "mode": "asis"
 },
 "gr/dimokrates": {
  "mode": "asis"
 },
 "gr/kosmos": {
  "mode": "asis"
 },
 "gr/deb": {
  "mode": "asis"
 },
 "ro/pusl": {
  "mode": "asis"
 },
 "hu/mr": {
  "mode": "asis"
 },
 "hr/oip": {
  "mode": "asis"
 },
 "at/dna": {
  "mode": "asis"
 },
 "cz/svobodni": {
  "mode": "asis"
 },
 "cz/anocr": {
  "mode": "asis"
 },
 "pl/polexit": {
  "mode": "asis"
 },
 "pl/nk": {
  "mode": "asis"
 },
 "lt/lkdp": {
  "mode": "asis"
 },
 "lt/lcp": {
  "mode": "asis"
 },
 "se/pp": {
  "mode": "asis"
 },
 "se/ms": {
  "mode": "asis"
 },
 "de/piraten": {
  "mode": "asis"
 },
 "de/tierschutzhier": {
  "mode": "asis"
 },
 "it/ptd": {
  "mode": "asis"
 },
 "fr/pa": {
  "mode": "asis"
 },
 "fr/eac": {
  "mode": "asis"
 },
 "fr/upr": {
  "mode": "asis"
 },
 "fr/lp": {
  "mode": "asis"
 },
 "fr/lo": {
  "mode": "asis"
 },
 "lu/mdv": {
  "mode": "asis"
 },
 "pt/erguete": {
  "mode": "asis"
 },
 "si/desus": {
  "mode": "asis"
 },
 "gb/ukip": {
  "mode": "asis"
 },
 "gb/yorks": {
  "mode": "asis"
 },
 "gb/inet": {
  "mode": "asis"
 },
 "gb/rejoin": {
  "mode": "asis"
 },
 "gb/reclaim": {
  "mode": "asis"
 },
 "az/cpa": {
  "mode": "asis"
 },
 "az/ap2": {
  "mode": "asis"
 },
 "az/aum": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "lt/lcp": { mode: "asis" } });

// ---- 21 Oct: Canadian parties + Europe additions, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "ca/nlpc": {
  "mode": "asis"
 },
 "ca/nllib": {
  "mode": "asis"
 },
 "ca/nlndp": {
  "mode": "asis"
 },
 "ca/nspc": {
  "mode": "asis"
 },
 "ca/nsndp": {
  "mode": "asis"
 },
 "ca/nslib": {
  "mode": "asis"
 },
 "ca/nsgreen": {
  "mode": "asis"
 },
 "ca/nblib": {
  "mode": "asis"
 },
 "ca/nbpc": {
  "mode": "asis"
 },
 "ca/nbgreen": {
  "mode": "asis"
 },
 "ca/nbpa": {
  "mode": "asis"
 },
 "ca/pepc": {
  "mode": "asis"
 },
 "ca/pelib": {
  "mode": "asis"
 },
 "ca/pegreen": {
  "mode": "asis"
 },
 "ca/pendp": {
  "mode": "asis"
 },
 "ca/peisland": {
  "mode": "asis"
 },
 "ca/pq": {
  "mode": "asis"
 },
 "ca/plq": {
  "mode": "asis"
 },
 "ca/pcq": {
  "mode": "asis"
 },
 "ca/qs": {
  "mode": "asis"
 },
 "ca/caq": {
  "mode": "asis"
 },
 "ca/pvq": {
  "mode": "asis"
 },
 "ca/climat": {
  "mode": "asis"
 },
 "ca/pcdq": {
  "mode": "asis"
 },
 "ca/partinul": {
  "mode": "asis"
 },
 "ca/onpc": {
  "mode": "asis"
 },
 "ca/onndp": {
  "mode": "asis"
 },
 "ca/onlib": {
  "mode": "asis"
 },
 "ca/ongreen": {
  "mode": "asis"
 },
 "ca/newblue": {
  "mode": "asis"
 },
 "ca/onparty": {
  "mode": "asis"
 },
 "ca/onlibert": {
  "mode": "asis"
 },
 "ca/nota": {
  "mode": "asis"
 },
 "ca/mbndp": {
  "mode": "asis"
 },
 "ca/mbpc": {
  "mode": "asis"
 },
 "ca/mblib": {
  "mode": "asis"
 },
 "ca/keystone": {
  "mode": "asis"
 },
 "ca/mbgreen": {
  "mode": "asis"
 },
 "ca/mbcomm": {
  "mode": "asis"
 },
 "ca/skparty": {
  "mode": "asis"
 },
 "ca/skndp": {
  "mode": "asis"
 },
 "ca/skunited": {
  "mode": "asis"
 },
 "ca/skgreen": {
  "mode": "asis"
 },
 "ca/skpc": {
  "mode": "asis"
 },
 "ca/buffalo": {
  "mode": "asis"
 },
 "ca/skprogress": {
  "mode": "asis"
 },
 "ca/ucp": {
  "mode": "asis"
 },
 "ca/abndp": {
  "mode": "asis"
 },
 "ca/abtory": {
  "mode": "asis"
 },
 "ca/abindep": {
  "mode": "asis"
 },
 "ca/ablib": {
  "mode": "asis"
 },
 "ca/wildrose": {
  "mode": "asis"
 },
 "ca/bcndp": {
  "mode": "asis"
 },
 "ca/bccon": {
  "mode": "asis"
 },
 "ca/bcgreen": {
  "mode": "asis"
 },
 "ca/onebc": {
  "mode": "asis"
 },
 "ca/centrebc": {
  "mode": "asis"
 },
 "ca/bcunited": {
  "mode": "asis"
 },
 "ca/bclibert": {
  "mode": "asis"
 },
 "ca/ytparty": {
  "mode": "asis"
 },
 "ca/ytndp": {
  "mode": "asis"
 },
 "ca/ytlib": {
  "mode": "asis"
 },
 "ca/lpc": {
  "mode": "asis"
 },
 "ca/cpc": {
  "mode": "asis"
 },
 "ca/bq": {
  "mode": "asis"
 },
 "ca/ndp": {
  "mode": "asis"
 },
 "ca/gpc": {
  "mode": "asis"
 },
 "ca/ppc": {
  "mode": "asis"
 },
 "ca/chp": {
  "mode": "asis"
 },
 "ca/rhino": {
  "mode": "asis"
 },
 "ca/reforge": {
  "mode": "asis"
 },
 "ca/lbpc": {
  "mode": "asis"
 },
 "ca/mlpc": {
  "mode": "asis"
 },
 "ca/cpcc": {
  "mode": "asis"
 },
 "gl/qulleq": {
  "mode": "asis"
 },
 "fr/ppld": {
  "mode": "asis"
 },
 "fr/udmf": {
  "mode": "asis"
 },
 "de/big": {
  "mode": "asis"
 },
 "nl/nida": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "ca/onlib": { mode: "raw" } });

// ---- 21 Oct (2): US Democratic parties, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "us/dem": {
  "mode": "asis"
 },
 "us/medem": {
  "mode": "asis"
 },
 "us/nhdem": {
  "mode": "asis"
 },
 "us/vtdem": {
  "mode": "asis"
 },
 "us/madem": {
  "mode": "asis"
 },
 "us/ridem": {
  "mode": "asis"
 },
 "us/ctdem": {
  "mode": "asis"
 },
 "us/nydem": {
  "mode": "asis"
 },
 "us/njdem": {
  "mode": "asis"
 },
 "us/padem": {
  "mode": "asis"
 },
 "us/dedem": {
  "mode": "asis"
 },
 "us/mddem": {
  "mode": "asis"
 },
 "us/dcdem": {
  "mode": "asis"
 },
 "us/wvdem": {
  "mode": "asis"
 },
 "us/kydem": {
  "mode": "asis"
 },
 "us/ohdem": {
  "mode": "asis"
 },
 "us/indem": {
  "mode": "asis"
 },
 "us/midem": {
  "mode": "asis"
 },
 "us/ildem": {
  "mode": "asis"
 },
 "us/widem": {
  "mode": "asis"
 },
 "us/modem": {
  "mode": "asis"
 },
 "us/iadem": {
  "mode": "asis"
 },
 "us/dfl": {
  "mode": "asis"
 },
 "us/nddnpl": {
  "mode": "asis"
 },
 "us/sddem": {
  "mode": "asis"
 },
 "us/nedem": {
  "mode": "asis"
 },
 "us/ksdem": {
  "mode": "asis"
 },
 "us/codem": {
  "mode": "asis"
 },
 "us/nmdem": {
  "mode": "asis"
 },
 "us/azdem": {
  "mode": "asis"
 },
 "us/utdem": {
  "mode": "asis"
 },
 "us/wydem": {
  "mode": "asis"
 },
 "us/mtdem": {
  "mode": "asis"
 },
 "us/iddem": {
  "mode": "asis"
 },
 "us/nvdem": {
  "mode": "asis"
 },
 "us/cadem": {
  "mode": "asis"
 },
 "us/ordem": {
  "mode": "asis"
 },
 "us/wadem": {
  "mode": "asis"
 },
 "us/akdem": {
  "mode": "asis"
 },
 "us/hidem": {
  "mode": "asis"
 },
 "us/vadem": {
  "mode": "asis"
 },
 "us/ncdem": {
  "mode": "asis"
 },
 "us/scdem": {
  "mode": "asis"
 },
 "us/gadem": {
  "mode": "asis"
 },
 "us/fldem": {
  "mode": "asis"
 },
 "vi/videm": {
  "mode": "asis"
 },
 "us/aldem": {
  "mode": "asis"
 },
 "us/tndem": {
  "mode": "asis"
 },
 "us/msdem": {
  "mode": "asis"
 },
 "us/ladem": {
  "mode": "asis"
 },
 "us/ardem": {
  "mode": "asis"
 },
 "us/okdem": {
  "mode": "asis"
 },
 "us/txdem": {
  "mode": "asis"
 }
});

Object.assign(window.LOGO_TWEAKS, { "us/okdem": { mode: "raw" } });

// ---- 22 Oct: US Republican parties + Alberta, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "us/gop": {
  "mode": "asis"
 },
 "us/megop": {
  "mode": "asis"
 },
 "us/nhgop": {
  "mode": "asis"
 },
 "us/vtgop": {
  "mode": "asis"
 },
 "us/magop": {
  "mode": "asis"
 },
 "us/rigop": {
  "mode": "asis"
 },
 "us/ctgop": {
  "mode": "asis"
 },
 "us/nygop": {
  "mode": "asis"
 },
 "us/njgop": {
  "mode": "asis"
 },
 "us/pagop": {
  "mode": "asis"
 },
 "us/degop": {
  "mode": "asis"
 },
 "us/mdgop": {
  "mode": "asis"
 },
 "us/dcgop": {
  "mode": "asis"
 },
 "us/wvgop": {
  "mode": "asis"
 },
 "us/kygop": {
  "mode": "asis"
 },
 "us/ohgop": {
  "mode": "asis"
 },
 "us/ingop": {
  "mode": "asis"
 },
 "us/migop": {
  "mode": "asis"
 },
 "us/ilgop": {
  "mode": "asis"
 },
 "us/wigop": {
  "mode": "asis"
 },
 "us/mogop": {
  "mode": "asis"
 },
 "us/iagop": {
  "mode": "asis"
 },
 "us/mngop": {
  "mode": "asis"
 },
 "us/ndgop": {
  "mode": "asis"
 },
 "us/sdgop": {
  "mode": "asis"
 },
 "us/negop": {
  "mode": "asis"
 },
 "us/ksgop": {
  "mode": "asis"
 },
 "us/cogop": {
  "mode": "asis"
 },
 "us/nmgop": {
  "mode": "asis"
 },
 "us/azgop": {
  "mode": "asis"
 },
 "us/utgop": {
  "mode": "asis"
 },
 "us/wygop": {
  "mode": "asis"
 },
 "us/mtgop": {
  "mode": "asis"
 },
 "us/idgop": {
  "mode": "asis"
 },
 "us/nvgop": {
  "mode": "asis"
 },
 "us/cagop": {
  "mode": "asis"
 },
 "us/orgop": {
  "mode": "asis"
 },
 "us/wagop": {
  "mode": "asis"
 },
 "us/akgop": {
  "mode": "asis"
 },
 "us/higop": {
  "mode": "asis"
 },
 "us/vagop": {
  "mode": "asis"
 },
 "us/ncgop": {
  "mode": "asis"
 },
 "us/scgop": {
  "mode": "asis"
 },
 "us/gagop": {
  "mode": "asis"
 },
 "us/flgop": {
  "mode": "asis"
 },
 "vi/vigop": {
  "mode": "asis"
 },
 "us/algop": {
  "mode": "asis"
 },
 "us/tngop": {
  "mode": "asis"
 },
 "us/msgop": {
  "mode": "asis"
 },
 "us/lagop": {
  "mode": "asis"
 },
 "us/argop": {
  "mode": "asis"
 },
 "us/okgop": {
  "mode": "asis"
 },
 "us/txgop": {
  "mode": "asis"
 },
 "ca/abrep": {
  "mode": "asis"
 }
});

// ---- 22 Oct (2): US minor parties, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "us/melp": {
  "mode": "asis"
 },
 "us/megreen": {
  "mode": "asis"
 },
 "us/vtprog": {
  "mode": "asis"
 },
 "us/vtlp": {
  "mode": "asis"
 },
 "us/gmpj": {
  "mode": "asis"
 },
 "us/ipct": {
  "mode": "asis"
 },
 "us/ctwfp": {
  "mode": "asis"
 },
 "us/ctlp": {
  "mode": "asis"
 },
 "us/ctgreen": {
  "mode": "asis"
 },
 "us/cpnys": {
  "mode": "asis"
 },
 "us/nywfp": {
  "mode": "asis"
 },
 "us/palp": {
  "mode": "asis"
 },
 "us/pagreen": {
  "mode": "asis"
 },
 "us/decp": {
  "mode": "asis"
 },
 "us/denolabels": {
  "mode": "asis"
 },
 "us/ipod": {
  "mode": "asis"
 },
 "us/delp": {
  "mode": "asis"
 },
 "us/denpp": {
  "mode": "asis"
 },
 "us/dcsg": {
  "mode": "asis"
 },
 "us/mdlp": {
  "mode": "asis"
 },
 "us/mdgreen": {
  "mode": "asis"
 },
 "us/wvlp": {
  "mode": "asis"
 },
 "us/wvmtn": {
  "mode": "asis"
 },
 "us/wvcp": {
  "mode": "asis"
 },
 "us/ohlp": {
  "mode": "asis"
 },
 "us/inlp": {
  "mode": "asis"
 },
 "us/incp": {
  "mode": "asis"
 },
 "us/milp": {
  "mode": "asis"
 },
 "us/minlp": {
  "mode": "asis"
 },
 "us/miustp": {
  "mode": "asis"
 },
 "us/miwcp": {
  "mode": "asis"
 },
 "us/wicp": {
  "mode": "asis"
 },
 "us/wigreen": {
  "mode": "asis"
 },
 "us/wilp": {
  "mode": "asis"
 },
 "us/molp": {
  "mode": "asis"
 },
 "us/mnglc": {
  "mode": "asis"
 },
 "us/mnfip": {
  "mode": "asis"
 },
 "us/mnlmn": {
  "mode": "asis"
 },
 "us/mnlp": {
  "mode": "asis"
 },
 "us/sdlp": {
  "mode": "asis"
 },
 "us/neafp": {
  "mode": "asis"
 },
 "us/nelmn": {
  "mode": "raw"
 },
 "us/nelp": {
  "mode": "asis"
 },
 "us/newpp": {
  "mode": "asis"
 },
 "us/kslp": {
  "mode": "asis"
 },
 "us/ksunited": {
  "mode": "asis"
 },
 "us/coacp": {
  "mode": "asis"
 },
 "us/coavp": {
  "mode": "asis"
 },
 "us/cocenter": {
  "mode": "asis"
 },
 "us/cogreen": {
  "mode": "asis"
 },
 "us/colp": {
  "mode": "asis"
 },
 "us/counity": {
  "mode": "asis"
 },
 "us/conolabels": {
  "mode": "asis"
 },
 "us/cofwd": {
  "mode": "asis"
 },
 "us/nmlp": {
  "mode": "asis"
 },
 "us/nmgreen": {
  "mode": "asis"
 },
 "us/nmfwd": {
  "mode": "asis"
 }
});

// decp built blank; mnlmn's green text sat on the green fill
Object.assign(window.LOGO_TWEAKS, { "us/decp": { mode: "raw" }, "us/mnlmn": { mode: "raw" } });

// ---- 23 Oct: US minor parties (2nd batch), your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "us/azlp": {
  "mode": "asis"
 },
 "us/azgreen": {
  "mode": "asis"
 },
 "us/aznolabels": {
  "mode": "asis"
 },
 "us/utcp": {
  "mode": "asis"
 },
 "us/utlp": {
  "mode": "asis"
 },
 "us/utfwd": {
  "mode": "asis"
 },
 "us/wycp": {
  "mode": "asis"
 },
 "us/wylp": {
  "mode": "asis"
 },
 "us/idlp": {
  "mode": "asis"
 },
 "us/idcp": {
  "mode": "asis"
 },
 "us/nviap": {
  "mode": "asis"
 },
 "us/nvlp": {
  "mode": "asis"
 },
 "us/nvnolabels": {
  "mode": "asis"
 },
 "us/caaip": {
  "mode": "asis"
 },
 "us/cagreen": {
  "mode": "asis"
 },
 "us/calp": {
  "mode": "asis"
 },
 "us/capfp": {
  "mode": "asis"
 },
 "us/orcp": {
  "mode": "asis"
 },
 "us/orip": {
  "mode": "asis"
 },
 "us/orlp": {
  "mode": "asis"
 },
 "us/orpgp": {
  "mode": "asis"
 },
 "us/orprog": {
  "mode": "asis"
 },
 "us/orwfp": {
  "mode": "asis"
 },
 "us/aklp": {
  "mode": "asis"
 },
 "us/higreen": {
  "mode": "asis"
 },
 "us/hilp": {
  "mode": "asis"
 },
 "us/ncgreen": {
  "mode": "asis"
 },
 "us/nclp": {
  "mode": "asis"
 },
 "us/scalliance": {
  "mode": "asis"
 },
 "us/sccp": {
  "mode": "asis"
 },
 "us/scgreen": {
  "mode": "asis"
 },
 "us/scfwd": {
  "mode": "asis"
 },
 "us/sclp": {
  "mode": "asis"
 },
 "us/scwp": {
  "mode": "asis"
 },
 "us/scucp": {
  "mode": "asis"
 },
 "us/flafp": {
  "mode": "asis"
 },
 "us/flasp": {
  "mode": "asis"
 },
 "us/flboricua": {
  "mode": "asis"
 },
 "us/flcwp": {
  "mode": "asis"
 },
 "us/flcons": {
  "mode": "asis"
 },
 "us/flcp": {
  "mode": "asis"
 },
 "us/fleco": {
  "mode": "asis"
 },
 "us/flfwd": {
  "mode": "asis"
 },
 "us/flgreen": {
  "mode": "asis"
 },
 "us/flip": {
  "mode": "asis"
 },
 "us/fljeff": {
  "mode": "asis"
 },
 "us/fllp": {
  "mode": "asis"
 },
 "us/flmgtow": {
  "mode": "asis"
 },
 "us/flpsl": {
  "mode": "asis"
 },
 "us/flwtp": {
  "mode": "asis"
 },
 "vi/icm": {
  "mode": "asis"
 },
 "us/mslp": {
  "mode": "asis"
 },
 "us/msnolabels": {
  "mode": "asis"
 },
 "us/lagreen": {
  "mode": "asis"
 },
 "us/lalp": {
  "mode": "asis"
 },
 "us/arlp": {
  "mode": "asis"
 },
 "us/oklp": {
  "mode": "asis"
 },
 "us/txlp": {
  "mode": "asis"
 },
 "us/txgreen": {
  "mode": "asis"
 },
 "us/wfp": {
  "mode": "asis"
 },
 "us/fwd": {
  "mode": "asis"
 },
 "us/nolabels": {
  "mode": "asis"
 },
 "us/gpus": {
  "mode": "asis"
 },
 "us/lp": {
  "mode": "asis"
 },
 "us/cp": {
  "mode": "asis"
 },
 "us/asp": {
  "mode": "asis"
 },
 "us/cpusa": {
  "mode": "asis"
 },
 "us/alliance": {
  "mode": "asis"
 },
 "us/liberal": {
  "mode": "asis"
 },
 "us/reform": {
  "mode": "asis"
 },
 "us/swp": {
  "mode": "asis"
 },
 "us/prohib": {
  "mode": "asis"
 },
 "us/sep": {
  "mode": "asis"
 },
 "us/spusa": {
  "mode": "asis"
 },
 "us/pirate": {
  "mode": "asis"
 },
 "us/acp": {
  "mode": "asis"
 }
});

// flcwp and orcp need their white backgrounds (dark lettering)
Object.assign(window.LOGO_TWEAKS, { "us/flcwp": { mode: "raw" }, "us/orcp": { mode: "raw" } });

// 23 Oct: re-sent WY/MT Libertarian, Oregon Constitution and Coalition With Purpose logos
Object.assign(window.LOGO_TWEAKS, { "us/wylp": { mode: "asis" }, "us/mtlp": { mode: "asis" }, "us/orcp": { mode: "asis" }, "us/flcwp": { mode: "asis" } });

// ---- 24 Oct: Caribbean etc., your logos (French parties copy France's settings) ----
Object.assign(window.LOGO_TWEAKS, {
 "pm/ad": {
  "mode": "asis"
 },
 "pm/csla": {
  "mode": "asis"
 },
 "bm/plp": {
  "mode": "asis"
 },
 "bm/oba": {
  "mode": "asis"
 },
 "bm/fdm": {
  "mode": "asis"
 },
 "bs/plp": {
  "mode": "asis"
 },
 "bs/fnm": {
  "mode": "asis"
 },
 "bs/coi": {
  "mode": "asis"
 },
 "tc/pnp": {
  "mode": "asis"
 },
 "tc/pdm": {
  "mode": "asis"
 },
 "cu/pcc": {
  "mode": "asis"
 },
 "cu/mcl": {
  "mode": "asis"
 },
 "cu/unpacu": {
  "mode": "asis"
 },
 "ky/ppm": {
  "mode": "asis"
 },
 "ky/ccp": {
  "mode": "asis"
 },
 "ky/cinp": {
  "mode": "asis"
 },
 "jm/jlp": {
  "mode": "asis"
 },
 "jm/pnp": {
  "mode": "asis"
 },
 "ht/opl": {
  "mode": "asis"
 },
 "ht/fl": {
  "mode": "asis"
 },
 "ht/aaa": {
  "mode": "asis"
 },
 "ht/inite": {
  "mode": "asis"
 },
 "ht/lapeh": {
  "mode": "asis"
 },
 "ht/fusion": {
  "mode": "asis"
 },
 "ht/renmen": {
  "mode": "asis"
 },
 "ht/ppd": {
  "mode": "asis"
 },
 "do/prm": {
  "mode": "asis"
 },
 "do/fp": {
  "mode": "asis"
 },
 "do/prsc": {
  "mode": "asis"
 },
 "do/dxc": {
  "mode": "asis"
 },
 "do/pnvc": {
  "mode": "asis"
 },
 "do/pais": {
  "mode": "asis"
 },
 "do/prd": {
  "mode": "asis"
 },
 "do/od": {
  "mode": "asis"
 },
 "pr/pnp": {
  "mode": "asis"
 },
 "pr/ppd": {
  "mode": "asis"
 },
 "pr/pip": {
  "mode": "asis"
 },
 "pr/pd": {
  "mode": "asis"
 },
 "pr/mvc": {
  "mode": "asis"
 },
 "pr/alianza": {
  "mode": "asis"
 },
 "vg/vip": {
  "mode": "asis"
 },
 "vg/pvim": {
  "mode": "asis"
 },
 "vg/ndp": {
  "mode": "asis"
 },
 "ai/auf": {
  "mode": "asis"
 },
 "ai/apm": {
  "mode": "asis"
 },
 "ai/art": {
  "mode": "asis"
 },
 "mf/rrr": {
  "mode": "asis"
 },
 "mf/ud": {
  "mode": "asis"
 },
 "mf/hope": {
  "mode": "asis"
 },
 "sx/ursm": {
  "mode": "asis"
 },
 "sx/dp": {
  "mode": "asis"
 },
 "sx/na": {
  "mode": "asis"
 },
 "sx/upp": {
  "mode": "asis"
 },
 "bq/wipm": {
  "mode": "asis"
 },
 "bq/pep": {
  "mode": "asis"
 },
 "bq/plp": {
  "mode": "asis"
 },
 "bq/sedp": {
  "mode": "asis"
 },
 "bl/sbae": {
  "mode": "asis"
 },
 "kn/sknlp": {
  "mode": "asis"
 },
 "kn/peoplp": {
  "mode": "asis"
 },
 "kn/pam": {
  "mode": "asis"
 },
 "kn/ccm": {
  "mode": "asis"
 },
 "kn/nrp": {
  "mode": "asis"
 },
 "ag/ablp": {
  "mode": "asis"
 },
 "ag/upp": {
  "mode": "asis"
 },
 "ag/bpm": {
  "mode": "asis"
 },
 "ms/ua": {
  "mode": "asis"
 },
 "ms/pdm": {
  "mode": "asis"
 },
 "ms/mcap": {
  "mode": "asis"
 },
 "gp/gusr": {
  "mode": "asis"
 },
 "gp/ps": {
  "crop": [
   0,
   0,
   0.3,
   1
  ],
  "mode": "asis",
  "pad": true
 },
 "gp/ppdg": {
  "mode": "asis"
 },
 "gp/eco": {
  "crop": [
   0,
   0.17,
   0.175,
   0.83
  ],
  "erase": [
   [
    0.66,
    0,
    0.34,
    0.43
   ]
  ],
  "mode": "original"
 },
 "gp/lr": {
  "crop": [
   0.33,
   0,
   0.35,
   0.74
  ]
 },
 "gp/rn": {
  "mode": "asis"
 },
 "dm/dlp": {
  "mode": "asis"
 },
 "mq/ppm": {
  "mode": "asis"
 },
 "mq/mim": {
  "mode": "asis"
 },
 "mq/rdm": {
  "mode": "asis"
 },
 "mq/peyia": {
  "mode": "asis"
 },
 "mq/eco": {
  "crop": [
   0,
   0.17,
   0.175,
   0.83
  ],
  "erase": [
   [
    0.66,
    0,
    0.34,
    0.43
   ]
  ],
  "mode": "original"
 },
 "mq/lr": {
  "crop": [
   0.33,
   0,
   0.35,
   0.74
  ]
 },
 "mq/ps": {
  "crop": [
   0,
   0,
   0.3,
   1
  ],
  "mode": "asis",
  "pad": true
 },
 "lc/slp": {
  "mode": "asis"
 },
 "lc/uwp": {
  "mode": "asis"
 },
 "bb/blp": {
  "mode": "asis"
 },
 "bb/dlp": {
  "mode": "asis"
 },
 "bb/fod": {
  "mode": "asis"
 },
 "vc/ndp": {
  "mode": "asis"
 },
 "vc/ulp": {
  "mode": "asis"
 },
 "gd/ndc": {
  "mode": "asis"
 },
 "gd/nnp": {
  "mode": "asis"
 },
 "tt/tpp": {
  "mode": "asis"
 },
 "tt/pnmtob": {
  "mode": "asis"
 },
 "tt/pf": {
  "mode": "asis"
 },
 "tt/unc": {
  "mode": "asis"
 },
 "tt/cop": {
  "mode": "asis"
 },
 "aw/avp": {
  "mode": "asis"
 },
 "aw/mep": {
  "mode": "asis"
 },
 "aw/futuro": {
  "mode": "asis"
 },
 "aw/raiz": {
  "mode": "asis"
 },
 "aw/a21": {
  "mode": "asis"
 },
 "aw/mas": {
  "mode": "asis"
 },
 "cw/mfk": {
  "mode": "asis"
 },
 "cw/par": {
  "mode": "asis"
 },
 "cw/man": {
  "mode": "asis"
 },
 "bq/udb": {
  "mode": "asis"
 },
 "bq/upb": {
  "mode": "asis"
 },
 "bq/mpb": {
  "mode": "asis"
 },
 "bq/m21": {
  "mode": "asis"
 }
});

// ppm and sedp lost their white lettering in the build
Object.assign(window.LOGO_TWEAKS, { "ky/ppm": { mode: "raw" }, "bq/sedp": { mode: "raw" } });

// ---- 25 Oct: Mexico and Central America + Caribbean logo fixes, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "pm/epc": {
  "mode": "asis"
 },
 "do/pld": {
  "mode": "asis"
 },
 "gd/ndc": {
  "mode": "asis"
 },
 "gd/nnp": {
  "mode": "asis"
 },
 "gd/dpm": {
  "mode": "asis"
 },
 "tt/pf": {
  "mode": "asis"
 },
 "do/prc": {
  "mode": "asis"
 },
 "mx/morena": {
  "mode": "asis"
 },
 "mx/pan": {
  "mode": "asis"
 },
 "mx/pvem": {
  "mode": "asis"
 },
 "mx/pt": {
  "mode": "asis"
 },
 "mx/pri": {
  "mode": "asis"
 },
 "mx/mc": {
  "mode": "asis"
 },
 "mx/prd": {
  "mode": "asis"
 },
 "mx/fxm": {
  "mode": "asis"
 },
 "mx/pes": {
  "mode": "asis"
 },
 "mx/panal": {
  "mode": "asis"
 },
 "mx/rsp": {
  "mode": "asis"
 },
 "mx/hagamos": {
  "mode": "asis"
 },
 "mx/futuro": {
  "mode": "asis"
 },
 "mx/mlpn": {
  "mode": "asis"
 },
 "mx/pas": {
  "mode": "asis"
 },
 "gt/vamos": {
  "mode": "asis"
 },
 "gt/une": {
  "mode": "asis"
 },
 "gt/semilla": {
  "mode": "asis"
 },
 "gt/cabal": {
  "mode": "asis"
 },
 "gt/valor": {
  "mode": "asis"
 },
 "gt/viva": {
  "mode": "asis"
 },
 "gt/todos": {
  "mode": "asis"
 },
 "gt/nosotros": {
  "mode": "asis"
 },
 "gt/vos": {
  "mode": "asis"
 },
 "gt/bien": {
  "mode": "asis"
 },
 "gt/victoria": {
  "mode": "asis"
 },
 "gt/pu": {
  "mode": "asis"
 },
 "gt/elefante": {
  "mode": "asis"
 },
 "gt/winaq": {
  "mode": "asis"
 },
 "gt/cambio": {
  "mode": "asis"
 },
 "gt/urng": {
  "mode": "asis"
 },
 "gt/podemos": {
  "mode": "asis"
 },
 "gt/mlp": {
  "mode": "asis"
 },
 "gt/phg": {
  "mode": "asis"
 },
 "bz/pup": {
  "mode": "asis"
 },
 "bz/udp": {
  "mode": "asis"
 },
 "sv/ni": {
  "mode": "asis"
 },
 "sv/pcn": {
  "mode": "asis"
 },
 "sv/arena": {
  "mode": "asis"
 },
 "sv/pdc": {
  "mode": "asis"
 },
 "sv/vamos": {
  "mode": "asis"
 },
 "sv/fmln": {
  "mode": "asis"
 },
 "sv/gana": {
  "mode": "asis"
 },
 "sv/fs": {
  "mode": "asis"
 },
 "sv/nt": {
  "mode": "asis"
 },
 "hn/pnh": {
  "mode": "asis"
 },
 "hn/plh": {
  "mode": "asis"
 },
 "hn/libre": {
  "mode": "asis"
 },
 "hn/pinu": {
  "mode": "asis"
 },
 "hn/dch": {
  "mode": "asis"
 },
 "ni/fsln": {
  "mode": "asis"
 },
 "ni/plc": {
  "mode": "asis"
 },
 "ni/aln": {
  "mode": "asis"
 },
 "ni/yatama": {
  "mode": "asis"
 },
 "ni/pli": {
  "mode": "asis"
 },
 "ni/pccn": {
  "mode": "asis"
 },
 "ni/apre": {
  "mode": "asis"
 },
 "cr/pps": {
  "mode": "asis"
 },
 "cr/pln": {
  "mode": "asis"
 },
 "cr/fa": {
  "mode": "asis"
 },
 "cr/pusc": {
  "mode": "asis"
 },
 "cr/pac": {
  "mode": "asis"
 },
 "cr/pnr": {
  "mode": "asis"
 },
 "cr/up": {
  "mode": "asis"
 },
 "cr/png": {
  "mode": "asis"
 },
 "cr/plp": {
  "mode": "asis"
 },
 "cr/ppsd": {
  "mode": "asis"
 },
 "pa/vamos": {
  "mode": "asis"
 },
 "pa/rm": {
  "mode": "asis"
 },
 "pa/prd": {
  "mode": "asis"
 },
 "pa/cd": {
  "mode": "asis"
 },
 "pa/pp": {
  "mode": "asis"
 },
 "pa/moca": {
  "mode": "asis"
 },
 "pa/alianza": {
  "mode": "asis"
 },
 "pa/molirena": {
  "mode": "asis"
 },
 "pa/popular": {
  "mode": "asis"
 },
 "pa/pais": {
  "mode": "asis"
 },
 "pa/fad": {
  "mode": "asis"
 }
});

// 25 Oct: shown exactly as supplied (flame vanished on the party colour / faint box round the heart)
Object.assign(window.LOGO_TWEAKS, {"do/prc": {"mode": "raw"}, "tt/pf": {"mode": "raw"}});

// ---- 25 Oct: Somos, New Brunswick NDP and Libertarians, your logos ----
Object.assign(window.LOGO_TWEAKS, {"mx/somos": {"mode": "asis"}, "ca/nbndp": {"mode": "asis"}, "ca/nblpnb": {"mode": "asis"}});

// ---- 26 Oct: Latvian Russian Union, New Conservative Party, Green Party of Alberta, your logos ----
Object.assign(window.LOGO_TWEAKS, {"lv/lks": {"mode": "asis"}, "lv/jkp": {"mode": "asis"}, "ca/abgreen": {"mode": "asis"}});

// ---- 27 Oct: UK, Crown Dependencies, Spain, Andorra, Monaco, Iceland, France + new UKIP logo, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "gb/ukip": {
  "mode": "asis"
 },
 "gb/irsp": {
  "mode": "asis"
 },
 "gb/ccla": {
  "mode": "asis"
 },
 "gb/nicon": {
  "mode": "asis"
 },
 "im/change": {
  "mode": "asis"
 },
 "im/imgreen": {
  "mode": "asis"
 },
 "im/imfirst": {
  "mode": "asis"
 },
 "gb/tusc": {
  "mode": "asis"
 },
 "gg/apg": {
  "mode": "asis"
 },
 "gg/gp": {
  "mode": "asis"
 },
 "je/aj": {
  "mode": "asis"
 },
 "gb/advuk": {
  "mode": "asis"
 },
 "is/l": {
  "mode": "asis"
 },
 "gi/tg": {
  "mode": "asis"
 },
 "es/ecg": {
  "mode": "asis"
 },
 "es/amf": {
  "mode": "asis"
 },
 "es/alhora": {
  "mode": "asis"
 },
 "es/fnc": {
  "mode": "asis"
 },
 "ad/ul": {
  "mode": "asis"
 },
 "ad/tv": {
  "mode": "asis"
 },
 "ad/unp": {
  "mode": "asis"
 },
 "mc/gen": {
  "mode": "asis"
 },
 "fr/volt": {
  "mode": "asis"
 },
 "fr/dp": {
  "mode": "asis"
 },
 "fr/rad": {
  "mode": "asis"
 },
 "fr/centristes": {
  "mode": "asis"
 },
 "fr/ac": {
  "mode": "asis"
 },
 "fr/ccb": {
  "mode": "asis"
 },
 "fr/af": {
  "mode": "asis"
 },
 "fr/idl": {
  "mode": "asis"
 },
 "fr/pg": {
  "mode": "asis"
 },
 "fr/npa": {
  "mode": "asis"
 },
 "fr/rev": {
  "mode": "asis"
 },
 "fr/pp": {
  "mode": "asis"
 },
 "fr/ehbai": {
  "mode": "asis"
 },
 "fr/gs": {
  "mode": "asis"
 },
 "fr/lapres": {
  "mode": "asis"
 },
 "fr/ge": {
  "mode": "asis"
 },
 "fr/t44": {
  "mode": "asis"
 },
 "fr/debout": {
  "mode": "asis"
 },
 "fr/conv": {
  "mode": "asis"
 },
 "fr/grs": {
  "mode": "asis"
 },
 "fr/encommun": {
  "mode": "asis"
 },
 "fr/utiles": {
  "mode": "asis"
 },
 "fr/agir": {
  "mode": "asis"
 },
 "fr/libres": {
  "mode": "asis"
 },
 "fr/olf": {
  "mode": "asis"
 },
 "fr/ne": {
  "mode": "asis"
 },
 "fr/nf": {
  "mode": "asis"
 },
 "fr/ges": {
  "mode": "asis"
 },
 "fr/pl": {
  "mode": "asis"
 },
 "fr/batisseurs": {
  "mode": "asis"
 },
 "fr/poi": {
  "mode": "asis"
 },
 "fr/peps": {
  "mode": "asis"
 },
 "fr/dlf": {
  "mode": "asis"
 },
 "fr/prg": {
  "mode": "asis"
 },
 "fr/fed": {
  "mode": "asis"
 },
 "fr/fp": {
  "mode": "asis"
 },
 "fr/cnip": {
  "mode": "asis"
 },
 "fr/cap21": {
  "mode": "asis"
 },
 "fr/mr": {
  "mode": "asis"
 },
 "fr/mrc": {
  "mode": "asis"
 },
 "fr/via": {
  "mode": "asis"
 },
 "fr/uce": {
  "mode": "asis"
 },
 "fr/mei": {
  "mode": "asis"
 },
 "fr/ecosol": {
  "mode": "asis"
 },
 "fr/ideal": {
  "mode": "asis"
 },
 "fr/lfh": {
  "mode": "asis"
 },
 "fr/ecopos": {
  "mode": "asis"
 },
 "fr/nd": {
  "mode": "asis"
 },
 "fr/ads": {
  "mode": "asis"
 },
 "fr/mdc": {
  "mode": "asis"
 },
 "fr/rdg": {
  "mode": "asis"
 },
 "fr/ldm": {
  "mode": "asis"
 },
 "fr/lvp": {
  "mode": "asis"
 },
 "fr/tem": {
  "mode": "asis"
 },
 "fr/gc": {
  "mode": "asis"
 },
 "fr/rs": {
  "mode": "asis"
 },
 "fr/pdf": {
  "mode": "asis"
 },
 "fr/cj": {
  "mode": "asis"
 },
 "fr/mnr": {
  "mode": "asis"
 },
 "fr/ar": {
  "mode": "asis"
 },
 "fr/nat": {
  "mode": "asis"
 },
 "fr/sp": {
  "mode": "asis"
 },
 "fr/resistons": {
  "mode": "asis"
 },
 "fr/plib": {
  "mode": "asis"
 },
 "fr/unser": {
  "mode": "asis"
 },
 "fr/pb": {
  "mode": "asis"
 },
 "fr/equinoxe": {
  "mode": "asis"
 },
 "fr/mdp": {
  "mode": "asis"
 },
 "fr/pirate": {
  "mode": "asis"
 },
 "fr/pt": {
  "mode": "asis"
 },
 "fr/revperm": {
  "mode": "asis"
 },
 "fr/pcrf": {
  "mode": "asis"
 },
 "fr/prc": {
  "mode": "asis"
 },
 "fr/prcf": {
  "mode": "asis"
 }
});

// ---- 28 Oct: new Solidarity, Mec Vannin and L'Apres logos ----
Object.assign(window.LOGO_TWEAKS, {"gb/solidarity": {"mode": "asis"}, "im/mv": {"mode": "asis"}, "fr/lapres": {"mode": "asis"}});

// ---- 28 Oct: Portugal to Hungary + new National Alternative Movement logo, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "md/mna": {
  "mode": "asis"
 },
 "pt/pls": {
  "mode": "asis"
 },
 "pt/ppm": {
  "mode": "asis"
 },
 "pt/nc": {
  "mode": "asis"
 },
 "pt/mpt": {
  "mode": "asis"
 },
 "pt/ptp": {
  "mode": "asis"
 },
 "ie/il": {
  "mode": "asis"
 },
 "ie/rsf": {
  "mode": "asis"
 },
 "ie/hda": {
  "mode": "asis"
 },
 "ie/r2c": {
  "mode": "asis"
 },
 "ie/lr": {
  "mode": "asis"
 },
 "ie/wp": {
  "mode": "asis"
 },
 "gb/lpni": {
  "mode": "asis"
 },
 "gb/nild": {
  "mode": "asis"
 },
 "gb/awp": {
  "mode": "asis"
 },
 "gb/aspp": {
  "mode": "asis"
 },
 "gb/pow": {
  "mode": "asis"
 },
 "gb/bdp": {
  "mode": "asis"
 },
 "sm/ad": {
  "mode": "asis"
 },
 "ch/cspow": {
  "mode": "asis"
 },
 "ch/sol": {
  "mode": "asis"
 },
 "ch/csp": {
  "mode": "asis"
 },
 "ch/al": {
  "mode": "asis"
 },
 "ch/alinke": {
  "mode": "asis"
 },
 "ch/sd": {
  "mode": "asis"
 },
 "at/wandel": {
  "mode": "asis"
 },
 "de/lg": {
  "mode": "asis"
 },
 "de/pdh": {
  "mode": "asis"
 },
 "de/bc": {
  "mode": "asis"
 },
 "de/v3": {
  "mode": "asis"
 },
 "de/mw": {
  "mode": "asis"
 },
 "de/heimat": {
  "mode": "asis"
 },
 "de/pdv": {
  "mode": "asis"
 },
 "de/abg": {
  "mode": "asis"
 },
 "nl/co": {
  "mode": "asis"
 },
 "nl/splinter": {
  "mode": "asis"
 },
 "nl/lp": {
  "mode": "asis"
 },
 "is/grn": {
  "mode": "asis"
 },
 "is/vin": {
  "mode": "asis"
 },
 "is/ab": {
  "mode": "asis"
 },
 "dk/nb": {
  "mode": "asis"
 },
 "dk/kd": {
  "mode": "asis"
 },
 "dk/q": {
  "mode": "asis"
 },
 "dk/n": {
  "mode": "asis"
 },
 "dk/sp": {
  "mode": "asis"
 },
 "no/ps": {
  "mode": "asis"
 },
 "no/kyst": {
  "mode": "asis"
 },
 "no/kap": {
  "mode": "asis"
 },
 "se/k": {
  "mode": "asis"
 },
 "se/li": {
  "mode": "asis"
 },
 "se/fi": {
  "mode": "asis"
 },
 "ax/ad": {
  "mode": "asis"
 },
 "fi/kp": {
  "mode": "asis"
 },
 "fi/eop": {
  "mode": "asis"
 },
 "fi/pp": {
  "mode": "asis"
 },
 "fi/skp": {
  "mode": "asis"
 },
 "fi/sml": {
  "mode": "asis"
 },
 "fi/sul": {
  "mode": "asis"
 },
 "fi/ske": {
  "mode": "asis"
 },
 "ee/enl": {
  "mode": "asis"
 },
 "lv/tzv": {
  "mode": "asis"
 },
 "lv/lsp": {
  "mode": "asis"
 },
 "by/razam": {
  "mode": "asis"
 },
 "by/bcd": {
  "mode": "asis"
 },
 "ua/justice": {
  "mode": "asis"
 },
 "ua/kernes": {
  "mode": "asis"
 },
 "ua/apu": {
  "mode": "asis"
 },
 "ua/rukh": {
  "mode": "asis"
 },
 "md/pmm": {
  "mode": "asis"
 },
 "md/prim": {
  "mode": "asis"
 },
 "md/renastere": {
  "mode": "asis"
 },
 "md/pldm": {
  "mode": "asis"
 },
 "md/pl": {
  "mode": "asis"
 },
 "md/alde": {
  "mode": "asis"
 },
 "pl/tak": {
  "mode": "asis"
 },
 "pl/agro": {
  "mode": "asis"
 },
 "pl/pps": {
  "mode": "asis"
 },
 "pl/up": {
  "mode": "asis"
 },
 "pl/ued": {
  "mode": "asis"
 },
 "pl/np": {
  "mode": "asis"
 },
 "pl/mjn": {
  "mode": "asis"
 },
 "pl/ndt": {
  "mode": "asis"
 },
 "pl/mn": {
  "mode": "asis"
 },
 "pl/por": {
  "mode": "asis"
 },
 "pl/lepsza": {
  "mode": "asis"
 },
 "pl/knp": {
  "mode": "asis"
 },
 "pl/sld": {
  "mode": "asis"
 },
 "pl/zmiana": {
  "mode": "asis"
 },
 "pl/korwin": {
  "mode": "asis"
 },
 "pl/wir": {
  "mode": "asis"
 },
 "pl/front": {
  "mode": "asis"
 },
 "pl/lpsp": {
  "mode": "asis"
 },
 "pl/nf": {
  "mode": "asis"
 },
 "pl/rdip": {
  "mode": "asis"
 },
 "cz/trikolora": {
  "mode": "asis"
 },
 "cz/tabor": {
  "mode": "asis"
 },
 "cz/promost": {
  "mode": "asis"
 },
 "cz/nez": {
  "mode": "asis"
 },
 "cz/sdsn": {
  "mode": "asis"
 },
 "cz/hg": {
  "mode": "asis"
 },
 "cz/cnpm": {
  "mode": "asis"
 },
 "cz/sd": {
  "mode": "asis"
 },
 "cz/csns": {
  "mode": "asis"
 },
 "cz/nsd": {
  "mode": "asis"
 },
 "cz/voluntia": {
  "mode": "asis"
 },
 "cz/kc": {
  "mode": "asis"
 },
 "cz/volt": {
  "mode": "asis"
 },
 "sk/zzd": {
  "mode": "asis"
 },
 "sk/mf": {
  "mode": "asis"
 },
 "hu/memo": {
  "mode": "asis"
 }
});

// ---- 29 Oct: Alliance for Democracy and Freedom, Socialist Labour Party, MERA25, your logos ----
Object.assign(window.LOGO_TWEAKS, {"gb/adf": { "mode": "asis" }, "gb/slp": { "mode": "asis" }, "de/mera": { "mode": "asis" }});

// ---- 29 Oct: Slovenia and Croatia + new Pirate Party of Slovenia logo, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "si/pirati": {
  "mode": "asis"
 },
 "si/zzd": {
  "mode": "asis"
 },
 "si/not": {
  "mode": "asis"
 },
 "si/zaupanje": {
  "mode": "asis"
 },
 "si/sg": {
  "mode": "asis"
 },
 "si/resitev": {
  "mode": "asis"
 },
 "hr/hds": {
  "mode": "asis"
 },
 "hr/blok": {
  "mode": "asis"
 },
 "hr/demokrati": {
  "mode": "asis"
 },
 "hr/hl": {
  "mode": "asis"
 },
 "hr/orah": {
  "mode": "asis"
 },
 "hr/nl": {
  "mode": "asis"
 },
 "hr/nsr": {
  "mode": "asis"
 },
 "hr/sd": {
  "mode": "asis"
 }
});

// ---- 29 Oct: Romania to Bulgaria + new Democratic League, Movement for Changes and Vetëvendosje logos, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "me/ldsh": {
  "mode": "asis"
 },
 "me/pzp": {
  "mode": "asis"
 },
 "xk/vv": {
  "mode": "asis"
 },
 "ro/unit": {
  "mode": "asis"
 },
 "ro/gpmn": {
  "mode": "asis"
 },
 "ro/pntcd": {
  "mode": "asis"
 },
 "ro/demos": {
  "mode": "asis"
 },
 "ro/ad": {
  "mode": "asis"
 },
 "ro/pnrr": {
  "mode": "asis"
 },
 "ua/sr": {
  "mode": "asis"
 },
 "hu/szikra": {
  "mode": "asis"
 },
 "lt/kartu": {
  "mode": "asis"
 },
 "cz/budoucnost": {
  "mode": "asis"
 },
 "ba/pokretda": {
  "mode": "asis"
 },
 "ba/hrs": {
  "mode": "asis"
 },
 "ba/pomak": {
  "mode": "asis"
 },
 "ba/sn": {
  "mode": "asis"
 },
 "ba/hss": {
  "mode": "asis"
 },
 "ba/pzp": {
  "mode": "asis"
 },
 "ba/sbb": {
  "mode": "asis"
 },
 "rs/snp": {
  "mode": "asis"
 },
 "rs/spo": {
  "mode": "asis"
 },
 "rs/nova": {
  "mode": "asis"
 },
 "rs/nss": {
  "mode": "asis"
 },
 "rs/sloga": {
  "mode": "asis"
 },
 "rs/narodna": {
  "mode": "asis"
 },
 "rs/ldp": {
  "mode": "asis"
 },
 "rs/djb": {
  "mode": "asis"
 },
 "rs/ssz": {
  "mode": "asis"
 },
 "rs/dveri": {
  "mode": "asis"
 },
 "rs/sds": {
  "mode": "asis"
 },
 "rs/pss": {
  "mode": "asis"
 },
 "rs/srs": {
  "mode": "asis"
 },
 "mt/gharb": {
  "mode": "asis"
 },
 "mt/floriana": {
  "mode": "asis"
 },
 "mt/volt": {
  "mode": "asis"
 },
 "me/pd": {
  "mode": "asis"
 },
 "me/dp": {
  "mode": "asis"
 },
 "me/pcg": {
  "mode": "asis"
 },
 "me/dss": {
  "mode": "asis"
 },
 "me/demos": {
  "mode": "asis"
 },
 "me/lp": {
  "mode": "asis"
 },
 "me/cpj": {
  "mode": "asis"
 },
 "me/nl": {
  "mode": "asis"
 },
 "me/sep": {
  "mode": "asis"
 },
 "me/preokret": {
  "mode": "asis"
 },
 "xk/guxo": {
  "mode": "asis"
 },
 "xk/kdtp": {
  "mode": "asis"
 },
 "xk/alternativa": {
  "mode": "asis"
 },
 "xk/zspo": {
  "mode": "asis"
 },
 "al/d1912": {
  "mode": "asis"
 },
 "al/pks": {
  "mode": "asis"
 },
 "bg/da": {
  "mode": "asis"
 },
 "bg/dsb": {
  "mode": "asis"
 },
 "bg/ataka": {
  "mode": "asis"
 }
});

// ---- 30 Oct: Bulgaria to Kazakhstan + new Solidary Bulgaria, ZNAM and Rebirth Party logos, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "bg/solb": {
  "mode": "asis"
 },
 "mk/znam": {
  "mode": "asis"
 },
 "cy/ydp": {
  "mode": "asis"
 },
 "bg/rusofili": {
  "mode": "asis"
 },
 "bg/bv": {
  "mode": "asis"
 },
 "bg/zd": {
  "mode": "asis"
 },
 "bg/vmro": {
  "mode": "asis"
 },
 "bg/ndsv": {
  "mode": "asis"
 },
 "bg/volt": {
  "mode": "asis"
 },
 "mk/dpsm": {
  "mode": "asis"
 },
 "mk/vmronp": {
  "mode": "asis"
 },
 "mk/dom": {
  "mode": "asis"
 },
 "mk/om": {
  "mode": "asis"
 },
 "mk/grom": {
  "mode": "asis"
 },
 "mk/zhg": {
  "mode": "asis"
 },
 "gr/palmos": {
  "mode": "asis"
 },
 "gr/alpg": {
  "mode": "asis"
 },
 "gr/antarsya": {
  "mode": "asis"
 },
 "gr/esy": {
  "mode": "asis"
 },
 "gr/kkeml": {
  "mode": "asis"
 },
 "gr/dimiourgia": {
  "mode": "asis"
 },
 "gr/dnra": {
  "mode": "asis"
 },
 "gr/mlkke": {
  "mode": "asis"
 },
 "gr/em": {
  "mode": "asis"
 },
 "gr/laos": {
  "mode": "asis"
 },
 "gr/ek": {
  "mode": "asis"
 },
 "cy/dnm": {
  "mode": "asis"
 },
 "cy/animal": {
  "mode": "asis"
 },
 "tr/abp": {
  "mode": "asis"
 },
 "tr/btp": {
  "mode": "asis"
 },
 "tr/hakpar": {
  "mode": "asis"
 },
 "tr/hkp": {
  "mode": "asis"
 },
 "tr/anahtar": {
  "mode": "asis"
 },
 "tr/ysp": {
  "mode": "asis"
 },
 "am/heritage": {
  "mode": "asis"
 },
 "am/oek": {
  "mode": "asis"
 },
 "am/apricot": {
  "mode": "asis"
 },
 "am/ramgavar": {
  "mode": "asis"
 },
 "am/sdhp": {
  "mode": "asis"
 },
 "az/gip": {
  "mode": "asis"
 },
 "az/mmp": {
  "mode": "asis"
 },
 "ge/ftp": {
  "mode": "asis"
 },
 "ge/fsq": {
  "mode": "asis"
 },
 "ge/edg": {
  "mode": "asis"
 },
 "ge/chven": {
  "mode": "asis"
 },
 "ge/ua": {
  "mode": "asis"
 },
 "ge/peda": {
  "mode": "asis"
 },
 "ge/ainar": {
  "mode": "asis"
 },
 "ge/ppa": {
  "mode": "asis"
 },
 "ge/armcom": {
  "mode": "asis"
 },
 "ge/irafarn": {
  "mode": "asis"
 },
 "ge/unityp": {
  "mode": "asis"
 },
 "ru/gp": {
  "mode": "asis"
 },
 "kz/baytaq": {
  "mode": "asis"
 },
 "kz/dck": {
  "mode": "asis"
 }
});

// ---- 30 Oct: Hungarian Workers' Party, Hungarian Solidarity Movement, your logos ----
Object.assign(window.LOGO_TWEAKS, { "hu/munkaspart": { "mode": "asis" }, "hu/szolidaritas": { "mode": "asis" } });

// ---- 31 Oct: Italy to Azerbaijan, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "it/spazio": {
  "mode": "asis"
 },
 "it/tempinuovi": {
  "mode": "asis"
 },
 "be/mcc": {
  "mode": "asis"
 },
 "es/verdesequo": {
  "mode": "asis"
 },
 "es/cxg": {
  "mode": "asis"
 },
 "lv/kpar": {
  "mode": "asis"
 },
 "ge/gpg": {
  "mode": "asis"
 },
 "az/ayp": {
  "mode": "asis"
 }
});

// ---- 31 Oct: Bulgarian Left, Frisian National Party, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "bg/levica": {
  "mode": "asis"
 },
 "nl/fnp": {
  "mode": "asis"
 }
});

// ---- 1 Nov: Jamaica, Dominica, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "jm/jpp": {
  "mode": "asis"
 },
 "jm/uic": {
  "mode": "asis"
 },
 "dm/tud": {
  "mode": "asis"
 },
 "dm/uwp": {
  "mode": "asis"
 }
});

// ---- 3 Nov: The Left (CZ), PNȚ-MM (RO), your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "cz/levice": {
  "mode": "asis"
 },
 "ro/pntmm": {
  "mode": "asis"
 }
});

// ---- 3 Nov: UK to El Salvador, plus new Party of the Greens and UDMR logos, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "gb/coop": {
  "mode": "asis"
 },
 "gb/liberal": {
  "mode": "asis"
 },
 "be/volksliga": {
  "mode": "asis"
 },
 "ca/abadv": {
  "mode": "asis"
 },
 "ca/abcomm": {
  "mode": "asis"
 },
 "ca/absolid": {
  "mode": "asis"
 },
 "ca/bccomm": {
  "mode": "asis"
 },
 "ca/bcchp": {
  "mode": "asis"
 },
 "ca/canwest": {
  "mode": "asis"
 },
 "ca/onpop": {
  "mode": "asis"
 },
 "ca/oncomm": {
  "mode": "asis"
 },
 "ca/onmod": {
  "mode": "asis"
 },
 "ca/oncent": {
  "mode": "asis"
 },
 "ca/onfp": {
  "mode": "asis"
 },
 "ca/snsea": {
  "mode": "asis"
 },
 "ca/nop": {
  "mode": "asis"
 },
 "ca/blocpot": {
  "mode": "asis"
 },
 "ca/equipe": {
  "mode": "asis"
 },
 "ca/pmlq": {
  "mode": "asis"
 },
 "ca/culinaire": {
  "mode": "asis"
 },
 "ca/qccomm": {
  "mode": "asis"
 },
 "ca/ppq": {
  "mode": "asis"
 },
 "ca/cfp": {
  "mode": "asis"
 },
 "ca/appc": {
  "mode": "asis"
 },
 "ca/marijuana": {
  "mode": "asis"
 },
 "ca/centrist": {
  "mode": "asis"
 },
 "us/plabor": {
  "mode": "asis"
 },
 "us/salt": {
  "mode": "asis"
 },
 "us/wwp": {
  "mode": "asis"
 },
 "us/fsp": {
  "mode": "asis"
 },
 "us/afp": {
  "mode": "asis"
 },
 "us/sact": {
  "mode": "asis"
 },
 "us/ustp": {
  "mode": "asis"
 },
 "mx/paz": {
  "mode": "asis"
 },
 "bz/bpf": {
  "mode": "asis"
 },
 "bz/bpp": {
  "mode": "asis"
 },
 "sv/ds": {
  "mode": "asis"
 },
 "sv/pais": {
  "mode": "asis"
 },
 "sv/fps": {
  "mode": "asis"
 },
 "sv/cd": {
  "mode": "asis"
 },
 "sv/ct": {
  "mode": "asis"
 },
 "bg/pz": {
  "mode": "asis"
 },
 "ro/udmr": {
  "mode": "asis"
 }
});

// ---- 30 Nov: South Tyrol to Corsica, and Fine Gael's new logo, your logos ----
Object.assign(window.LOGO_TWEAKS, {
 "it/teamk": {
  "mode": "asis"
 },
 "it/stf": {
  "mode": "asis"
 },
 "it/greensst": {
  "mode": "asis"
 },
 "it/freiheitl": {
  "mode": "asis"
 },
 "it/civicast": {
  "mode": "asis"
 },
 "it/jwa": {
  "mode": "asis"
 },
 "it/widmann": {
  "mode": "asis"
 },
 "it/vita": {
  "mode": "asis"
 },
 "it/freefr": {
  "mode": "asis"
 },
 "it/wirbuerger": {
  "mode": "asis"
 },
 "it/legaaa": {
  "mode": "asis"
 },
 "it/campobase": {
  "mode": "asis"
 },
 "it/patt": {
  "mode": "asis"
 },
 "it/fassa": {
  "mode": "asis"
 },
 "it/civicatn": {
  "mode": "asis"
 },
 "it/ual": {
  "mode": "asis"
 },
 "it/casaaut": {
  "mode": "asis"
 },
 "it/dsp": {
  "mode": "asis"
 },
 "it/alternativa": {
  "mode": "asis"
 },
 "it/unpop": {
  "mode": "asis"
 },
 "it/uv": {
  "mode": "asis"
 },
 "it/rv": {
  "mode": "asis"
 },
 "it/adc": {
  "mode": "asis"
 },
 "it/plauto": {
  "mode": "asis"
 },
 "it/retecivica": {
  "mode": "asis"
 },
 "it/vdaaperta": {
  "mode": "asis"
 },
 "it/vdafutura": {
  "mode": "asis"
 },
 "es/adelante": {
  "mode": "asis"
 },
 "es/porand": {
  "mode": "asis"
 },
 "es/cienxcien": {
  "mode": "asis"
 },
 "es/ipa": {
  "mode": "asis"
 },
 "es/andporsi": {
  "mode": "asis"
 },
 "es/jaenmas": {
  "mode": "asis"
 },
 "fr/femu": {
  "mode": "asis"
 },
 "fr/pnc": {
  "mode": "asis"
 },
 "fr/corslib": {
  "mode": "asis"
 },
 "fr/rinnovu": {
  "mode": "asis"
 },
 "ie/fg": {
  "mode": "asis"
 }
});

// ---- 30 Nov: new Widmann, Autonomists of the Centre, For Andalusia, 100x100 United logos; PNM ----
Object.assign(window.LOGO_TWEAKS, {
 "it/widmann": {
  "mode": "asis"
 },
 "it/adc": {
  "mode": "asis"
 },
 "es/porand": {
  "mode": "asis"
 },
 "es/cienxcien": {
  "mode": "asis"
 },
 "tt/pnm": {
  "mode": "asis"
 }
});

// ---- 2 Dec: first Asian parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "uz/ldp": {
  "mode": "asis"
 },
 "uz/milliy": {
  "mode": "asis"
 },
 "uz/adolat": {
  "mode": "asis"
 },
 "uz/xdp": {
  "mode": "asis"
 },
 "uz/eco": {
  "mode": "asis"
 },
 "kg/mekenchil": {
  "mode": "asis"
 },
 "kg/atazhurt": {
  "mode": "asis"
 },
 "kg/eldik": {
  "mode": "asis"
 },
 "kg/adilet": {
  "mode": "asis"
 },
 "kg/yntymak": {
  "mode": "asis"
 },
 "kg/veterans": {
  "mode": "asis"
 },
 "kg/alliance": {
  "mode": "asis"
 },
 "kg/atajurt": {
  "mode": "asis"
 },
 "kg/iyman": {
  "mode": "asis"
 },
 "kg/sd": {
  "mode": "asis"
 },
 "tm/tdp": {
  "mode": "asis"
 },
 "tm/agrarian": {
  "mode": "asis"
 },
 "tm/tstp": {
  "mode": "asis"
 },
 "tm/rpt": {
  "mode": "asis"
 },
 "tj/pdpt": {
  "mode": "asis"
 },
 "tj/agrarian": {
  "mode": "asis"
 },
 "tj/pert": {
  "mode": "asis"
 },
 "tj/dpt": {
  "mode": "asis"
 },
 "tj/spt": {
  "mode": "asis"
 },
 "tj/cpt": {
  "mode": "asis"
 },
 "tj/sdpt": {
  "mode": "asis"
 },
 "af/taliban": {
  "mode": "asis"
 },
 "af/watan": {
  "mode": "asis"
 },
 "af/nupa": {
  "mode": "asis"
 },
 "af/spa": {
  "mode": "asis"
 },
 "af/hig": {
  "mode": "asis"
 },
 "af/hik": {
  "mode": "asis"
 },
 "af/rpa": {
  "mode": "asis"
 },
 "af/jamiat": {
  "mode": "asis"
 },
 "af/junbish": {
  "mode": "asis"
 },
 "af/alo": {
  "mode": "asis"
 },
 "af/green": {
  "mode": "asis"
 },
 "af/nspa": {
  "mode": "asis"
 },
 "af/hezbollah": {
  "mode": "asis"
 },
 "pk/pmln": {
  "mode": "asis"
 },
 "pk/pti": {
  "mode": "asis"
 },
 "pk/ppp": {
  "mode": "asis"
 },
 "pk/juif": {
  "mode": "asis"
 },
 "pk/pmlq": {
  "mode": "asis"
 },
 "pk/ipp": {
  "mode": "asis"
 },
 "pk/pmlz": {
  "mode": "asis"
 },
 "pk/sic": {
  "mode": "asis"
 },
 "pk/mwm": {
  "mode": "asis"
 },
 "pk/tlp": {
  "mode": "asis"
 },
 "pk/ji": {
  "mode": "asis"
 },
 "pk/anp": {
  "mode": "asis"
 },
 "pk/pmml": {
  "mode": "asis"
 },
 "pk/rahehaq": {
  "mode": "asis"
 },
 "pk/ptip": {
  "mode": "asis"
 },
 "pk/awaam": {
  "mode": "asis"
 },
 "pk/aml": {
  "mode": "asis"
 },
 "pk/awp": {
  "mode": "asis"
 },
 "pk/hkp": {
  "mode": "asis"
 },
 "pk/mjah": {
  "mode": "asis"
 },
 "mn/mpp": {
  "mode": "asis"
 },
 "mn/dp": {
  "mode": "asis"
 },
 "mn/hun": {
  "mode": "asis"
 },
 "mn/natco": {
  "mode": "asis"
 },
 "mn/cwgp": {
  "mode": "asis"
 },
 "mn/cmp": {
  "mode": "asis"
 },
 "mn/cup": {
  "mode": "asis"
 },
 "mn/tr": {
  "mode": "asis"
 },
 "mn/mtup": {
  "mode": "asis"
 },
 "mn/new": {
  "mode": "asis"
 },
 "mn/rp": {
  "mode": "asis"
 },
 "cn/ccp": {
  "mode": "asis"
 },
 "cn/rcck": {
  "mode": "asis"
 },
 "cn/cdl": {
  "mode": "asis"
 },
 "cn/cndca": {
  "mode": "asis"
 },
 "cn/capd": {
  "mode": "asis"
 },
 "cn/cpwdp": {
  "mode": "asis"
 },
 "cn/zhigong": {
  "mode": "asis"
 },
 "cn/jiusan": {
  "mode": "asis"
 },
 "cn/tdsl": {
  "mode": "asis"
 },
 "cn/dpc": {
  "mode": "asis"
 },
 "cn/mcpc": {
  "mode": "asis"
 },
 "cn/snp": {
  "mode": "asis"
 },
 "kp/wpk": {
  "mode": "asis"
 },
 "kp/ksdp": {
  "mode": "asis"
 },
 "kp/chongu": {
  "mode": "asis"
 },
 "kp/freejoseon": {
  "mode": "asis"
 },
 "kp/nkfc": {
  "mode": "asis"
 },
 "kp/ffnk": {
  "mode": "asis"
 },
 "kp/nkplf": {
  "mode": "asis"
 },
 "kr/dpk": {
  "mode": "asis"
 },
 "kr/ppp": {
  "mode": "asis"
 },
 "kr/rkp": {
  "mode": "asis"
 },
 "kr/progressive": {
  "mode": "asis"
 },
 "kr/reform": {
  "mode": "asis"
 },
 "kr/bip": {
  "mode": "asis"
 },
 "kr/sdp": {
  "mode": "asis"
 },
 "kr/justice": {
  "mode": "asis"
 },
 "kr/odp": {
  "mode": "asis"
 },
 "kr/lup": {
  "mode": "asis"
 },
 "kr/green": {
  "mode": "asis"
 }
});

// ---- 3 Dec: East Asian parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "kr/nfdp": {
  "mode": "asis"
 },
 "kr/pinetree": {
  "mode": "asis"
 },
 "kr/nrp": {
  "mode": "asis"
 },
 "kr/saenuri": {
  "mode": "asis"
 },
 "kr/ldp": {
  "mode": "asis"
 },
 "kr/christian": {
  "mode": "asis"
 },
 "kr/gnup": {
  "mode": "asis"
 },
 "kr/orp": {
  "mode": "asis"
 },
 "kr/gkp": {
  "mode": "asis"
 },
 "kr/women": {
  "mode": "asis"
 },
 "kr/cip": {
  "mode": "asis"
 },
 "kr/labor": {
  "mode": "asis"
 },
 "jp/ldp": {
  "mode": "asis"
 },
 "jp/drp": {
  "mode": "asis"
 },
 "jp/komeito": {
  "mode": "asis"
 },
 "jp/dpfp": {
  "mode": "asis"
 },
 "jp/ishin": {
  "mode": "asis"
 },
 "jp/sanseito": {
  "mode": "asis"
 },
 "jp/mirai": {
  "mode": "asis"
 },
 "jp/jcp": {
  "mode": "asis"
 },
 "jp/life": {
  "mode": "asis"
 },
 "jp/cpj": {
  "mode": "asis"
 },
 "jp/genzei": {
  "mode": "asis"
 },
 "jp/sdp": {
  "mode": "asis"
 },
 "jp/nsp": {
  "mode": "asis"
 },
 "jp/greens": {
  "mode": "asis"
 },
 "jp/hrp": {
  "mode": "asis"
 },
 "jp/tomin": {
  "mode": "asis"
 },
 "jp/net": {
  "mode": "asis"
 },
 "jp/osmp": {
  "mode": "asis"
 },
 "tw/dpp": {
  "mode": "asis"
 },
 "tw/kmt": {
  "mode": "asis"
 },
 "tw/tpp": {
  "mode": "asis"
 },
 "tw/npp": {
  "mode": "asis"
 },
 "tw/obasang": {
  "mode": "asis"
 },
 "tw/green": {
  "mode": "asis"
 },
 "tw/tsp": {
  "mode": "asis"
 },
 "tw/sdp": {
  "mode": "asis"
 },
 "tw/pfp": {
  "mode": "asis"
 },
 "tw/sor": {
  "mode": "asis"
 },
 "tw/tsu": {
  "mode": "asis"
 },
 "tw/newparty": {
  "mode": "asis"
 },
 "tw/jrp": {
  "mode": "asis"
 },
 "tw/iisw": {
  "mode": "asis"
 },
 "tw/cupp": {
  "mode": "asis"
 },
 "tw/formosa": {
  "mode": "asis"
 },
 "tw/npsu": {
  "mode": "asis"
 },
 "tw/zsm": {
  "mode": "asis"
 },
 "tw/pdp": {
  "mode": "asis"
 },
 "cn/impp": {
  "mode": "asis"
 },
 "cn/smc": {
  "mode": "asis"
 },
 "cn/etge": {
  "mode": "asis"
 },
 "cn/tip": {
  "mode": "asis"
 },
 "cn/ndpt": {
  "mode": "asis"
 },
 "cn/ppt": {
  "mode": "asis"
 },
 "hk/dab": {
  "mode": "asis"
 },
 "hk/bpa": {
  "mode": "asis"
 },
 "hk/ftu": {
  "mode": "asis"
 },
 "hk/liberal": {
  "mode": "asis"
 },
 "hk/hkfew": {
  "mode": "asis"
 },
 "hk/npp": {
  "mode": "asis"
 },
 "hk/kwnd": {
  "mode": "asis"
 },
 "hk/flu": {
  "mode": "asis"
 },
 "hk/roundtable": {
  "mode": "asis"
 },
 "hk/pp": {
  "mode": "asis"
 },
 "hk/ps": {
  "mode": "asis"
 },
 "hk/ntas": {
  "mode": "asis"
 },
 "hk/tuc": {
  "mode": "asis"
 },
 "hk/adpl": {
  "mode": "asis"
 },
 "hk/cra": {
  "mode": "asis"
 },
 "hk/civic": {
  "mode": "asis"
 },
 "hk/labour": {
  "mode": "asis"
 },
 "hk/nwsc": {
  "mode": "asis"
 },
 "hk/ncf": {
  "mode": "asis"
 },
 "hk/nphk": {
  "mode": "asis"
 },
 "hk/pod": {
  "mode": "asis"
 },
 "hk/pc": {
  "mode": "asis"
 },
 "hk/third": {
  "mode": "asis"
 },
 "mo/ucam": {
  "mode": "asis"
 },
 "mo/newhope": {
  "mode": "asis"
 },
 "mo/ugamm": {
  "mode": "asis"
 },
 "mo/faom": {
  "mode": "asis"
 },
 "mo/umg": {
  "mode": "asis"
 },
 "mo/women": {
  "mode": "asis"
 }
});

// ---- 3 Dec: Southeast Asian parties' logos, Osaka Ishin and Taiwan Labor (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "jp/oishin": {
  "mode": "asis"
 },
 "tw/labor": {
  "mode": "asis"
 },
 "vn/cpv": {
  "mode": "asis"
 },
 "vn/viettan": {
  "mode": "asis"
 },
 "vn/vnqdd": {
  "mode": "asis"
 },
 "vn/daiviet": {
  "mode": "asis"
 },
 "la/lprp": {
  "mode": "asis"
 },
 "kh/cpp": {
  "mode": "asis"
 },
 "kh/funcinpec": {
  "mode": "asis"
 },
 "kh/kwp": {
  "mode": "asis"
 },
 "kh/cyp": {
  "mode": "asis"
 },
 "kh/candlelight": {
  "mode": "asis"
 },
 "kh/knup": {
  "mode": "asis"
 },
 "kh/gdp": {
  "mode": "asis"
 },
 "kh/kampucheaniyum": {
  "mode": "asis"
 },
 "kh/beehive": {
  "mode": "asis"
 },
 "kh/dharmacracy": {
  "mode": "asis"
 },
 "kh/cipdp": {
  "mode": "asis"
 },
 "kh/kapp": {
  "mode": "asis"
 },
 "th/bjt": {
  "mode": "asis"
 },
 "th/pp": {
  "mode": "asis"
 },
 "th/pt": {
  "mode": "asis"
 },
 "th/klatham": {
  "mode": "asis"
 },
 "th/dem": {
  "mode": "asis"
 }
});

// ---- 4 Dec: South and Southeast Asian parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "th/trp": {
  "mode": "asis"
 },
 "th/pprp": {
  "mode": "asis"
 },
 "th/prachachat": {
  "mode": "asis"
 },
 "th/economic": {
  "mode": "asis"
 },
 "th/tst": {
  "mode": "asis"
 },
 "th/utn": {
  "mode": "asis"
 },
 "th/newparty": {
  "mode": "asis"
 },
 "th/nap": {
  "mode": "asis"
 },
 "th/ndp": {
  "mode": "asis"
 },
 "th/nop": {
  "mode": "asis"
 },
 "th/pct": {
  "mode": "asis"
 },
 "th/mitimai": {
  "mode": "asis"
 },
 "th/rjt": {
  "mode": "asis"
 },
 "th/tsth": {
  "mode": "asis"
 },
 "th/tlp": {
  "mode": "asis"
 },
 "th/thaipakdee": {
  "mode": "asis"
 },
 "th/movement": {
  "mode": "asis"
 },
 "th/tkm": {
  "mode": "asis"
 },
 "th/npd": {
  "mode": "asis"
 },
 "bn/ndp": {
  "mode": "asis"
 },
 "np/rsp": {
  "mode": "asis"
 },
 "np/nc": {
  "mode": "asis"
 },
 "np/uml": {
  "mode": "asis"
 },
 "np/ncp": {
  "mode": "asis"
 },
 "np/ssp": {
  "mode": "asis"
 },
 "np/rpp": {
  "mode": "asis"
 },
 "np/pspn": {
  "mode": "asis"
 },
 "np/rjm": {
  "mode": "asis"
 },
 "np/psp": {
  "mode": "asis"
 },
 "np/janamat": {
  "mode": "asis"
 },
 "np/nwpp": {
  "mode": "asis"
 },
 "np/dbp": {
  "mode": "asis"
 },
 "np/plp": {
  "mode": "asis"
 },
 "bt/pdp": {
  "mode": "asis"
 },
 "bt/btp": {
  "mode": "asis"
 },
 "bt/dpt": {
  "mode": "asis"
 },
 "bt/dnt": {
  "mode": "asis"
 },
 "bt/dtt": {
  "mode": "asis"
 },
 "mv/pnc": {
  "mode": "asis"
 },
 "mv/mdp": {
  "mode": "asis"
 },
 "mv/mda": {
  "mode": "asis"
 },
 "mv/jp": {
  "mode": "asis"
 },
 "mv/mnp": {
  "mode": "asis"
 },
 "mv/democrats": {
  "mode": "asis"
 },
 "mv/adhaalath": {
  "mode": "asis"
 },
 "mv/pnf": {
  "mode": "asis"
 },
 "mm/usdp": {
  "mode": "asis"
 },
 "mm/tatmadaw": {
  "mode": "asis"
 },
 "mm/nup": {
  "mode": "asis"
 },
 "mm/pp": {
  "mode": "asis"
 },
 "mm/ppp": {
  "mode": "asis"
 },
 "mm/mfdp": {
  "mode": "asis"
 },
 "mm/nld": {
  "mode": "asis"
 },
 "sg/pap": {
  "mode": "asis"
 },
 "sg/wp": {
  "mode": "asis"
 },
 "sg/psp": {
  "mode": "asis"
 },
 "sg/rdu": {
  "mode": "asis"
 },
 "sg/par": {
  "mode": "asis"
 },
 "sg/sda": {
  "mode": "asis"
 },
 "sg/spp": {
  "mode": "asis"
 },
 "sg/sup": {
  "mode": "asis"
 },
 "sg/ppp": {
  "mode": "asis"
 },
 "sg/nsp": {
  "mode": "asis"
 },
 "sg/mvp": {
  "mode": "asis"
 },
 "tl/cnrt": {
  "mode": "asis"
 },
 "tl/fretilin": {
  "mode": "asis"
 },
 "tl/pd": {
  "mode": "asis"
 },
 "tl/khunto": {
  "mode": "asis"
 },
 "tl/plp": {
  "mode": "asis"
 },
 "tl/pvt": {
  "mode": "asis"
 },
 "tl/pudd": {
  "mode": "asis"
 },
 "tl/casdt": {
  "mode": "asis"
 },
 "tl/pst": {
  "mode": "asis"
 },
 "tl/pr": {
  "mode": "asis"
 },
 "id/pdip": {
  "mode": "asis"
 },
 "id/golkar": {
  "mode": "asis"
 },
 "id/gerindra": {
  "mode": "asis"
 },
 "id/nasdem": {
  "mode": "asis"
 },
 "id/pkb": {
  "mode": "asis"
 },
 "id/pks": {
  "mode": "asis"
 },
 "id/pan": {
  "mode": "asis"
 },
 "id/demokrat": {
  "mode": "asis"
 },
 "id/ppp": {
  "mode": "asis"
 },
 "id/psi": {
  "mode": "asis"
 },
 "id/perindo": {
  "mode": "asis"
 },
 "id/gelora": {
  "mode": "asis"
 },
 "id/hanura": {
  "mode": "asis"
 },
 "id/buruh": {
  "mode": "asis"
 },
 "id/pbb": {
  "mode": "asis"
 },
 "id/garuda": {
  "mode": "asis"
 },
 "id/pkn": {
  "mode": "asis"
 },
 "id/aceh": {
  "mode": "asis"
 },
 "id/pas": {
  "mode": "asis"
 },
 "id/pna": {
  "mode": "asis"
 },
 "id/pda": {
  "mode": "asis"
 },
 "id/sira": {
  "mode": "asis"
 }
});

// ---- 8 Dec: Bangladesh and Sri Lanka parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "bd/bnp": {
  "mode": "asis"
 },
 "bd/jamaat": {
  "mode": "asis"
 },
 "bd/ncp": {
  "mode": "asis"
 },
 "bd/bkm": {
  "mode": "asis"
 },
 "bd/bjp": {
  "mode": "asis"
 },
 "bd/gsa": {
  "mode": "asis"
 },
 "bd/gop": {
  "mode": "asis"
 },
 "bd/jagpa": {
  "mode": "asis"
 },
 "bd/iab": {
  "mode": "asis"
 },
 "bd/km": {
  "mode": "asis"
 },
 "bd/ndm": {
  "mode": "asis"
 },
 "bd/npp": {
  "mode": "asis"
 },
 "bd/rwpb": {
  "mode": "asis"
 },
 "bd/jui": {
  "mode": "asis"
 },
 "bd/abp": {
  "mode": "asis"
 },
 "bd/labour": {
  "mode": "asis"
 },
 "bd/bka": {
  "mode": "asis"
 },
 "bd/ldp": {
  "mode": "asis"
 },
 "bd/nizam": {
  "mode": "asis"
 },
 "bd/bdp": {
  "mode": "asis"
 },
 "bd/cpb": {
  "mode": "asis"
 },
 "bd/spb": {
  "mode": "asis"
 },
 "bd/spbm": {
  "mode": "asis"
 },
 "bd/bjsd": {
  "mode": "asis"
 },
 "bd/ganofront": {
  "mode": "asis"
 },
 "bd/jpe": {
  "mode": "asis"
 },
 "bd/bsm": {
  "mode": "asis"
 },
 "bd/bml": {
  "mode": "asis"
 },
 "bd/jpm": {
  "mode": "asis"
 },
 "bd/bif": {
  "mode": "asis"
 },
 "bd/supreme": {
  "mode": "asis"
 },
 "bd/ifb": {
  "mode": "asis"
 },
 "bd/zaker": {
  "mode": "asis"
 },
 "bd/insaniyat": {
  "mode": "asis"
 },
 "bd/jsdrab": {
  "mode": "asis"
 },
 "bd/ganoforum": {
  "mode": "asis"
 },
 "bd/ksjl": {
  "mode": "asis"
 },
 "bd/ganatantri": {
  "mode": "asis"
 },
 "bd/napm": {
  "mode": "asis"
 },
 "bd/wpb": {
  "mode": "asis"
 },
 "bd/bikalpa": {
  "mode": "asis"
 },
 "bd/jsd": {
  "mode": "asis"
 },
 "bd/pcjss": {
  "mode": "asis"
 },
 "bd/updf": {
  "mode": "asis"
 },
 "lk/npp": {
  "mode": "asis"
 },
 "lk/sjb": {
  "mode": "asis"
 },
 "lk/ndf": {
  "mode": "asis"
 },
 "lk/slpp": {
  "mode": "asis"
 },
 "lk/sb": {
  "mode": "asis"
 },
 "lk/unp": {
  "mode": "asis"
 },
 "lk/acmc": {
  "mode": "asis"
 },
 "lk/sllp": {
  "mode": "asis"
 },
 "lk/slfp": {
  "mode": "asis"
 },
 "lk/pufa": {
  "mode": "asis"
 },
 "lk/mjp": {
  "mode": "asis"
 },
 "lk/urf": {
  "mode": "asis"
 },
 "lk/psa": {
  "mode": "asis"
 },
 "lk/nc": {
  "mode": "asis"
 },
 "lk/jnp": {
  "mode": "asis"
 },
 "lk/pa": {
  "mode": "asis"
 },
 "lk/cpsl": {
  "mode": "asis"
 },
 "lk/itak": {
  "mode": "asis"
 },
 "lk/dtna": {
  "mode": "asis"
 },
 "lk/tnpf": {
  "mode": "asis"
 },
 "lk/tpa": {
  "mode": "asis"
 },
 "lk/cwc": {
  "mode": "asis"
 },
 "lk/telo": {
  "mode": "asis"
 },
 "lk/actc": {
  "mode": "asis"
 },
 "lk/epdp": {
  "mode": "asis"
 },
 "lk/slmc": {
  "mode": "asis"
 },
 "lk/tmvp": {
  "mode": "asis"
 }
});

// ---- 13 Dec: Indian parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "in/jknc": {
  "mode": "asis"
 },
 "in/jkpdp": {
  "mode": "asis"
 },
 "in/aip": {
  "mode": "asis"
 },
 "in/jkpc": {
  "mode": "asis"
 },
 "in/apni": {
  "mode": "asis"
 },
 "in/sad": {
  "mode": "asis"
 },
 "in/adwpd": {
  "mode": "asis"
 },
 "in/sada": {
  "mode": "asis"
 },
 "in/inld": {
  "mode": "asis"
 },
 "in/jjp": {
  "mode": "asis"
 },
 "in/ads": {
  "mode": "asis"
 },
 "in/rld": {
  "mode": "asis"
 },
 "in/sbsp": {
  "mode": "asis"
 },
 "in/nishad": {
  "mode": "asis"
 },
 "in/jdl": {
  "mode": "asis"
 },
 "in/hams": {
  "mode": "asis"
 },
 "in/rlm": {
  "mode": "asis"
 },
 "in/iip": {
  "mode": "asis"
 },
 "in/jsp": {
  "mode": "asis"
 },
 "in/vip": {
  "mode": "asis"
 },
 "in/skm": {
  "mode": "asis"
 },
 "in/sdf": {
  "mode": "asis"
 },
 "in/caps": {
  "mode": "asis"
 },
 "in/ppa": {
  "mode": "asis"
 },
 "in/npf": {
  "mode": "asis"
 },
 "in/kpa": {
  "mode": "asis"
 },
 "in/zpm": {
  "mode": "asis"
 },
 "in/mnf": {
  "mode": "asis"
 },
 "in/tmp": {
  "mode": "asis"
 },
 "in/ipft": {
  "mode": "asis"
 },
 "in/hspdp": {
  "mode": "asis"
 },
 "in/vpp": {
  "mode": "asis"
 },
 "in/udp": {
  "mode": "asis"
 },
 "in/agp": {
  "mode": "asis"
 },
 "in/bpf": {
  "mode": "asis"
 },
 "in/aiudf": {
  "mode": "asis"
 },
 "in/raijor": {
  "mode": "asis"
 },
 "in/dtc": {
  "mode": "asis"
 },
 "in/aisf": {
  "mode": "asis"
 },
 "in/ajup": {
  "mode": "asis"
 },
 "in/bgpm": {
  "mode": "asis"
 },
 "in/jmm": {
  "mode": "asis"
 },
 "in/ajsu": {
  "mode": "asis"
 },
 "in/jlkm": {
  "mode": "asis"
 },
 "in/bjd": {
  "mode": "asis"
 },
 "in/shs": {
  "mode": "asis"
 },
 "in/ssubt": {
  "mode": "asis"
 },
 "in/rsp": {
  "mode": "asis"
 },
 "in/pwpi": {
  "mode": "asis"
 },
 "in/mgp": {
  "mode": "asis"
 },
 "in/gfp": {
  "mode": "asis"
 },
 "in/rgp": {
  "mode": "asis"
 },
 "in/brs": {
  "mode": "asis"
 },
 "in/tdp": {
  "mode": "asis"
 },
 "in/ysrcp": {
  "mode": "asis"
 },
 "in/jds": {
  "mode": "asis"
 },
 "in/tvk": {
  "mode": "asis"
 },
 "in/vck": {
  "mode": "asis"
 },
 "in/dmdk": {
  "mode": "asis"
 },
 "in/pmk": {
  "mode": "asis"
 },
 "in/ainrc": {
  "mode": "asis"
 },
 "in/ljk": {
  "mode": "asis"
 },
 "in/kc": {
  "mode": "asis"
 },
 "in/cmp": {
  "mode": "asis"
 },
 "in/rmpi": {
  "mode": "asis"
 },
 "in/kdp": {
  "mode": "asis"
 },
 "in/isjd": {
  "mode": "asis"
 },
 "in/inl": {
  "mode": "asis"
 },
 "in/congs": {
  "mode": "asis"
 },
 "in/kcb": {
  "mode": "asis"
 },
 "in/rspl": {
  "mode": "asis"
 },
 "in/bdjs": {
  "mode": "asis"
 },
 "in/t20": {
  "mode": "asis"
 },
 "in/bjp": {
  "mode": "asis"
 },
 "in/inc": {
  "mode": "asis"
 },
 "in/cpim": {
  "mode": "asis"
 },
 "in/cpimll": {
  "mode": "asis"
 },
 "in/aap": {
  "mode": "asis"
 },
 "in/bsp": {
  "mode": "asis"
 },
 "in/npp": {
  "mode": "asis"
 },
 "in/aitc": {
  "mode": "asis"
 },
 "in/cpi": {
  "mode": "asis"
 },
 "in/jdu": {
  "mode": "asis"
 },
 "in/ncp": {
  "mode": "asis"
 },
 "in/aiadmk": {
  "mode": "asis"
 },
 "in/dmk": {
  "mode": "asis"
 },
 "in/ljprv": {
  "mode": "asis"
 },
 "in/ncpsp": {
  "mode": "asis"
 },
 "in/rjd": {
  "mode": "asis"
 },
 "in/aimim": {
  "mode": "asis"
 },
 "in/sp": {
  "mode": "asis"
 }
});

// ---- 14 Dec: Philippine and Malaysian parties' logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "ph/lakas": {
  "mode": "keep"
 },
 "ph/nup": {
  "mode": "keep"
 },
 "ph/pfp": {
  "mode": "keep"
 },
 "ph/npc": {
  "mode": "keep"
 },
 "ph/np": {
  "mode": "keep"
 },
 "ph/lp": {
  "mode": "keep"
 },
 "ph/htl": {
  "mode": "keep"
 },
 "ph/onecebu": {
  "mode": "keep"
 },
 "ph/cdp": {
  "mode": "keep"
 },
 "ph/ldp": {
  "mode": "keep"
 },
 "ph/pdp": {
  "mode": "keep"
 },
 "ph/akbayan": {
  "mode": "keep"
 },
 "ph/knp": {
  "mode": "keep"
 },
 "ph/pmp": {
  "mode": "keep"
 },
 "ph/aksyon": {
  "mode": "keep"
 },
 "ph/prp": {
  "mode": "keep"
 },
 "ph/una": {
  "mode": "keep"
 },
 "ph/fourps": {
  "mode": "keep"
 },
 "ph/tingog": {
  "mode": "keep"
 },
 "ph/actcis": {
  "mode": "keep"
 },
 "ph/akobicol": {
  "mode": "keep"
 },
 "ph/dpp": {
  "mode": "keep"
 },
 "ph/pdsp": {
  "mode": "keep"
 },
 "ph/plm": {
  "mode": "keep"
 },
 "ph/polphil": {
  "mode": "keep"
 },
 "ph/promdi": {
  "mode": "keep"
 },
 "ph/bfp": {
  "mode": "keep"
 },
 "ph/ubjp": {
  "mode": "keep"
 },
 "ph/bgc": {
  "mode": "keep"
 },
 "ph/siap": {
  "mode": "keep"
 },
 "ph/pbp": {
  "mode": "keep"
 },
 "ph/rdp": {
  "mode": "keep"
 },
 "ph/aimd": {
  "mode": "keep"
 },
 "ph/bpp": {
  "mode": "keep"
 },
 "ph/bapa": {
  "mode": "keep"
 },
 "ph/best": {
  "mode": "keep"
 },
 "ph/mahardika": {
  "mode": "keep"
 },
 "ph/abot": {
  "mode": "keep"
 },
 "ph/pcmp": {
  "mode": "keep"
 },
 "ph/isama": {
  "mode": "keep"
 },
 "ph/bangon": {
  "mode": "keep"
 },
 "ph/csp": {
  "mode": "keep"
 },
 "my/dap": {
  "mode": "keep"
 },
 "my/pas": {
  "mode": "keep"
 },
 "my/pkr": {
  "mode": "keep"
 },
 "my/umno": {
  "mode": "keep"
 },
 "my/bersatu": {
  "mode": "keep"
 },
 "my/amanah": {
  "mode": "keep"
 },
 "my/pvn": {
  "mode": "keep"
 },
 "my/warisan": {
  "mode": "keep"
 },
 "my/mca": {
  "mode": "keep"
 },
 "my/pbm": {
  "mode": "keep"
 },
 "my/muda": {
  "mode": "keep"
 },
 "my/gerakan": {
  "mode": "keep"
 },
 "my/kimma": {
  "mode": "keep"
 },
 "my/mmsp": {
  "mode": "keep"
 },
 "my/pcm": {
  "mode": "keep"
 },
 "my/pejuang": {
  "mode": "keep"
 },
 "my/putra": {
  "mode": "keep"
 },
 "my/berjasa": {
  "mode": "keep"
 },
 "my/iman": {
  "mode": "keep"
 },
 "my/prm": {
  "mode": "keep"
 },
 "my/psm": {
  "mode": "keep"
 },
 "my/pbb": {
  "mode": "keep"
 },
 "my/supp": {
  "mode": "keep"
 },
 "my/prs": {
  "mode": "keep"
 },
 "my/pdp": {
  "mode": "keep"
 },
 "my/pbdsb": {
  "mode": "keep"
 },
 "my/pbk": {
  "mode": "keep"
 },
 "my/grs": {
  "mode": "keep"
 },
 "my/pbs": {
  "mode": "keep"
 },
 "my/upko": {
  "mode": "keep"
 },
 "my/star": {
  "mode": "keep"
 },
 "my/ldp": {
  "mode": "keep"
 },
 "my/pbrs": {
  "mode": "keep"
 },
 "my/kdm": {
  "mode": "keep"
 },
 "my/usno": {
  "mode": "keep"
 },
 "my/pcs": {
  "mode": "keep"
 },
 "my/phrs": {
  "mode": "keep"
 }
});

// ---- 14 Dec: every Asia-map logo shown exactly as supplied (no recolouring) ----
Object.assign(window.LOGO_TWEAKS, {"uz/ldp":{"mode":"keep"},"uz/milliy":{"mode":"keep"},"uz/adolat":{"mode":"keep"},"uz/xdp":{"mode":"keep"},"uz/eco":{"mode":"keep"},"kg/mekenchil":{"mode":"keep"},"kg/atazhurt":{"mode":"keep"},"kg/eldik":{"mode":"keep"},"kg/adilet":{"mode":"keep"},"kg/yntymak":{"mode":"keep"},"kg/veterans":{"mode":"keep"},"kg/alliance":{"mode":"keep"},"kg/atajurt":{"mode":"keep"},"kg/iyman":{"mode":"keep"},"kg/sd":{"mode":"keep"},"tm/tdp":{"mode":"keep"},"tm/agrarian":{"mode":"keep"},"tm/tstp":{"mode":"keep"},"tm/rpt":{"mode":"keep"},"tj/pdpt":{"mode":"keep"},"tj/agrarian":{"mode":"keep"},"tj/pert":{"mode":"keep"},"tj/dpt":{"mode":"keep"},"tj/spt":{"mode":"keep"},"tj/cpt":{"mode":"keep"},"tj/sdpt":{"mode":"keep"},"af/taliban":{"mode":"keep"},"af/watan":{"mode":"keep"},"af/nupa":{"mode":"keep"},"af/spa":{"mode":"keep"},"af/hig":{"mode":"keep"},"af/hik":{"mode":"keep"},"af/rpa":{"mode":"keep"},"af/jamiat":{"mode":"keep"},"af/junbish":{"mode":"keep"},"af/alo":{"mode":"keep"},"af/green":{"mode":"keep"},"af/nspa":{"mode":"keep"},"af/hezbollah":{"mode":"keep"},"pk/pmln":{"mode":"keep"},"pk/pti":{"mode":"keep"},"pk/ppp":{"mode":"keep"},"pk/juif":{"mode":"keep"},"pk/pmlq":{"mode":"keep"},"pk/ipp":{"mode":"keep"},"pk/pmlz":{"mode":"keep"},"pk/sic":{"mode":"keep"},"pk/mwm":{"mode":"keep"},"pk/tlp":{"mode":"keep"},"pk/ji":{"mode":"keep"},"pk/anp":{"mode":"keep"},"pk/pmml":{"mode":"keep"},"pk/rahehaq":{"mode":"keep"},"pk/ptip":{"mode":"keep"},"pk/awaam":{"mode":"keep"},"pk/aml":{"mode":"keep"},"pk/awp":{"mode":"keep"},"pk/hkp":{"mode":"keep"},"pk/mjah":{"mode":"keep"},"mn/mpp":{"mode":"keep"},"mn/dp":{"mode":"keep"},"mn/hun":{"mode":"keep"},"mn/natco":{"mode":"keep"},"mn/cwgp":{"mode":"keep"},"mn/cmp":{"mode":"keep"},"mn/cup":{"mode":"keep"},"mn/tr":{"mode":"keep"},"mn/mtup":{"mode":"keep"},"mn/new":{"mode":"keep"},"mn/rp":{"mode":"keep"},"cn/ccp":{"mode":"keep"},"cn/rcck":{"mode":"keep"},"cn/cdl":{"mode":"keep"},"cn/cndca":{"mode":"keep"},"cn/capd":{"mode":"keep"},"cn/cpwdp":{"mode":"keep"},"cn/zhigong":{"mode":"keep"},"cn/jiusan":{"mode":"keep"},"cn/tdsl":{"mode":"keep"},"cn/dpc":{"mode":"keep"},"cn/mcpc":{"mode":"keep"},"cn/snp":{"mode":"keep"},"kp/wpk":{"mode":"keep"},"kp/ksdp":{"mode":"keep"},"kp/chongu":{"mode":"keep"},"kp/freejoseon":{"mode":"keep"},"kp/nkfc":{"mode":"keep"},"kp/ffnk":{"mode":"keep"},"kp/nkplf":{"mode":"keep"},"kr/dpk":{"mode":"keep"},"kr/ppp":{"mode":"keep"},"kr/rkp":{"mode":"keep"},"kr/progressive":{"mode":"keep"},"kr/reform":{"mode":"keep"},"kr/bip":{"mode":"keep"},"kr/sdp":{"mode":"keep"},"kr/justice":{"mode":"keep"},"kr/odp":{"mode":"keep"},"kr/lup":{"mode":"keep"},"kr/green":{"mode":"keep"},"kr/nfdp":{"mode":"keep"},"kr/pinetree":{"mode":"keep"},"kr/nrp":{"mode":"keep"},"kr/saenuri":{"mode":"keep"},"kr/ldp":{"mode":"keep"},"kr/christian":{"mode":"keep"},"kr/gnup":{"mode":"keep"},"kr/orp":{"mode":"keep"},"kr/gkp":{"mode":"keep"},"kr/women":{"mode":"keep"},"kr/cip":{"mode":"keep"},"kr/labor":{"mode":"keep"},"jp/ldp":{"mode":"keep"},"jp/drp":{"mode":"keep"},"jp/komeito":{"mode":"keep"},"jp/dpfp":{"mode":"keep"},"jp/ishin":{"mode":"keep"},"jp/sanseito":{"mode":"keep"},"jp/mirai":{"mode":"keep"},"jp/jcp":{"mode":"keep"},"jp/life":{"mode":"keep"},"jp/cpj":{"mode":"keep"},"jp/genzei":{"mode":"keep"},"jp/sdp":{"mode":"keep"},"jp/nsp":{"mode":"keep"},"jp/greens":{"mode":"keep"},"jp/hrp":{"mode":"keep"},"jp/tomin":{"mode":"keep"},"jp/net":{"mode":"keep"},"jp/oishin":{"mode":"keep"},"jp/osmp":{"mode":"keep"},"tw/dpp":{"mode":"keep"},"tw/kmt":{"mode":"keep"},"tw/tpp":{"mode":"keep"},"tw/npp":{"mode":"keep"},"tw/obasang":{"mode":"keep"},"tw/green":{"mode":"keep"},"tw/tsp":{"mode":"keep"},"tw/sdp":{"mode":"keep"},"tw/pfp":{"mode":"keep"},"tw/sor":{"mode":"keep"},"tw/tsu":{"mode":"keep"},"tw/newparty":{"mode":"keep"},"tw/jrp":{"mode":"keep"},"tw/iisw":{"mode":"keep"},"tw/cupp":{"mode":"keep"},"tw/formosa":{"mode":"keep"},"tw/npsu":{"mode":"keep"},"tw/labor":{"mode":"keep"},"tw/zsm":{"mode":"keep"},"tw/pdp":{"mode":"keep"},"cn/impp":{"mode":"keep"},"cn/smc":{"mode":"keep"},"cn/etge":{"mode":"keep"},"cn/tip":{"mode":"keep"},"cn/ndpt":{"mode":"keep"},"cn/ppt":{"mode":"keep"},"hk/dab":{"mode":"keep"},"hk/bpa":{"mode":"keep"},"hk/ftu":{"mode":"keep"},"hk/liberal":{"mode":"keep"},"hk/hkfew":{"mode":"keep"},"hk/npp":{"mode":"keep"},"hk/kwnd":{"mode":"keep"},"hk/flu":{"mode":"keep"},"hk/roundtable":{"mode":"keep"},"hk/pp":{"mode":"keep"},"hk/ps":{"mode":"keep"},"hk/ntas":{"mode":"keep"},"hk/tuc":{"mode":"keep"},"hk/adpl":{"mode":"keep"},"hk/cra":{"mode":"keep"},"hk/civic":{"mode":"keep"},"hk/labour":{"mode":"keep"},"hk/nwsc":{"mode":"keep"},"hk/ncf":{"mode":"keep"},"hk/nphk":{"mode":"keep"},"hk/pod":{"mode":"keep"},"hk/pc":{"mode":"keep"},"hk/third":{"mode":"keep"},"mo/ucam":{"mode":"keep"},"mo/newhope":{"mode":"keep"},"mo/ugamm":{"mode":"keep"},"mo/faom":{"mode":"keep"},"mo/umg":{"mode":"keep"},"mo/women":{"mode":"keep"},"vn/cpv":{"mode":"keep"},"vn/viettan":{"mode":"keep"},"vn/vnqdd":{"mode":"keep"},"vn/daiviet":{"mode":"keep"},"la/lprp":{"mode":"keep"},"kh/cpp":{"mode":"keep"},"kh/funcinpec":{"mode":"keep"},"kh/kwp":{"mode":"keep"},"kh/cyp":{"mode":"keep"},"kh/candlelight":{"mode":"keep"},"kh/knup":{"mode":"keep"},"kh/gdp":{"mode":"keep"},"kh/kampucheaniyum":{"mode":"keep"},"kh/beehive":{"mode":"keep"},"kh/dharmacracy":{"mode":"keep"},"kh/cipdp":{"mode":"keep"},"kh/kapp":{"mode":"keep"},"th/bjt":{"mode":"keep"},"th/pp":{"mode":"keep"},"th/pt":{"mode":"keep"},"th/klatham":{"mode":"keep"},"th/dem":{"mode":"keep"},"th/trp":{"mode":"keep"},"th/pprp":{"mode":"keep"},"th/prachachat":{"mode":"keep"},"th/economic":{"mode":"keep"},"th/tst":{"mode":"keep"},"th/utn":{"mode":"keep"},"th/newparty":{"mode":"keep"},"th/nap":{"mode":"keep"},"th/ndp":{"mode":"keep"},"th/nop":{"mode":"keep"},"th/pct":{"mode":"keep"},"th/mitimai":{"mode":"keep"},"th/rjt":{"mode":"keep"},"th/tsth":{"mode":"keep"},"th/tlp":{"mode":"keep"},"th/thaipakdee":{"mode":"keep"},"th/movement":{"mode":"keep"},"th/tkm":{"mode":"keep"},"th/npd":{"mode":"keep"},"bn/ndp":{"mode":"keep"},"np/rsp":{"mode":"keep"},"np/nc":{"mode":"keep"},"np/uml":{"mode":"keep"},"np/ncp":{"mode":"keep"},"np/ssp":{"mode":"keep"},"np/rpp":{"mode":"keep"},"np/pspn":{"mode":"keep"},"np/rjm":{"mode":"keep"},"np/psp":{"mode":"keep"},"np/janamat":{"mode":"keep"},"np/nwpp":{"mode":"keep"},"np/dbp":{"mode":"keep"},"np/plp":{"mode":"keep"},"bt/pdp":{"mode":"keep"},"bt/btp":{"mode":"keep"},"bt/dpt":{"mode":"keep"},"bt/dnt":{"mode":"keep"},"bt/dtt":{"mode":"keep"},"mv/pnc":{"mode":"keep"},"mv/mdp":{"mode":"keep"},"mv/mda":{"mode":"keep"},"mv/jp":{"mode":"keep"},"mv/mnp":{"mode":"keep"},"mv/democrats":{"mode":"keep"},"mv/adhaalath":{"mode":"keep"},"mv/pnf":{"mode":"keep"},"mm/usdp":{"mode":"keep"},"mm/tatmadaw":{"mode":"keep"},"mm/nup":{"mode":"keep"},"mm/pp":{"mode":"keep"},"mm/ppp":{"mode":"keep"},"mm/mfdp":{"mode":"keep"},"mm/nld":{"mode":"keep"},"sg/pap":{"mode":"keep"},"sg/wp":{"mode":"keep"},"sg/psp":{"mode":"keep"},"sg/rdu":{"mode":"keep"},"sg/par":{"mode":"keep"},"sg/sda":{"mode":"keep"},"sg/spp":{"mode":"keep"},"sg/sup":{"mode":"keep"},"sg/ppp":{"mode":"keep"},"sg/nsp":{"mode":"keep"},"sg/mvp":{"mode":"keep"},"tl/cnrt":{"mode":"keep"},"tl/fretilin":{"mode":"keep"},"tl/pd":{"mode":"keep"},"tl/khunto":{"mode":"keep"},"tl/plp":{"mode":"keep"},"tl/pvt":{"mode":"keep"},"tl/pudd":{"mode":"keep"},"tl/casdt":{"mode":"keep"},"tl/pst":{"mode":"keep"},"tl/pr":{"mode":"keep"},"id/pdip":{"mode":"keep"},"id/golkar":{"mode":"keep"},"id/gerindra":{"mode":"keep"},"id/nasdem":{"mode":"keep"},"id/pkb":{"mode":"keep"},"id/pks":{"mode":"keep"},"id/pan":{"mode":"keep"},"id/demokrat":{"mode":"keep"},"id/ppp":{"mode":"keep"},"id/psi":{"mode":"keep"},"id/perindo":{"mode":"keep"},"id/gelora":{"mode":"keep"},"id/hanura":{"mode":"keep"},"id/buruh":{"mode":"keep"},"id/pbb":{"mode":"keep"},"id/garuda":{"mode":"keep"},"id/pkn":{"mode":"keep"},"id/aceh":{"mode":"keep"},"id/pas":{"mode":"keep"},"id/pna":{"mode":"keep"},"id/pda":{"mode":"keep"},"id/sira":{"mode":"keep"},"bd/bnp":{"mode":"keep"},"bd/jamaat":{"mode":"keep"},"bd/ncp":{"mode":"keep"},"bd/bkm":{"mode":"keep"},"bd/bjp":{"mode":"keep"},"bd/gsa":{"mode":"keep"},"bd/gop":{"mode":"keep"},"bd/jagpa":{"mode":"keep"},"bd/iab":{"mode":"keep"},"bd/km":{"mode":"keep"},"bd/ndm":{"mode":"keep"},"bd/npp":{"mode":"keep"},"bd/rwpb":{"mode":"keep"},"bd/jui":{"mode":"keep"},"bd/abp":{"mode":"keep"},"bd/labour":{"mode":"keep"},"bd/bka":{"mode":"keep"},"bd/ldp":{"mode":"keep"},"bd/nizam":{"mode":"keep"},"bd/bdp":{"mode":"keep"},"bd/cpb":{"mode":"keep"},"bd/spb":{"mode":"keep"},"bd/spbm":{"mode":"keep"},"bd/bjsd":{"mode":"keep"},"bd/ganofront":{"mode":"keep"},"bd/jpe":{"mode":"keep"},"bd/bsm":{"mode":"keep"},"bd/bml":{"mode":"keep"},"bd/jpm":{"mode":"keep"},"bd/bif":{"mode":"keep"},"bd/supreme":{"mode":"keep"},"bd/ifb":{"mode":"keep"},"bd/zaker":{"mode":"keep"},"bd/insaniyat":{"mode":"keep"},"bd/jsdrab":{"mode":"keep"},"bd/ganoforum":{"mode":"keep"},"bd/ksjl":{"mode":"keep"},"bd/ganatantri":{"mode":"keep"},"bd/napm":{"mode":"keep"},"bd/wpb":{"mode":"keep"},"bd/bikalpa":{"mode":"keep"},"bd/jsd":{"mode":"keep"},"bd/pcjss":{"mode":"keep"},"bd/updf":{"mode":"keep"},"lk/npp":{"mode":"keep"},"lk/sjb":{"mode":"keep"},"lk/ndf":{"mode":"keep"},"lk/slpp":{"mode":"keep"},"lk/sb":{"mode":"keep"},"lk/unp":{"mode":"keep"},"lk/acmc":{"mode":"keep"},"lk/sllp":{"mode":"keep"},"lk/slfp":{"mode":"keep"},"lk/pufa":{"mode":"keep"},"lk/mjp":{"mode":"keep"},"lk/urf":{"mode":"keep"},"lk/psa":{"mode":"keep"},"lk/nc":{"mode":"keep"},"lk/jnp":{"mode":"keep"},"lk/pa":{"mode":"keep"},"lk/cpsl":{"mode":"keep"},"lk/itak":{"mode":"keep"},"lk/dtna":{"mode":"keep"},"lk/tnpf":{"mode":"keep"},"lk/tpa":{"mode":"keep"},"lk/cwc":{"mode":"keep"},"lk/telo":{"mode":"keep"},"lk/actc":{"mode":"keep"},"lk/epdp":{"mode":"keep"},"lk/slmc":{"mode":"keep"},"lk/tmvp":{"mode":"keep"},"in/bjp":{"mode":"keep"},"in/inc":{"mode":"keep"},"in/cpim":{"mode":"keep"},"in/aap":{"mode":"keep"},"in/bsp":{"mode":"keep"},"in/npp":{"mode":"keep"},"in/jknc":{"mode":"keep"},"in/jkpdp":{"mode":"keep"},"in/aip":{"mode":"keep"},"in/jkpc":{"mode":"keep"},"in/apni":{"mode":"keep"},"in/sad":{"mode":"keep"},"in/adwpd":{"mode":"keep"},"in/sada":{"mode":"keep"},"in/inld":{"mode":"keep"},"in/jjp":{"mode":"keep"},"in/ads":{"mode":"keep"},"in/rld":{"mode":"keep"},"in/sbsp":{"mode":"keep"},"in/nishad":{"mode":"keep"},"in/jdl":{"mode":"keep"},"in/sp":{"mode":"keep"},"in/hams":{"mode":"keep"},"in/rlm":{"mode":"keep"},"in/iip":{"mode":"keep"},"in/jsp":{"mode":"keep"},"in/vip":{"mode":"keep"},"in/jdu":{"mode":"keep"},"in/ljprv":{"mode":"keep"},"in/rjd":{"mode":"keep"},"in/cpimll":{"mode":"keep"},"in/skm":{"mode":"keep"},"in/sdf":{"mode":"keep"},"in/caps":{"mode":"keep"},"in/ppa":{"mode":"keep"},"in/jds":{"mode":"keep"},"in/ncp":{"mode":"keep"},"in/npf":{"mode":"keep"},"in/ncpsp":{"mode":"keep"},"in/kpa":{"mode":"keep"},"in/cpi":{"mode":"keep"},"in/zpm":{"mode":"keep"},"in/mnf":{"mode":"keep"},"in/tmp":{"mode":"keep"},"in/ipft":{"mode":"keep"},"in/aitc":{"mode":"keep"},"in/hspdp":{"mode":"keep"},"in/vpp":{"mode":"keep"},"in/udp":{"mode":"keep"},"in/agp":{"mode":"keep"},"in/bpf":{"mode":"keep"},"in/aiudf":{"mode":"keep"},"in/raijor":{"mode":"keep"},"in/dtc":{"mode":"keep"},"in/aisf":{"mode":"keep"},"in/ajup":{"mode":"keep"},"in/bgpm":{"mode":"keep"},"in/jmm":{"mode":"keep"},"in/ajsu":{"mode":"keep"},"in/jlkm":{"mode":"keep"},"in/bjd":{"mode":"keep"},"in/shs":{"mode":"keep"},"in/ssubt":{"mode":"keep"},"in/rsp":{"mode":"keep"},"in/pwpi":{"mode":"keep"},"in/mgp":{"mode":"keep"},"in/gfp":{"mode":"keep"},"in/rgp":{"mode":"keep"},"in/brs":{"mode":"keep"},"in/tdp":{"mode":"keep"},"in/ysrcp":{"mode":"keep"},"in/aimim":{"mode":"keep"},"in/tvk":{"mode":"keep"},"in/vck":{"mode":"keep"},"in/dmdk":{"mode":"keep"},"in/pmk":{"mode":"keep"},"in/aiadmk":{"mode":"keep"},"in/dmk":{"mode":"keep"},"in/ainrc":{"mode":"keep"},"in/ljk":{"mode":"keep"},"in/kc":{"mode":"keep"},"in/cmp":{"mode":"keep"},"in/rmpi":{"mode":"keep"},"in/kdp":{"mode":"keep"},"in/isjd":{"mode":"keep"},"in/inl":{"mode":"keep"},"in/congs":{"mode":"keep"},"in/kcb":{"mode":"keep"},"in/rspl":{"mode":"keep"},"in/bdjs":{"mode":"keep"},"in/t20":{"mode":"keep"}});

// ---- 14 Dec (2): Nepal, Myanmar, NSCN and Pakistan logos (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "np/lspn": {
  "mode": "keep"
 },
 "np/nfsp": {
  "mode": "keep"
 },
 "np/ujyaalo": {
  "mode": "keep"
 },
 "np/cpnm": {
  "mode": "keep"
 },
 "mm/pdf": {
  "mode": "keep"
 },
 "mm/cdf": {
  "mode": "keep"
 },
 "mm/cndf": {
  "mode": "keep"
 },
 "mm/kndf": {
  "mode": "keep"
 },
 "mm/kio": {
  "mode": "keep"
 },
 "mm/mntjp": {
  "mode": "keep"
 },
 "mm/pslf": {
  "mode": "keep"
 },
 "mm/ula": {
  "mode": "keep"
 },
 "mm/fua": {
  "mode": "keep"
 },
 "mm/anc": {
  "mode": "keep"
 },
 "mm/knpp": {
  "mode": "keep"
 },
 "mm/nmsp": {
  "mode": "keep"
 },
 "mm/sspp": {
  "mode": "keep"
 },
 "mm/zro": {
  "mode": "keep"
 },
 "mm/absdf": {
  "mode": "keep"
 },
 "mm/bpla": {
  "mode": "keep"
 },
 "mm/cpb": {
  "mode": "keep"
 },
 "mm/knu": {
  "mode": "keep"
 },
 "mm/knplf": {
  "mode": "keep"
 },
 "in/nscn": {
  "mode": "keep"
 },
 "mm/pnla": {
  "mode": "keep"
 },
 "mm/rcss": {
  "mode": "keep"
 },
 "mm/saf": {
  "mode": "keep"
 },
 "mm/arsa": {
  "mode": "keep"
 },
 "mm/pno": {
  "mode": "keep"
 },
 "mm/rso": {
  "mode": "keep"
 },
 "mm/sna": {
  "mode": "keep"
 },
 "mm/mup": {
  "mode": "keep"
 },
 "mm/afp": {
  "mode": "keep"
 },
 "mm/sndp": {
  "mode": "keep"
 },
 "mm/tndp": {
  "mode": "keep"
 },
 "mm/uwsp": {
  "mode": "keep"
 },
 "mm/wnup": {
  "mode": "keep"
 },
 "pk/bap": {
  "mode": "keep"
 },
 "pk/hdt": {
  "mode": "keep"
 },
 "pk/np": {
  "mode": "keep"
 },
 "pk/bnpm": {
  "mode": "keep"
 },
 "pk/bnpa": {
  "mode": "keep"
 },
 "pk/pkmap": {
  "mode": "keep"
 },
 "pk/hdp": {
  "mode": "keep"
 },
 "pk/jwp": {
  "mode": "keep"
 },
 "pk/pnap": {
  "mode": "keep"
 },
 "pk/mqmp": {
  "mode": "keep"
 },
 "pk/jkadb": {
  "mode": "keep"
 },
 "pk/mc": {
  "mode": "keep"
 },
 "pk/jkpp": {
  "mode": "keep"
 }
});

// ---- 15 Dec: Indonesia's Ummah Party logo (was wrongly on Labour) ----
Object.assign(window.LOGO_TWEAKS, { "id/ummat": { mode: "keep" } });

// ---- 15 Dec: new logos (Asia as given; Tatmadaw flag untouched so its white stripe stays white) ----
Object.assign(window.LOGO_TWEAKS, {
 "jp/cdp": {
  "mode": "keep"
 },
 "sg/sdp": {
  "mode": "keep"
 },
 "mm/tatmadaw": {
  "mode": "raw"
 },
 "in/iuml": {
  "mode": "keep"
 },
 "in/kcm": {
  "mode": "keep"
 },
 "in/rspi": {
  "mode": "keep"
 },
 "in/janasena": {
  "mode": "keep"
 },
 "in/ntk": {
  "mode": "keep"
 },
 "in/mns": {
  "mode": "keep"
 },
 "in/uppl": {
  "mode": "keep"
 },
 "bd/al": {
  "mode": "keep"
 }
});

// ---- 15 Dec (2): HUN, People's Party of Kazakhstan, Oregon Democrats (as given) ----
Object.assign(window.LOGO_TWEAKS, {
 "mn/hun": {
  "mode": "raw"
 },
 "kz/ppk": {
  "mode": "keep"
 },
 "us/ordem": {
  "mode": "asis"
 }
});
