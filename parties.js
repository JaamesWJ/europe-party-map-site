/* =====================================================================
   PARTY DATA: edit this file, then refresh index.html.

   KEYS are the map's region ids (see the SVG): "DE", "FR", "GB-SCT", "ES-CT", ...
   A region with no entry of its own falls back to its country (its data-group),
   e.g. "DE-BY" (Bavaria) falls back to "DE".

   An entry is either:
     • an array of parties, which fully replaces the country's list, or
     • { parties: [...], inherit: true, exclude: ["id", ...] }
       which shows these parties first, then the country's parties
       (minus any ids listed in `exclude`).

   PARTY FIELDS
     id     unique within the country folder (used for your pick and the logo file name)
     name   full name
     abbr   abbreviation (shown under the name, and when there's no logo)
     color  hex colour used to paint the map
     ep     European Parliament group key (see EP_GROUPS) or null
     wiki   English Wikipedia article. download-logos.bat takes the logo from it.
     How each logo looks on the map (crops, colour handling) is set in logo-tweaks.js.

   LOGO FILES
     Originals live in  logos/<folder>/<id>.svg|.png|.jpg  where <folder> is the
     key's first part in lower case ("ES-CT" -> es). Put your own file there to
     replace a downloaded one. Downloads never overwrite your own files.
     download-logos.bat fetches missing logos from each party's `wiki` article.
     After changing logo files or logo-tweaks.js, double-click update-logos.bat.
   ===================================================================== */

window.EP_GROUPS = {
  "EPP":        { short: "EPP",   name: "European People's Party",                          color: "#3399FF", wiki: "European People's Party Group" },
  "S&D":        { short: "S&D",   name: "Progressive Alliance of Socialists and Democrats", color: "#DB0A1E", wiki: "Progressive Alliance of Socialists and Democrats" },
  "PfE":        { short: "PfE",   name: "Patriots for Europe",                              color: "#3B2A7A", wiki: "Patriots for Europe" },
  "ECR":        { short: "ECR",   name: "European Conservatives and Reformists",            color: "#0A4F8F", wiki: "European Conservatives and Reformists Group" },
  "Renew":      { short: "RE",    name: "Renew Europe",                                     color: "#FFC20E", wiki: "Renew Europe" },
  "Greens/EFA": { short: "G/EFA", name: "Greens–European Free Alliance",                    color: "#4CAF50", wiki: "Greens–European Free Alliance" },
  "Left":       { short: "Left",  name: "The Left in the European Parliament",              color: "#8B1A1A", wiki: "The Left in the European Parliament – GUE/NGL" },
  "ESN":        { short: "ESN",   name: "Europe of Sovereign Nations",                      color: "#0E6E7A", wiki: "Europe of Sovereign Nations Group" },
  "NI":         { short: "NI",    name: "Non-attached members",                             color: "#7A7A7A" }
};

// Display names for country groups that have no path of their own.
window.COUNTRY_NAMES = { GB: "United Kingdom", BE: "Belgium" };

// Where to put a region's logo on the map, if the automatic spot is poor.
// x/y are map coordinates (the SVG viewBox), size is the logo's width in the same units.
window.LABEL_POS = {
  "RU": { x: 4400, y: 1575, size: 850 },
  "NO": { x: 2380, y: 1300, size: 220 },
  "BE-VLG": { x: 1955, y: 2428, size: 62 },
  "IT": { x: 2710, y: 3450, size: 250 },
  // Germany: the automatic spot sits left of centre, so the logo is moved right
  // (without Bavaria on the regions map; the whole country with Regions off).
  "eu:DE": { x: 2478, y: 2330, size: 300 },
  "euC:DE": { x: 2462, y: 2405, size: 350 }
};

// The same for the Asia map (in its own coordinates).
window.LABEL_POS_AS = {
  "RU": { x: 2700, y: 1450, size: 1240 },
  "KP": { x: 3928, y: 3085, size: 125 },
  "CN-NM": { x: 3495, y: 2830, size: 290 },
  "VN": { x: 2810, y: 4600, size: 145 },
  // Japan in central Honshu, just north of Tokyo but clear of it; the Philippines in the middle of the islands.
  "JP": { x: 4640, y: 3070, size: 180 },
  "PH": { x: 4150, y: 5120, size: 260 }
};

// Makes every map logo bigger (>1) or smaller (<1).
window.MAP_LOGO_SCALE = 1;
// The same, per country (region id or country group).
window.COUNTRY_LOGO_SCALE = { "BE-VLG": 1.3, "CZ": 1.4, "HR": 1.5, "AM": 1.5, "PT": 1.9, "CH": 1.6,
  // Asia ("as:" = only on the regions map). A country's scale also reaches its regions, so those stay at 1.
  "TL": 3.8, "TW": 2.5, "TH": 1.3, "as:MM": 2.1, "ID": 1.6, "BD": 1.6,
  "IN-KA": 1.5, "IN-AS": 1.8, "IN-AR": 2, "PK-KP": 2.5, "PK-SD": 1.6, "PK-BA": 1.6,
  "ID-AC": 1.4, "IN-WB": 1.3, "IN-TN": 1.3, "IN-PB": 1.4, "BD-CHT": 1, "TH-DS": 1, "JP-13": 1, "JP-27": 1, "JP-47": 1 };

const P = window.PARTIES = {};

/* ======================= WESTERN EUROPE ======================= */

/* ---------- Germany ---------- */
P["DE"] = [
  { id: "cdu",    name: "Christian Democratic Union",  abbr: "CDU",   color: "#151518", ep: "EPP",        wiki: "Christian Democratic Union of Germany" },
  { id: "afd",    name: "Alternative for Germany",      abbr: "AfD",   color: "#00A2DE", ep: "ESN",        wiki: "Alternative for Germany" },
  { id: "spd",    name: "Social Democratic Party",      abbr: "SPD",   color: "#E3000F", ep: "S&D",        wiki: "Social Democratic Party of Germany" },
  { id: "gruene", name: "Alliance 90/The Greens",       abbr: "Grüne", color: "#409A3C", ep: "Greens/EFA", wiki: "Alliance 90/The Greens" },
  { id: "linke",  name: "The Left",                     abbr: "Linke", color: "#BE3075", ep: "Left",       wiki: "The Left (Germany)" },
  { id: "bsw",    name: "Sahra Wagenknecht Alliance",   abbr: "BSW",   color: "#792351", ep: "NI",         wiki: "Sahra Wagenknecht Alliance" },
  { id: "fdp",    name: "Free Democratic Party",        abbr: "FDP",   color: "#FFED00", ep: "Renew",      wiki: "Free Democratic Party (Germany)" },
  { id: "fw",     name: "Free Voters",                  abbr: "FW",    color: "#F7A800", ep: "Renew",      wiki: "Free Voters" },
  { id: "volt",   name: "Volt Germany",                 abbr: "Volt",  color: "#502379", ep: "Greens/EFA", wiki: "Volt Germany" },
  { id: "partei", name: "Die PARTEI",                   abbr: "PARTEI", color: "#B5152B", ep: "NI",        wiki: "Die PARTEI" },
  { id: "tierschutz", name: "Animal Protection Party",  abbr: "Tierschutz", color: "#00545F", ep: "Left",  wiki: "Human Environment Animal Protection Party" },
  { id: "odp",    name: "Ecological Democratic Party",  abbr: "ÖDP",   color: "#FF6400", ep: "EPP", wiki: "Ecological Democratic Party" },
  { id: "familie", name: "Family Party of Germany",     abbr: "Familie", color: "#E16B0B", ep: "EPP",      wiki: "Family Party of Germany" },
  { id: "pdf",    name: "Party of Progress",            abbr: "PdF",   color: "#F5A419", ep: "Renew",      wiki: "Party of Progress (Germany)" },
  { id: "bd",     name: "Alliance Germany",             abbr: "BD",    color: "#E72D71", ep: null,         wiki: "Bündnis Deutschland" },
  { id: "wu",     name: "Values Union",                 abbr: "WU",    color: "#0A3C5B", ep: null,         wiki: "Values Union" },
  { id: "tg",     name: "Thüringen.Gerecht",            abbr: "TG",    color: "#D94D15", ep: null,         wiki: "Thüringen.Gerecht" },
  { id: "ssw",    name: "South Schleswig Voters' Association", abbr: "SSW", color: "#003C8F", ep: "Greens/EFA", wiki: "South Schleswig Voters' Association" }
];
P["DE-BY"] = { inherit: true, exclude: ["cdu", "tg", "ssw"], parties: [
  { id: "csu",    name: "Christian Social Union in Bavaria", abbr: "CSU", color: "#008AC5", ep: "EPP",     wiki: "Christian Social Union in Bavaria" }
]};

/* ---------- France ---------- */
P["FR"] = [
  { id: "rn",    name: "National Rally",            abbr: "RN",    color: "#1B4677", ep: "PfE",        wiki: "National Rally" },
  { id: "ren",   name: "Renaissance",               abbr: "RE",    color: "#FFD600", ep: "Renew",      wiki: "Renaissance (French political party)" },
  { id: "lfi",   name: "La France Insoumise",       abbr: "LFI",   color: "#56277E", ep: "Left",       wiki: "La France Insoumise" },
  { id: "ps",    name: "Socialist Party",           abbr: "PS",    color: "#E3265B", ep: "S&D",        wiki: "Socialist Party (France)" },
  { id: "lr",    name: "The Republicans",           abbr: "LR",    color: "#0043B0", ep: "EPP",        wiki: "The Republicans (France)" },
  { id: "eco",   name: "The Ecologists",            abbr: "LE",    color: "#00A85A", ep: "Greens/EFA", wiki: "The Ecologists" },
  { id: "modem", name: "Democratic Movement",       abbr: "MoDem", color: "#EF5327", ep: "Renew",      wiki: "Democratic Movement (France)" },
  { id: "hor",   name: "Horizons",                  abbr: "HOR",   color: "#0000B9", ep: "Renew",      wiki: "Horizons (political party)" },
  { id: "udr",   name: "Union of the Right for the Republic", abbr: "UDR", color: "#004B8F", ep: "PfE", wiki: "Union of the Right for the Republic" },
  { id: "udi",   name: "Union of Democrats and Independents", abbr: "UDI", color: "#5E4592", ep: "Renew", wiki: "Union of Democrats and Independents" },
  { id: "rec",   name: "Reconquête",                abbr: "REC",   color: "#170066", ep: "ESN",        wiki: "Reconquête" },
  { id: "pcf",   name: "French Communist Party",    abbr: "PCF",   color: "#E4002A", ep: "Left",         wiki: "French Communist Party" },
  { id: "ne",    name: "New Energy",                abbr: "NE",    color: "#032F67", ep: null,           wiki: "New Energy (France)" }
];

/* ---------- Italy ---------- */
P["IT"] = [
  { id: "fdi",  name: "Brothers of Italy",        abbr: "FdI",   color: "#03386A", ep: "ECR",        wiki: "Brothers of Italy" },
  { id: "pd",   name: "Democratic Party",         abbr: "PD",    color: "#EF1C27", ep: "S&D",        wiki: "Democratic Party (Italy)" },
  { id: "m5s",  name: "Five Star Movement",       abbr: "M5S",   color: "#FFEB3B", ep: "Left",       wiki: "Five Star Movement" },
  { id: "fi",   name: "Forza Italia",             abbr: "FI",    color: "#0087DC", ep: "EPP",        wiki: "Forza Italia (2013)" },
  { id: "lega", name: "Lega",                     abbr: "Lega",  color: "#008000", ep: "PfE",        wiki: "Lega (political party)" },
  { id: "ev",   name: "Green Europe",             abbr: "EV",    color: "#5BAA43", ep: "Greens/EFA", wiki: "Green Europe" },
  { id: "si",   name: "Italian Left",             abbr: "SI",    color: "#E6202C", ep: "Left",       wiki: "Italian Left" },
  { id: "az",   name: "Action",                   abbr: "Azione", color: "#0039AA", ep: "Renew",     wiki: "Action (Italy)" },
  { id: "iv",   name: "Italia Viva",              abbr: "IV",    color: "#D6418C", ep: "Renew",      wiki: "Italia Viva" },
  { id: "nm",   name: "Us Moderates",             abbr: "NM",    color: "#43528F", ep: "EPP",        wiki: "Us Moderates" },
  { id: "scn",  name: "South calls North",        abbr: "ScN",   color: "#F2AB14", ep: null,         wiki: "South calls North" },
  { id: "fn",   name: "National Future",          abbr: "FN",    color: "#13294B", ep: "ESN",         wiki: "National Future" }
];

/* ---------- Spain (+ regions) ---------- */
P["ES"] = [
  { id: "pp",      name: "People's Party",                   abbr: "PP",      color: "#1D84CE", ep: "EPP",        wiki: "People's Party (Spain)" },
  { id: "psoe",    name: "Spanish Socialist Workers' Party", abbr: "PSOE",    color: "#EF1C27", ep: "S&D",        wiki: "Spanish Socialist Workers' Party" },
  { id: "vox",     name: "Vox",                              abbr: "VOX",     color: "#63BE21", ep: "PfE",        wiki: "Vox (political party)" },
  { id: "sumar",   name: "Sumar",                            abbr: "Sumar",   color: "#EF4B91", ep: ["Greens/EFA", "Left"], wiki: "Sumar (electoral platform)" }, // MEPs split
  { id: "podemos", name: "Podemos",                          abbr: "Podemos", color: "#5A205A", ep: "Left",       wiki: "Podemos (Spanish political party)" },
  { id: "iu",      name: "United Left",                      abbr: "IU",      color: "#732021", ep: "Left",       wiki: "United Left (Spain)" },
  { id: "salf",    name: "Se Acabó La Fiesta",               abbr: "SALF",    color: "#785A46", ep: "NI",         wiki: "Se Acabó La Fiesta" },
  { id: "ar",      name: "Ahora Repúblicas",                 abbr: "AR",      color: "#FCBC43", ep: null,         wiki: "Ahora Repúblicas" },
  { id: "cs",      name: "Citizens",                         abbr: "Cs",      color: "#EB6109", ep: "Renew",      wiki: "Citizens (Spanish political party)" },
  { id: "pacma",   name: "PACMA",                            abbr: "PACMA",   color: "#9BC43C", ep: "Left",         wiki: "PACMA" }
];
P["ES-CT"] = { inherit: true, exclude: ["psoe", "sumar"], parties: [
  { id: "psc",    name: "Socialists' Party of Catalonia", abbr: "PSC",    color: "#FF001C", ep: "S&D",        wiki: "Socialists' Party of Catalonia" },
  { id: "junts",  name: "Together for Catalonia",         abbr: "Junts",  color: "#00C7AE", ep: "NI",         wiki: "Together for Catalonia (2020)" },
  { id: "erc",    name: "Republican Left of Catalonia",   abbr: "ERC",    color: "#FFB232", ep: "Greens/EFA", wiki: "Republican Left of Catalonia" },
  { id: "comuns", name: "Comuns",                         abbr: "Comuns", color: "#912C45", ep: "Greens/EFA", wiki: "Catalunya en Comú" },
  { id: "cup",    name: "Popular Unity Candidacy",        abbr: "CUP",    color: "#FFDD00", ep: null,         wiki: "Popular Unity Candidacy" },
  { id: "ac",     name: "Catalan Alliance",               abbr: "AC",     color: "#064A81", ep: null,         wiki: "Catalan Alliance" }
]};
P["ES-PV"] = { inherit: true, exclude: ["psoe"], parties: [
  { id: "pnv",   name: "Basque Nationalist Party",        abbr: "EAJ-PNV",  color: "#4AAE4A", ep: "Renew", wiki: "Basque Nationalist Party" },
  { id: "bildu", name: "EH Bildu",                        abbr: "EH Bildu", color: "#B5CF18", ep: "Left",  wiki: "EH Bildu" },
  { id: "pse",   name: "Socialist Party of the Basque Country", abbr: "PSE-EE", color: "#EF1C27", ep: "S&D", wiki: "Socialist Party of the Basque Country–Basque Country Left" }
]};
P["ES-GA"] = { inherit: true, parties: [
  { id: "bng",   name: "Galician Nationalist Bloc",       abbr: "BNG",    color: "#ADCFEF", ep: "Greens/EFA", wiki: "Galician Nationalist Bloc" },
  { id: "do",    name: "Ourensan Democracy",              abbr: "DO",     color: "#FFCE00", ep: null,         wiki: "Ourensan Democracy" }
]};
P["ES-NC"] = { inherit: true, parties: [
  { id: "upn",   name: "Navarrese People's Union",        abbr: "UPN",      color: "#00599B", ep: null,   wiki: "Navarrese People's Union" },
  { id: "bildu", name: "EH Bildu",                        abbr: "EH Bildu", color: "#B5CF18", ep: "Left", wiki: "EH Bildu" },
  { id: "gb",    name: "Geroa Bai",                       abbr: "GBai",     color: "#F75E42", ep: null,   wiki: "Geroa Bai" }
]};
P["ES-CN"] = { inherit: true, parties: [
  { id: "cc",    name: "Canarian Coalition",              abbr: "CC",     color: "#FFD700", ep: "Renew", wiki: "Canarian Coalition" },
  { id: "nc",    name: "New Canaries",                    abbr: "NC",     color: "#639E42", ep: "Greens/EFA", wiki: "New Canaries" },
  { id: "ahi",   name: "Independent Herrenian Group",     abbr: "AHI",    color: "#29AA4D", ep: null, wiki: "Independent Herrenian Group" }
]};

/* ---------- Portugal ---------- */
P["PT"] = [
  { id: "psd",   name: "Social Democratic Party",      abbr: "PSD",    color: "#F08A00", ep: "EPP",        wiki: "Social Democratic Party (Portugal)" },
  { id: "chega", name: "Chega",                        abbr: "CH",     color: "#222256", ep: "PfE",        wiki: "Chega" },
  { id: "ps",    name: "Socialist Party",              abbr: "PS",     color: "#FF66FF", ep: "S&D",        wiki: "Socialist Party (Portugal)" },
  { id: "il",    name: "Liberal Initiative",           abbr: "IL",     color: "#00ADEF", ep: "Renew",      wiki: "Liberal Initiative" },
  { id: "livre", name: "LIVRE",                        abbr: "L",      color: "#C2D216", ep: "Greens/EFA", wiki: "LIVRE" },
  { id: "pcp",   name: "Portuguese Communist Party",   abbr: "PCP",    color: "#FF0000", ep: "Left",       wiki: "Portuguese Communist Party" },
  { id: "be",    name: "Left Bloc",                    abbr: "BE",     color: "#8B0000", ep: "Left",       wiki: "Left Bloc" },
  { id: "cds",   name: "CDS – People's Party",         abbr: "CDS-PP", color: "#0093DD", ep: "EPP",        wiki: "CDS – People's Party" },
  { id: "pan",   name: "People–Animals–Nature",        abbr: "PAN",    color: "#008080", ep: "Greens/EFA",         wiki: "People–Animals–Nature" },
  { id: "jpp",   name: "Together for the People",      abbr: "JPP",    color: "#00A28B", ep: "Renew",         wiki: "Together for the People" },
  { id: "adn",   name: "National Democratic Alternative", abbr: "ADN", color: "#1D4E89", ep: "ECR",         wiki: "National Democratic Alternative (Portugal)" }
];

/* ---------- United Kingdom & Crown Dependencies ---------- */
const UK = {
  lab:    { id: "lab",    name: "Labour Party",        abbr: "Lab",    color: "#E41C3E", ep: "S&D", wiki: "Labour Party (UK)" },
  reform: { id: "reform", name: "Reform UK",           abbr: "Reform", color: "#1EB8D0", ep: null, wiki: "Reform UK" },
  con:    { id: "cons",    name: "Conservative Party",  abbr: "Con",    color: "#0087DC", ep: "ECR", wiki: "Conservative Party (UK)" },
  ld:     { id: "ld",     name: "Liberal Democrats",   abbr: "LD",     color: "#FAA61A", ep: "Renew", wiki: "Liberal Democrats (UK)" },
  green:  { id: "green",  name: "Green Party",         abbr: "Green",  color: "#02A95B", ep: "Greens/EFA", wiki: "Green Party of England and Wales" }
};
P["GB-ENG"] = [
  UK.lab, UK.reform, UK.con, UK.ld, UK.green,
  { id: "restore", name: "Restore Britain",            abbr: "Restore", color: "#051D3F", ep: null, wiki: "Restore Britain" },
  { id: "your",    name: "Your Party",                 abbr: "YP",      color: "#E5243B", ep: null, wiki: "Your Party (UK)" },
  { id: "wpb",     name: "Workers Party of Britain",   abbr: "WPB",     color: "#780021", ep: null, wiki: "Workers Party of Britain" },
  { id: "ia",      name: "Independent Alliance",       abbr: "IA",      color: "#808080", ep: null, wiki: "Independent Alliance (UK)" },
  { id: "sdp",     name: "Social Democratic Party",    abbr: "SDP",     color: "#D25469", ep: null, wiki: "Social Democratic Party (UK, 1990–present)" }
];
P["GB-SCT"] = [
  { id: "snp",    name: "Scottish National Party",      abbr: "SNP",    color: "#FDF38E", ep: "Greens/EFA", wiki: "Scottish National Party" },
  { id: "slab",   name: "Scottish Labour",              abbr: "Lab",    color: "#E4003B", ep: "S&D", wiki: "Scottish Labour" },
  UK.reform,
  { id: "scon",   name: "Scottish Conservatives",       abbr: "Con",    color: "#0087DC", ep: "ECR", wiki: "Scottish Conservatives" },
  { id: "sld",    name: "Scottish Liberal Democrats",   abbr: "LD",     color: "#FAA61A", ep: "Renew", wiki: "Scottish Liberal Democrats" },
  { id: "sgp",    name: "Scottish Greens",              abbr: "Greens", color: "#00B140", ep: "Greens/EFA", wiki: "Scottish Greens" },
  { id: "alba",   name: "Alba Party",                   abbr: "Alba",   color: "#005EB8", ep: null, wiki: "Alba Party" }
];
P["GB-WLS"] = [
  { id: "plaid",  name: "Plaid Cymru",                  abbr: "PC",     color: "#008672", ep: "Greens/EFA", wiki: "Plaid Cymru" },
  { id: "wlab",   name: "Welsh Labour",                 abbr: "Lab",    color: "#E4003B", ep: "S&D", wiki: "Welsh Labour" },
  UK.reform,
  { id: "wcon",   name: "Welsh Conservatives",          abbr: "Con",    color: "#0087DC", ep: "ECR", wiki: "Welsh Conservatives" },
  { id: "wld",    name: "Welsh Liberal Democrats",      abbr: "LD",     color: "#FAA61A", ep: "Renew", wiki: "Welsh Liberal Democrats" },
  { id: "wgreen", name: "Wales Green Party",            abbr: "Green",  color: "#02A95B", ep: "Greens/EFA", wiki: "Wales Green Party" }
];
P["GB-NIR"] = [
  { id: "sf",       name: "Sinn Féin",                          abbr: "SF",   color: "#326760", ep: "Left", wiki: "Sinn Féin" },
  { id: "dup",      name: "Democratic Unionist Party",          abbr: "DUP",  color: "#D46A4C", ep: null,   wiki: "Democratic Unionist Party" },
  { id: "alliance", name: "Alliance Party",                     abbr: "APNI", color: "#F6CB2F", ep: "Renew",   wiki: "Alliance Party of Northern Ireland" },
  { id: "uup",      name: "Ulster Unionist Party",              abbr: "UUP",  color: "#48A5EE", ep: null,   wiki: "Ulster Unionist Party" },
  { id: "sdlp",     name: "Social Democratic and Labour Party", abbr: "SDLP", color: "#2AA82C", ep: "S&D",   wiki: "Social Democratic and Labour Party" },
  { id: "tuv",      name: "Traditional Unionist Voice",         abbr: "TUV",  color: "#201863", ep: null,   wiki: "Traditional Unionist Voice" },
  { id: "pbp",      name: "People Before Profit",               abbr: "PBP",  color: "#E91D50", ep: null,   wiki: "People Before Profit" }
];
P["IM"] = [
  { id: "mlp",  name: "Manx Labour Party",       abbr: "MLP", color: "#DC241F", ep: null, wiki: "Manx Labour Party" },
  { id: "lvp",  name: "Liberal Vannin Party",    abbr: "LVP", color: "#FA8000", ep: "Renew", wiki: "Liberal Vannin Party" }
];
P["GG"] = [
  { id: "fg",   name: "Forward Guernsey",        abbr: "FG",  color: "#00C1B7", ep: null, wiki: "Forward Guernsey" }
];
P["JE"] = [
  { id: "rj",   name: "Reform Jersey",           abbr: "RJ",  color: "#01547C", ep: null, wiki: "Reform Jersey" }
];
P["GI"] = [
  { id: "gslp", name: "Gibraltar Socialist Labour Party", abbr: "GSLP", color: "#F5053C", ep: "S&D", wiki: "Gibraltar Socialist Labour Party" },
  { id: "gsd",  name: "Gibraltar Social Democrats",       abbr: "GSD",  color: "#043967", ep: "ECR", wiki: "Gibraltar Social Democrats" },
  { id: "lpg",  name: "Liberal Party of Gibraltar",       abbr: "LPG",  color: "#EF4135", ep: "Renew", wiki: "Liberal Party of Gibraltar" }
];

/* ---------- Ireland ---------- */
P["IE"] = [
  { id: "ff",    name: "Fianna Fáil",           abbr: "FF",    color: "#66BB66", ep: "Renew",      wiki: "Fianna Fáil" },
  { id: "fg",    name: "Fine Gael",             abbr: "FG",    color: "#6699FF", ep: "EPP",        wiki: "Fine Gael" },
  { id: "sf",    name: "Sinn Féin",             abbr: "SF",    color: "#326760", ep: "Left",       wiki: "Sinn Féin" },
  { id: "lab",   name: "Labour Party",          abbr: "Lab",   color: "#CC0000", ep: "S&D",        wiki: "Labour Party (Ireland)" },
  { id: "sd",    name: "Social Democrats",      abbr: "SD",    color: "#752F8B", ep: null,         wiki: "Social Democrats (Ireland)" },
  { id: "ii",    name: "Independent Ireland",   abbr: "II",    color: "#3BEE56", ep: "Renew",      wiki: "Independent Ireland" },
  { id: "gp",    name: "Green Party",           abbr: "GP",    color: "#22AC6F", ep: "Greens/EFA", wiki: "Green Party (Ireland)" },
  { id: "pbp",   name: "People Before Profit",  abbr: "PBP",   color: "#E91D50", ep: null,         wiki: "People Before Profit" },
  { id: "aontu", name: "Aontú",                 abbr: "Aontú", color: "#44532A", ep: null,         wiki: "Aontú" },
  { id: "redress", name: "100% Redress Party",  abbr: "100%R", color: "#E87722", ep: null,         wiki: "100% Redress Party" },
  { id: "i4c",   name: "Independents 4 Change", abbr: "I4C",   color: "#FFC0CB", ep: null,         wiki: "Independents 4 Change" }
];

/* ---------- Benelux ---------- */
P["NL"] = [
  { id: "d66",   name: "Democrats 66",                abbr: "D66",   color: "#00AE41", ep: "Renew",      wiki: "Democrats 66" },
  { id: "pvv",   name: "Party for Freedom",           abbr: "PVV",   color: "#0B2F65", ep: "PfE",        wiki: "Party for Freedom" },
  { id: "vvd",   name: "People's Party for Freedom and Democracy", abbr: "VVD", color: "#0A2CCA", ep: "Renew", wiki: "People's Party for Freedom and Democracy" },
  { id: "pro",   name: "Progressive Netherlands",     abbr: "PRO",   color: "#DC1F26", ep: "S&D",        wiki: "GroenLinks–PvdA" }, // MEPs split S&D + Greens/EFA
  { id: "cda",   name: "Christian Democratic Appeal", abbr: "CDA",   color: "#1F9359", ep: "EPP",        wiki: "Christian Democratic Appeal" },
  { id: "ja21",  name: "JA21",                        abbr: "JA21",  color: "#263573", ep: "ECR",        wiki: "JA21" },
  { id: "fvd",   name: "Forum for Democracy",         abbr: "FvD",   color: "#841818", ep: "ESN",        wiki: "Forum for Democracy (Netherlands)" },
  { id: "bbb",   name: "Farmer–Citizen Movement",     abbr: "BBB",   color: "#94C11F", ep: "EPP",        wiki: "Farmer–Citizen Movement" },
  { id: "sp",    name: "Socialist Party",             abbr: "SP",    color: "#F60000", ep: "Left",       wiki: "Socialist Party (Netherlands)" },
  { id: "pvdd",  name: "Party for the Animals",       abbr: "PvdD",  color: "#006B2D", ep: "Left",       wiki: "Party for the Animals" },
  { id: "cu",    name: "Christian Union",             abbr: "CU",    color: "#00A7EB", ep: "EPP",        wiki: "Christian Union (Netherlands)" },
  { id: "sgp",   name: "Reformed Political Party",    abbr: "SGP",   color: "#EA5B0B", ep: "ECR",        wiki: "Reformed Political Party" },
  { id: "denk",  name: "DENK",                        abbr: "DENK",  color: "#00B7B2", ep: null,         wiki: "Denk (political party)" },
  { id: "50plus", name: "50PLUS",                     abbr: "50+",   color: "#92107D", ep: "Renew",         wiki: "50PLUS" },
  { id: "volt",  name: "Volt Netherlands",            abbr: "Volt",  color: "#502379", ep: "Greens/EFA", wiki: "Volt Netherlands" },
  { id: "nsc",   name: "New Social Contract",         abbr: "NSC",   color: "#F0C400", ep: "EPP",        wiki: "New Social Contract" },
  { id: "bij1",  name: "BIJ1",                        abbr: "BIJ1",  color: "#FDFD00", ep: null,         wiki: "BIJ1" },
  { id: "dna",   name: "De Nederlandse Alliantie",    abbr: "DNA",   color: "#354050", ep: null,         wiki: "De Nederlandse Alliantie" },
  { id: "opnl",  name: "Independent Politics Netherlands", abbr: "OPNL", color: "#CBBB9F", ep: null,    wiki: "Independent Politics Netherlands" }
];

const BE = {
  pvda:  { id: "pvda",  name: "Workers' Party of Belgium", abbr: "PVDA-PTB", color: "#8B0000", ep: "Left", wiki: "Workers' Party of Belgium" },
  tfa:   { id: "tfa",   name: "Team Fouad Ahidar",         abbr: "TFA",      color: "#5E17EC", ep: null,   wiki: "Team Fouad Ahidar" },
  defi:  { id: "defi",  name: "DéFI",                      abbr: "DéFI",     color: "#DD0081", ep: null,   wiki: "DéFI" }
};
P["BE-VLG"] = [
  { id: "nva",     name: "New Flemish Alliance",   abbr: "N-VA",    color: "#F9CE19", ep: "ECR",        wiki: "New Flemish Alliance" },
  { id: "vb",      name: "Vlaams Belang",          abbr: "VB",      color: "#FFE500", ep: "PfE",        wiki: "Vlaams Belang" },
  { id: "vooruit", name: "Vooruit",                abbr: "Vooruit", color: "#FF2900", ep: "S&D",        wiki: "Vooruit (political party)" },
  { id: "cdv",     name: "Christian Democratic and Flemish", abbr: "CD&V", color: "#FF6200", ep: "EPP", wiki: "Christen-Democratisch en Vlaams" },
  { id: "anders",  name: "Anders",                 abbr: "Anders",  color: "#0087DC", ep: "Renew",      wiki: "Open Vlaamse Liberalen en Democraten" },
  { id: "groen",   name: "Groen",                  abbr: "Groen",   color: "#01796F", ep: "Greens/EFA", wiki: "Groen (political party)" },
  { id: "pvdanl", name: "Workers' Party of Belgium", abbr: "PVDA", color: "#AA0000", ep: "Left", wiki: "Workers' Party of Belgium" }, BE.tfa
];
P["BE-WAL"] = [
  { id: "mr",      name: "Reformist Movement",     abbr: "MR",      color: "#0047AB", ep: "Renew",      wiki: "Reformist Movement" },
  { id: "ps",      name: "Socialist Party",        abbr: "PS",      color: "#FF0000", ep: "S&D",        wiki: "Socialist Party (Belgium)" },
  { id: "engages", name: "Les Engagés",            abbr: "LE",      color: "#02E5D2", ep: "Renew",        wiki: "Les Engagés" },
  { id: "ecolo",   name: "Ecolo",                  abbr: "Ecolo",   color: "#5AAD39", ep: "Greens/EFA", wiki: "Ecolo" },
  BE.pvda, BE.defi,
  { id: "trump",   name: "TRUMP",                  abbr: "TRUMP",   color: "#1A3D8F", ep: null,         wiki: "TRUMP (political party)" }
];
P["BE-BRU"] = [...P["BE-WAL"].filter(p => p.id !== "trump"), ...P["BE-VLG"].filter(p => !P["BE-WAL"].includes(p))];
P["BE-DG"] = [
  { id: "csp",   name: "Christian Social Party", abbr: "CSP",   color: "#FFCC99", ep: "EPP",        wiki: "Christian Social Party (Belgium)" },
  { id: "prodg", name: "ProDG",                  abbr: "ProDG", color: "#F7A600", ep: null,         wiki: "ProDG (Belgium)" },
  { id: "pff",   name: "Party for Freedom and Progress", abbr: "PFF", color: "#004179", ep: "Renew", wiki: "Perspectives. Freedom. Progress." },
  { id: "sp",    name: "Socialist Party",        abbr: "SP",    color: "#FF0000", ep: "S&D",        wiki: "Socialist Party (Belgium)" },
  { id: "ecolo", name: "Ecolo",                  abbr: "Ecolo", color: "#5AAD39", ep: "Greens/EFA", wiki: "Ecolo" },
  { id: "vivant", name: "Vivant",                abbr: "Vivant", color: "#5B2C83", ep: null,        wiki: "Vivant" }
];

P["LU"] = [
  { id: "csv",   name: "Christian Social People's Party", abbr: "CSV",  color: "#FFC300", ep: "EPP",        wiki: "Christian Social People's Party" },
  { id: "dp",    name: "Democratic Party",                abbr: "DP",   color: "#072747", ep: "Renew",      wiki: "Democratic Party (Luxembourg)" },
  { id: "lsap",  name: "Luxembourg Socialist Workers' Party", abbr: "LSAP", color: "#F10035", ep: "S&D",    wiki: "Luxembourg Socialist Workers' Party" },
  { id: "adr",   name: "Alternative Democratic Reform Party", abbr: "ADR", color: "#00AAE5", ep: "ECR",     wiki: "Alternative Democratic Reform Party" },
  { id: "greng", name: "The Greens",                      abbr: "Déi Gréng", color: "#8EB74A", ep: "Greens/EFA", wiki: "The Greens (Luxembourg)" },
  { id: "piraten", name: "Pirate Party",                  abbr: "Piraten", color: "#993399", ep: "Greens/EFA",      wiki: "Pirate Party Luxembourg" },
  { id: "lenk",  name: "The Left",                        abbr: "Déi Lénk", color: "#8F0109", ep: "Left",   wiki: "The Left (Luxembourg)" },
  { id: "fokus", name: "Fokus",                           abbr: "Fokus", color: "#63C7C7", ep: null,        wiki: "Fokus (Luxembourg)" }
];

/* ---------- Alpine & microstates ---------- */
P["AT"] = [
  { id: "fpo",    name: "Freedom Party of Austria", abbr: "FPÖ",   color: "#0056A2", ep: "PfE",        wiki: "Freedom Party of Austria" },
  { id: "ovp",    name: "Austrian People's Party",  abbr: "ÖVP",   color: "#63C3D0", ep: "EPP",        wiki: "Austrian People's Party" },
  { id: "spo",    name: "Social Democratic Party",  abbr: "SPÖ",   color: "#E42712", ep: "S&D",        wiki: "Social Democratic Party of Austria" },
  { id: "neos",   name: "NEOS",                     abbr: "NEOS",  color: "#CB1667", ep: "Renew",      wiki: "NEOS – The New Austria and Liberal Forum" },
  { id: "gruene", name: "The Greens",               abbr: "Grüne", color: "#87B529", ep: "Greens/EFA", wiki: "The Greens – The Green Alternative" },
  { id: "kpo",    name: "Communist Party of Austria", abbr: "KPÖ", color: "#AA0000", ep: "Left",         wiki: "Communist Party of Austria" },
  { id: "bier",   name: "Beer Party",               abbr: "BIER",  color: "#F2B705", ep: null,         wiki: "Beer Party (Austria)" },
  { id: "mfg",    name: "MFG – Austria",            abbr: "MFG",   color: "#F07E1A", ep: null,         wiki: "MFG Austria – People Freedom Fundamental Rights" }
];
P["CH"] = [
  { id: "svp",   name: "Swiss People's Party",      abbr: "SVP",   color: "#009F4F", ep: null, wiki: "Swiss People's Party" },
  { id: "sp",    name: "Social Democratic Party",   abbr: "SP",    color: "#E4002B", ep: "S&D", wiki: "Social Democratic Party of Switzerland" },
  { id: "fdp",   name: "FDP.The Liberals",          abbr: "FDP",   color: "#0E52A0", ep: "Renew", wiki: "FDP.The Liberals" },
  { id: "mitte", name: "The Centre",                abbr: "Mitte", color: "#FF9B00", ep: "EPP", wiki: "The Centre (political party)" },
  { id: "gps",   name: "Green Party",               abbr: "GPS",   color: "#84B414", ep: "Greens/EFA", wiki: "Green Party of Switzerland" },
  { id: "glp",   name: "Green Liberal Party",       abbr: "GLP",   color: "#B4DC00", ep: "Renew", wiki: "Green Liberal Party of Switzerland" },
  { id: "evp",   name: "Evangelical People's Party", abbr: "EVP",  color: "#EFDA18", ep: "ECR", wiki: "Evangelical People's Party of Switzerland" },
  { id: "edu",   name: "Federal Democratic Union",  abbr: "EDU",   color: "#E2001A", ep: null, wiki: "Federal Democratic Union of Switzerland" },
  { id: "mcg",   name: "Geneva Citizens' Movement", abbr: "MCG",   color: "#CE9D24", ep: null, wiki: "Geneva Citizens' Movement" }
];
P["LI"] = [
  { id: "vu",    name: "Patriotic Union",           abbr: "VU",    color: "#D4003D", ep: "Renew", wiki: "Patriotic Union (Liechtenstein)" },
  { id: "fbp",   name: "Progressive Citizens' Party", abbr: "FBP", color: "#12254A", ep: null, wiki: "Progressive Citizens' Party" },
  { id: "dpl",   name: "Democrats for Liechtenstein", abbr: "DpL", color: "#005EA8", ep: "ECR", wiki: "Democrats for Liechtenstein" },
  { id: "fl",    name: "Free List",                 abbr: "FL",    color: "#009234", ep: null, wiki: "Free List (Liechtenstein)" }
];
P["MC"] = [
  { id: "unm",   name: "Monegasque National Union", abbr: "UNM",   color: "#D21116", ep: null, wiki: "Monegasque National Union" }
];
P["SM"] = [
  { id: "pdcs",  name: "Sammarinese Christian Democratic Party", abbr: "PDCS", color: "#9CB2D8", ep: "EPP", wiki: "Sammarinese Christian Democratic Party" },
  { id: "libera", name: "Libera",                   abbr: "Libera", color: "#E2001A", ep: "Greens/EFA", wiki: "Libera San Marino" },
  { id: "psd",   name: "Party of Socialists and Democrats", abbr: "PSD", color: "#DB4608", ep: "S&D", wiki: "Party of Socialists and Democrats" },
  { id: "rf",    name: "Future Republic",           abbr: "RF",    color: "#223968", ep: "Renew", wiki: "Future Republic" },
  { id: "ar",    name: "Reformist Alliance",        abbr: "AR",    color: "#1F3A93", ep: "S&D", wiki: "it:Alleanza Riformista" },
  { id: "dml",   name: "Domani – Motus Liberi",     abbr: "DML",   color: "#0081C6", ep: "ECR", wiki: "Domani Motus Liberi" }
];
P["AD"] = [
  { id: "da",    name: "Democrats for Andorra",     abbr: "DA",    color: "#EA7A28", ep: "Renew", wiki: "Democrats for Andorra" },
  { id: "psda",  name: "Social Democratic Party",   abbr: "PS",    color: "#E30613", ep: "S&D", wiki: "Social Democratic Party (Andorra)" },
  { id: "ae",    name: "Andorra Endavant",          abbr: "AE",    color: "#1F3A93", ep: null, wiki: "Andorra Endavant" },
  { id: "concord", name: "Concord",                 abbr: "Concòrdia", color: "#7AB648", ep: null, wiki: "Concord (Andorra)" },
  { id: "lda",   name: "Liberals of Andorra",       abbr: "L'A",   color: "#019DC5", ep: "Renew", wiki: "Liberals of Andorra" }
];
P["VA"] = [];  // Vatican City: absolute monarchy, no political parties
P["MT"] = [
  { id: "pl",    name: "Labour Party",              abbr: "PL",    color: "#EE3224", ep: "S&D",        wiki: "Labour Party (Malta)" },
  { id: "pn",    name: "Nationalist Party",         abbr: "PN",    color: "#5087B2", ep: "EPP",        wiki: "Nationalist Party (Malta)" },
  { id: "adpd",  name: "ADPD – The Green Party",    abbr: "ADPD",  color: "#4CB848", ep: "Greens/EFA", wiki: "AD+PD" },
  { id: "momentum", name: "Momentum",               abbr: "Momentum", color: "#5B2C83", ep: "Renew",   wiki: "Momentum (political party)" }
];

/* ======================= NORDICS ======================= */
P["SE"] = [
  { id: "s",  name: "Social Democrats",    abbr: "S",  color: "#ED1B34", ep: "S&D",        wiki: "Swedish Social Democratic Party" },
  { id: "sd", name: "Sweden Democrats",    abbr: "SD", color: "#FEDF09", ep: "ECR",        wiki: "Sweden Democrats" },
  { id: "m",  name: "Moderate Party",      abbr: "M",  color: "#019CDB", ep: "EPP",        wiki: "Moderate Party" },
  { id: "v",  name: "Left Party",          abbr: "V",  color: "#B00000", ep: "Left",       wiki: "Left Party (Sweden)" },
  { id: "c",  name: "Centre Party",        abbr: "C",  color: "#114838", ep: "Renew",      wiki: "Centre Party (Sweden)" },
  { id: "kd", name: "Christian Democrats", abbr: "KD", color: "#231977", ep: "EPP",        wiki: "Christian Democrats (Sweden)" },
  { id: "l",  name: "Liberals",            abbr: "L",  color: "#006AB3", ep: "Renew",      wiki: "Liberals (Sweden)" },
  { id: "mp", name: "Green Party",         abbr: "MP", color: "#2B912C", ep: "Greens/EFA", wiki: "Green Party (Sweden)" },
  { id: "afs", name: "Alternative for Sweden", abbr: "AfS", color: "#19489D", ep: null,      wiki: "Alternative for Sweden" },
  { id: "orebro", name: "Örebro Party",    abbr: "ÖP", color: "#000000", ep: null,         wiki: "Örebro Party" }
];
P["DK"] = [
  { id: "a",  name: "Social Democrats",            abbr: "A", color: "#C82518", ep: "S&D",        wiki: "Social Democrats (Denmark)" },
  { id: "f",  name: "Green Left (SF)",             abbr: "F", color: "#EB94D1", ep: "Greens/EFA", wiki: "Green Left (Denmark)" },
  { id: "v",  name: "Venstre",                     abbr: "V", color: "#01438E", ep: "Renew",      wiki: "Venstre (Denmark)" },
  { id: "i",  name: "Liberal Alliance",            abbr: "I", color: "#3FB2BE", ep: "EPP",         wiki: "Liberal Alliance (Denmark)" },
  { id: "m",  name: "Moderates",                   abbr: "M", color: "#B48CD2", ep: "Renew",      wiki: "Moderates (Denmark)" },
  { id: "c",  name: "Conservative People's Party", abbr: "C", color: "#6B9249", ep: "EPP",        wiki: "Conservative People's Party (Denmark)" },
  { id: "o",  name: "Danish People's Party",       abbr: "O", color: "#FCD03B", ep: "PfE",        wiki: "Danish People's Party" },
  { id: "æ",  name: "Denmark Democrats",           abbr: "Æ", color: "#668DD1", ep: "ECR",        wiki: "Denmark Democrats" },
  { id: "ø",  name: "Red–Green Alliance",          abbr: "Ø", color: "#D80858", ep: "Left",       wiki: "Red–Green Alliance (Denmark)" },
  { id: "b",  name: "Social Liberal Party",        abbr: "B", color: "#733280", ep: "Renew",      wiki: "Danish Social Liberal Party" },
  { id: "å",  name: "The Alternative",             abbr: "Å", color: "#18942D", ep: "Greens/EFA", wiki: "The Alternative (Denmark)" },
  { id: "h",  name: "Citizens' Party",             abbr: "H", color: "#2B72FD", ep: null,         wiki: "Citizens' Party (Denmark)" }
];
P["GL"] = [
  { id: "ia",      name: "Inuit Ataqatigiit", abbr: "IA", color: "#AB2328", ep: "Greens/EFA", wiki: "Inuit Ataqatigiit" },
  { id: "siumut",  name: "Siumut",            abbr: "S",  color: "#ED1C24", ep: "S&D", wiki: "Siumut" },
  { id: "dem",     name: "Democrats",         abbr: "D",  color: "#152D49", ep: "Renew", wiki: "Democrats (Greenland)" },
  { id: "naleraq", name: "Naleraq",           abbr: "N",  color: "#FF6900", ep: null, wiki: "Naleraq" },
  { id: "atassut", name: "Atassut",           abbr: "A",  color: "#2E2C7B", ep: "Renew", wiki: "Atassut" }
];
P["FO"] = [
  { id: "a",  name: "People's Party",          abbr: "A", color: "#00843B", ep: "ECR", wiki: "People's Party (Faroe Islands)" },
  { id: "b",  name: "Union Party",             abbr: "B", color: "#006CB4", ep: "Renew", wiki: "Union Party (Faroe Islands)" },
  { id: "c",  name: "Social Democratic Party", abbr: "C", color: "#D20D44", ep: "S&D", wiki: "Social Democratic Party (Faroe Islands)" },
  { id: "e",  name: "Republic",                abbr: "E", color: "#ABDCBE", ep: null, wiki: "Republic (Faroe Islands)" },
  { id: "f",  name: "Progress",                abbr: "F", color: "#F49B00", ep: null, wiki: "Progress (Faroe Islands)" },
  { id: "h",  name: "Centre Party",            abbr: "H", color: "#0A4168", ep: null, wiki: "Centre Party (Faroe Islands)" },
  { id: "d",  name: "Self-Government Party",   abbr: "D", color: "#E6327F", ep: "Renew", wiki: "Self-Government Party (Faroe Islands)" }
];
P["FI"] = [
  { id: "kok",  name: "National Coalition Party", abbr: "KOK",  color: "#006288", ep: "EPP",        wiki: "National Coalition Party" },
  { id: "ps",   name: "Finns Party",              abbr: "PS",   color: "#FFDE55", ep: "ECR",        wiki: "Finns Party" },
  { id: "sdp",  name: "Social Democratic Party",  abbr: "SDP",  color: "#F54B4B", ep: "S&D",        wiki: "Social Democratic Party of Finland" },
  { id: "kesk", name: "Centre Party",             abbr: "KESK", color: "#3AAD2E", ep: "Renew",      wiki: "Centre Party (Finland)" },
  { id: "vas",  name: "Left Alliance",            abbr: "VAS",  color: "#F00A64", ep: "Left",       wiki: "Left Alliance (Finland)" },
  { id: "vihr", name: "Green League",             abbr: "VIHR", color: "#006845", ep: "Greens/EFA", wiki: "Green League" },
  { id: "rkp",  name: "Swedish People's Party",   abbr: "RKP",  color: "#FFDD93", ep: "Renew",      wiki: "Swedish People's Party of Finland" },
  { id: "kd",   name: "Christian Democrats",      abbr: "KD",   color: "#2B67C9", ep: "EPP",        wiki: "Christian Democrats (Finland)" },
  { id: "liik", name: "Movement Now",             abbr: "Liik", color: "#AE2375", ep: null,         wiki: "Movement Now" }
];
P["AX"] = [
  { id: "lib",  name: "Liberals for Åland",       abbr: "Lib",  color: "#1F66CA", ep: null, wiki: "Liberals for Åland" },
  { id: "c",    name: "Åland Centre",             abbr: "C",    color: "#B1C800", ep: "Renew", wiki: "Åland Centre" },
  { id: "m",    name: "Moderate Coalition for Åland", abbr: "M", color: "#0095DA", ep: null, wiki: "Moderate Coalition for Åland" },
  { id: "s",    name: "Åland Social Democrats",   abbr: "S",    color: "#CA1517", ep: null, wiki: "Åland Social Democrats" },
  { id: "ob",   name: "Non-aligned Coalition",    abbr: "ObS",  color: "#FFEF6A", ep: null, wiki: "Non-aligned Coalition" },
  { id: "aaf",  name: "Future of Åland",          abbr: "ÅF",   color: "#FAA61A", ep: "Greens/EFA", wiki: "Future of Åland" }
];
P["NO"] = [
  { id: "ap",  name: "Labour Party",               abbr: "Ap",  color: "#E11926", ep: "S&D", wiki: "Labour Party (Norway)" },
  { id: "frp", name: "Progress Party",             abbr: "FrP", color: "#004F80", ep: "ECR", wiki: "Progress Party (Norway)" },
  { id: "h",   name: "Conservative Party",         abbr: "H",   color: "#87ADD7", ep: "EPP", wiki: "Conservative Party (Norway)" },
  { id: "sp",  name: "Centre Party",               abbr: "Sp",  color: "#00843D", ep: null, wiki: "Centre Party (Norway)" },
  { id: "sv",  name: "Socialist Left Party",       abbr: "SV",  color: "#B5317C", ep: "Left", wiki: "Socialist Left Party (Norway)" },
  { id: "r",   name: "Red Party",                  abbr: "R",   color: "#871212", ep: null, wiki: "Red Party (Norway)" },
  { id: "mdg", name: "Green Party",                abbr: "MDG", color: "#6A9325", ep: "Greens/EFA", wiki: "Green Party (Norway)" },
  { id: "krf", name: "Christian Democratic Party", abbr: "KrF", color: "#FDED34", ep: "EPP", wiki: "Christian Democratic Party (Norway)" },
  { id: "v",   name: "Liberal Party",              abbr: "V",   color: "#006666", ep: "Renew", wiki: "Liberal Party (Norway)" }
];
P["IS"] = [
  { id: "s",  name: "Social Democratic Alliance", abbr: "S", color: "#ED1400", ep: "S&D", wiki: "Social Democratic Alliance" },
  { id: "d",  name: "Independence Party",         abbr: "D", color: "#00ADEF", ep: "EPP", wiki: "Independence Party (Iceland)" },
  { id: "c",  name: "Liberal Reform Party",       abbr: "C", color: "#FF7D14", ep: "Renew", wiki: "Viðreisn" },
  { id: "f",  name: "People's Party",             abbr: "F", color: "#FFCA3E", ep: null, wiki: "People's Party (Iceland)" },
  { id: "m",  name: "Centre Party",               abbr: "M", color: "#141F6E", ep: "ECR", wiki: "Centre Party (Iceland)" },
  { id: "b",  name: "Progressive Party",          abbr: "B", color: "#9ACD66", ep: null, wiki: "Progressive Party (Iceland)" },
  { id: "v",  name: "Left-Green Movement",        abbr: "V", color: "#00B878", ep: "Left", wiki: "Left-Green Movement" },
  { id: "p",  name: "Pirate Party",               abbr: "P", color: "#976DFF", ep: null, wiki: "Pirate Party (Iceland)" },
  { id: "j",  name: "Socialist Party",            abbr: "J", color: "#EF4839", ep: null, wiki: "Socialist Party of Iceland" }
];

/* ======================= CENTRAL EUROPE ======================= */
P["PL"] = [
  { id: "ko",     name: "Civic Coalition",                      abbr: "KO",     color: "#F68F2D", ep: "EPP",   wiki: "Civic Coalition (Poland)" },
  { id: "pis",    name: "Law and Justice",                      abbr: "PiS",    color: "#263778", ep: "ECR",   wiki: "Law and Justice" },
  { id: "konf",   name: "Confederation Liberty and Independence", abbr: "KWiN", color: "#122746", ep: ["ESN", "PfE"],   wiki: "Confederation Liberty and Independence" }, // MEPs split ESN + PfE
  { id: "kkp",    name: "Confederation of the Polish Crown",    abbr: "KKP",    color: "#A37919", ep: "NI",    wiki: "Confederation of the Polish Crown" },
  { id: "lewica", name: "New Left",                             abbr: "Lewica", color: "#AC145A", ep: "S&D",   wiki: "New Left (Poland)" },
  { id: "psl",    name: "Polish People's Party",                abbr: "PSL",    color: "#1BB100", ep: "EPP",   wiki: "Polish People's Party" },
  { id: "pl2050", name: "Poland 2050",                          abbr: "PL2050", color: "#FAC300", ep: "Renew", wiki: "Poland 2050" },
  { id: "razem",  name: "Left Together",                        abbr: "Razem",  color: "#870F57", ep: "Left",    wiki: "Left Together" },
  { id: "k15",    name: "Kukiz'15",                             abbr: "K'15",   color: "#000000", ep: null,    wiki: "Kukiz'15" },
  { id: "rplus",  name: "R+",                                   abbr: "R+",     color: "#75BAFF", ep: "ECR",    wiki: "Development Plus" },
  { id: "uc",     name: "Centre Union",                         abbr: "UC",     color: "#0B4EA2", ep: "Renew",    wiki: "Centre Union (Poland)" }
];
P["CZ"] = [
  { id: "ano",     name: "ANO 2011",                     abbr: "ANO",    color: "#261060", ep: "PfE",        wiki: "ANO 2011" },
  { id: "ods",     name: "Civic Democratic Party",       abbr: "ODS",    color: "#034EA2", ep: "ECR",        wiki: "Civic Democratic Party (Czech Republic)" },
  { id: "stan",    name: "Mayors and Independents",      abbr: "STAN",   color: "#CD0F69", ep: "EPP",        wiki: "Mayors and Independents" },
  { id: "pirati",  name: "Czech Pirate Party",           abbr: "Piráti", color: "#000000", ep: "Greens/EFA", wiki: "Czech Pirate Party" },
  { id: "spd",     name: "Freedom and Direct Democracy", abbr: "SPD",    color: "#6696AE", ep: "ESN",        wiki: "Freedom and Direct Democracy" },
  { id: "auto",    name: "Motorists for Themselves",     abbr: "AUTO",   color: "#009EE3", ep: "PfE",        wiki: "Motorists for Themselves" },
  { id: "top09",   name: "TOP 09",                       abbr: "TOP 09", color: "#993366", ep: "EPP",        wiki: "TOP 09" },
  { id: "kdu",     name: "KDU-ČSL",                      abbr: "KDU",    color: "#FFDC00", ep: "EPP",        wiki: "KDU-ČSL" },
  { id: "stacilo", name: "Enough!",                      abbr: "Stačilo!", color: "#C4161C", ep: "ESN",      wiki: "Stačilo!" },
  { id: "prisaha", name: "Oath",                         abbr: "Přísaha", color: "#0033FF", ep: null,        wiki: "Přísaha" },
  { id: "sen21",   name: "Senator 21",                   abbr: "SEN 21", color: "#00A2AD", ep: null,         wiki: "Senator 21" },
  { id: "slk",     name: "Mayors for Liberec Region",    abbr: "SLK",    color: "#F39200", ep: null,         wiki: "Mayors for Liberec Region" },
  { id: "zeleni",  name: "Green Party",                  abbr: "Zelení", color: "#00AD43", ep: "Greens/EFA", wiki: "Green Party (Czech Republic)" }
];
P["SK"] = [
  { id: "smer",  name: "Direction – Social Democracy", abbr: "Smer",  color: "#D82222", ep: "NI",    wiki: "Direction – Social Democracy" },
  { id: "ps",    name: "Progressive Slovakia",       abbr: "PS",      color: "#00BDFF", ep: "Renew", wiki: "Progressive Slovakia" },
  { id: "hlas",  name: "Voice – Social Democracy",   abbr: "Hlas",    color: "#830F38", ep: "NI",    wiki: "Voice – Social Democracy" },
  { id: "kdh",   name: "Christian Democratic Movement", abbr: "KDH",  color: "#173A70", ep: "EPP",   wiki: "Christian Democratic Movement" },
  { id: "sas",   name: "Freedom and Solidarity",     abbr: "SaS",     color: "#A7CF35", ep: "ECR",   wiki: "Freedom and Solidarity" },
  { id: "republika", name: "Republic",               abbr: "Republika", color: "#E30512", ep: "ESN", wiki: "Republic (Slovakia)" },
  { id: "sns",   name: "Slovak National Party",      abbr: "SNS",     color: "#253A79", ep: null,    wiki: "Slovak National Party" },
  { id: "slovensko", name: "Slovakia",               abbr: "Slovensko", color: "#42B5C2", ep: "EPP",  wiki: "Slovakia (political party)" },
  { id: "demokrati", name: "Democrats",              abbr: "Demokrati", color: "#50168E", ep: "EPP",  wiki: "Democrats (Slovakia)" },
  { id: "aliancia", name: "Hungarian Alliance",      abbr: "Aliancia", color: "#00843D", ep: "EPP",  wiki: "Hungarian Alliance (Slovak political party)" }
];
P["HU"] = [
  { id: "fidesz",   name: "Fidesz – Hungarian Civic Alliance", abbr: "Fidesz",  color: "#FF6A00", ep: "PfE",        wiki: "Fidesz" },
  { id: "tisza",    name: "Respect and Freedom Party",         abbr: "TISZA",   color: "#88E8FF", ep: "EPP",        wiki: "Respect and Freedom Party" },
  { id: "dk",       name: "Democratic Coalition",              abbr: "DK",      color: "#2A61A4", ep: "S&D",        wiki: "Democratic Coalition (Hungary)" },
  { id: "mihazank", name: "Our Homeland Movement",             abbr: "Mi Hazánk", color: "#688D1B", ep: "ESN",      wiki: "Our Homeland Movement" },
  { id: "mkkp",     name: "Hungarian Two-tailed Dog Party",    abbr: "MKKP",    color: "#808080", ep: null,         wiki: "Hungarian Two-tailed Dog Party" },
  { id: "mszp",     name: "Hungarian Socialist Party",         abbr: "MSZP",    color: "#CC0000", ep: "S&D",        wiki: "Hungarian Socialist Party" },
  { id: "jobbik",   name: "Jobbik",                            abbr: "Jobbik",  color: "#008371", ep: "ECR",         wiki: "Jobbik" },
  { id: "mmm",      name: "Everybody's Hungary Movement",      abbr: "MMM",     color: "#001166", ep: "Renew",         wiki: "Everybody's Hungary Movement" },
  { id: "momentum", name: "Momentum Movement",                 abbr: "Momentum", color: "#8E6FCE", ep: "Renew",     wiki: "Momentum Movement" },
  { id: "lmp",      name: "LMP – Hungary's Green Party",       abbr: "LMP",     color: "#54B586", ep: null,         wiki: "LMP – Hungary's Green Party" },
  { id: "parbeszed", name: "Dialogue – The Greens' Party",     abbr: "Párbeszéd", color: "#39B54A", ep: "Greens/EFA", wiki: "Dialogue – The Greens' Party" }
];
P["SI"] = [
  { id: "gs",    name: "Freedom Movement",           abbr: "GS",    color: "#00569D", ep: "Renew",      wiki: "Freedom Movement (Slovenia)" },
  { id: "sds",   name: "Slovenian Democratic Party", abbr: "SDS",   color: "#FCDC00", ep: "EPP",        wiki: "Slovenian Democratic Party" },
  { id: "sd",    name: "Social Democrats",           abbr: "SD",    color: "#E3000F", ep: "S&D",        wiki: "Social Democrats (Slovenia)" },
  { id: "nsi",   name: "New Slovenia",               abbr: "NSi",   color: "#009AC7", ep: "EPP",        wiki: "New Slovenia" },
  { id: "levica", name: "The Left",                  abbr: "Levica", color: "#E82C25", ep: "Left",      wiki: "The Left (Slovenia)" },
  { id: "vesna", name: "Vesna – Green Party",        abbr: "Vesna", color: "#00A65E", ep: "Greens/EFA", wiki: "Vesna – Green Party" },
  { id: "sls",   name: "Slovenian People's Party",   abbr: "SLS",   color: "#83BE60", ep: "EPP",        wiki: "Slovenian People's Party" },
  { id: "resnica", name: "Resni.ca",                 abbr: "Resni.ca", color: "#7C5199", ep: "ESN",      wiki: "Resni.ca" },
  { id: "demokrati", name: "Democrats of Anže Logar", abbr: "Demokrati", color: "#003F87", ep: null,    wiki: "Democrats (Slovenia)" },
  { id: "pirati", name: "Pirate Party",              abbr: "Pirati", color: "#000000", ep: "Greens/EFA",        wiki: "Pirate Party of Slovenia" }
];
P["HR"] = [
  { id: "hdz",   name: "Croatian Democratic Union",  abbr: "HDZ",   color: "#005BAA", ep: "EPP",        wiki: "Croatian Democratic Union" },
  { id: "sdp",   name: "Social Democratic Party",    abbr: "SDP",   color: "#ED1C24", ep: "S&D",        wiki: "Social Democratic Party of Croatia" },
  { id: "mozemo", name: "We Can!",                   abbr: "Možemo", color: "#C3D746", ep: "Greens/EFA", wiki: "We Can! (Croatia)" },
  { id: "most",  name: "Bridge",                     abbr: "Most",  color: "#F28C00", ep: "ECR",        wiki: "The Bridge (Croatia)" },
  { id: "dp",    name: "Homeland Movement",          abbr: "DP",    color: "#A5A5A5", ep: "ECR",        wiki: "Homeland Movement (Croatia)" },
  { id: "hss",   name: "Croatian Peasant Party",     abbr: "HSS",   color: "#02B14B", ep: "EPP",        wiki: "Croatian Peasant Party" },
  { id: "ids",   name: "Istrian Democratic Assembly", abbr: "IDS",  color: "#0CB14B", ep: "Renew",      wiki: "Istrian Democratic Assembly" },
  { id: "hsls",  name: "Croatian Social Liberal Party", abbr: "HSLS", color: "#F9EB10", ep: "Renew",    wiki: "Croatian Social Liberal Party" },
  { id: "fokus", name: "Focus",                      abbr: "Fokus", color: "#FF6F00", ep: "Renew",      wiki: "Focus (Croatia)" },
  { id: "sdss",  name: "Independent Democratic Serb Party", abbr: "SDSS", color: "#2D3C8C", ep: "S&D",   wiki: "Independent Democratic Serb Party" }
];

/* ======================= BALTICS ======================= */
P["EE"] = [
  { id: "reform", name: "Reform Party",              abbr: "R",     color: "#FFE200", ep: "Renew", wiki: "Estonian Reform Party" },
  { id: "isamaa", name: "Isamaa",                    abbr: "I",     color: "#009CE2", ep: "EPP",   wiki: "Isamaa" },
  { id: "ekre",  name: "Conservative People's Party", abbr: "EKRE", color: "#0063AF", ep: "PfE",    wiki: "Conservative People's Party of Estonia" },
  { id: "kesk",  name: "Centre Party",               abbr: "K",     color: "#007557", ep: ["Renew", "ECR"], wiki: "Estonian Centre Party" },
  { id: "sde",   name: "Social Democratic Party",    abbr: "SDE",   color: "#E10600", ep: "S&D",   wiki: "Social Democratic Party (Estonia)" },
  { id: "e200",  name: "Estonia 200",                abbr: "E200",  color: "#06778D", ep: "Renew", wiki: "Estonia 200" },
  { id: "parem", name: "Parempoolsed",               abbr: "PP",    color: "#FA6100", ep: null,    wiki: "Parempoolsed" }
];
P["LV"] = [
  { id: "jv",    name: "New Unity",                  abbr: "JV",    color: "#6AB647", ep: "EPP",        wiki: "New Unity" },
  { id: "na",    name: "National Alliance",          abbr: "NA",    color: "#932330", ep: "ECR",        wiki: "National Alliance (Latvia)" },
  { id: "zzs",   name: "Union of Greens and Farmers", abbr: "ZZS",  color: "#02723A", ep: ["Renew", "S&D"],         wiki: "Union of Greens and Farmers" },
  { id: "as",    name: "United List",                abbr: "AS",    color: "#FFAC01", ep: "ECR",         wiki: "United List" },
  { id: "prog",  name: "The Progressives",           abbr: "PRO",   color: "#E64632", ep: "Greens/EFA", wiki: "The Progressives (Latvia)" },
  { id: "lpv",   name: "Latvia First",               abbr: "LPV",   color: "#A8343C", ep: "PfE",         wiki: "Latvia First" },
  { id: "stab",  name: "Stability!",                 abbr: "S!",    color: "#F39200", ep: null,         wiki: "For Stability!" },
  { id: "suv",   name: "Sovereign Power",            abbr: "SV",    color: "#6767AB", ep: null,         wiki: "Sovereign Power (Latvia)" }
];
P["LT"] = [
  { id: "lsdp",  name: "Social Democratic Party",    abbr: "LSDP",  color: "#E10514", ep: "S&D",        wiki: "Social Democratic Party of Lithuania" },
  { id: "tslkd", name: "Homeland Union",             abbr: "TS-LKD", color: "#3359A3", ep: "EPP",       wiki: "Homeland Union" },
  { id: "pn",    name: "Dawn of Nemunas",            abbr: "PPNA",  color: "#F25D23", ep: "PfE",         wiki: "Dawn of Nemunas" },
  { id: "dsvl",  name: "Union of Democrats \"For Lithuania\"", abbr: "DSVL", color: "#002060", ep: "Greens/EFA", wiki: "Union of Democrats \"For Lithuania\"" },
  { id: "lvzs",  name: "Farmers and Greens Union",   abbr: "LVŽS",  color: "#00A54F", ep: "ECR", wiki: "Lithuanian Farmers and Greens Union" },
  { id: "ls",    name: "Liberals' Movement",         abbr: "LS",    color: "#FF9300", ep: "Renew",      wiki: "Liberals' Movement (Lithuania)" },
  { id: "lp",    name: "Freedom Party",              abbr: "LP",    color: "#E852CC", ep: "Renew",      wiki: "Freedom Party (Lithuania)" },
  { id: "awpl",  name: "Electoral Action of Poles",  abbr: "LLRA-KŠS", color: "#771725", ep: "ECR",     wiki: "Electoral Action of Poles in Lithuania – Christian Families Alliance" }
];

/* ======================= SOUTH-EASTERN EUROPE ======================= */
P["GR"] = [
  { id: "nd",     name: "New Democracy",               abbr: "ND",     color: "#1B5CC7", ep: "EPP",  wiki: "New Democracy (Greece)" },
  { id: "pasok",  name: "PASOK – Movement for Change", abbr: "PASOK",  color: "#01783D", ep: "S&D",  wiki: "PASOK – Movement for Change" },
  { id: "syriza", name: "SYRIZA",                      abbr: "SYRIZA", color: "#EE808F", ep: "Left", wiki: "Syriza" },
  { id: "kke",    name: "Communist Party of Greece",   abbr: "KKE",    color: "#E30301", ep: "NI",   wiki: "Communist Party of Greece" },
  { id: "el",     name: "Greek Solution",              abbr: "EL",     color: "#6BB6E6", ep: "ECR",  wiki: "Greek Solution" },
  { id: "niki",   name: "Victory",                     abbr: "NIKI",   color: "#910048", ep: "NI",   wiki: "Victory (Greece)" },
  { id: "pe",     name: "Course of Freedom",           abbr: "PE",     color: "#9F1897", ep: null,   wiki: "Course of Freedom" },
  { id: "na",     name: "New Left",                    abbr: "NEAR",   color: "#E11B22", ep: "Left", wiki: "New Left (Greece)" },
  { id: "fl",     name: "Voice of Reason",             abbr: "FL",     color: "#0D5EAF", ep: "PfE",   wiki: "Voice of Reason (political party)" },
  { id: "mera25", name: "MeRA25",                      abbr: "MeRA25", color: "#EF3F24", ep: null,   wiki: "MeRA25" },
  { id: "spartans", name: "Spartans",                  abbr: "Spartans", color: "#1B1B1B", ep: null, wiki: "Spartans (Greek political party)" },
  { id: "dem",    name: "Democrats – Progressive Center", abbr: "DEM", color: "#531BA0", ep: "Renew",   wiki: "Movement for Democracy (Greece)" },
  { id: "sye",    name: "Alliance of Greeks",          abbr: "SE",     color: "#004C97", ep: null,   wiki: "Alliance of Greeks" },
  { id: "paron",  name: "National Rally – PARON",      abbr: "PARON",  color: "#576681", ep: null,   wiki: "National Rally – PARON" },
  { id: "elpida", name: "ELPIDA",                      abbr: "ELPIDA", color: "#00A0E3", ep: null,   wiki: "Hope for Democracy" },
  { id: "elas",   name: "ELAS",                        abbr: "ELAS",   color: "#004B93", ep: null,   wiki: "Greek Left Alliance" }
];
P["CY"] = [
  { id: "disy",  name: "Democratic Rally",           abbr: "DISY",  color: "#1569C7", ep: "EPP",        wiki: "Democratic Rally" },
  { id: "akel",  name: "Progressive Party of Working People", abbr: "AKEL", color: "#B31B1B", ep: "Left", wiki: "Progressive Party of Working People" },
  { id: "elam",  name: "National Popular Front",     abbr: "ELAM",  color: "#1B3664", ep: "ECR",        wiki: "ELAM (Cyprus)" },
  { id: "diko",  name: "Democratic Party",           abbr: "DIKO",  color: "#E07C00", ep: "S&D",        wiki: "Democratic Party (Cyprus)" },
  { id: "dd",    name: "Direct Democracy",           abbr: "DD",    color: "#114576", ep: "NI",         wiki: "Direct Democracy Cyprus" },
  { id: "alma",  name: "ALMA – Citizens for Cyprus", abbr: "ALMA",  color: "#99AC27", ep: "Renew",         wiki: "ALMA – Citizens for Cyprus" },
  { id: "volt",  name: "Volt Cyprus",                abbr: "Volt",  color: "#502379", ep: "Greens/EFA", wiki: "Volt Cyprus" },
  { id: "edek",  name: "Movement for Social Democracy", abbr: "EDEK", color: "#164F46", ep: "S&D",        wiki: "Movement for Social Democracy" },
  { id: "greens", name: "Movement of Ecologists – Citizens' Cooperation", abbr: "KOSP", color: "#0A9748", ep: "Greens/EFA", wiki: "Movement of Ecologists – Citizens' Cooperation" }
];
P["CY-N"] = [
  { id: "ubp",   name: "National Unity Party",       abbr: "UBP",   color: "#FF7F00", ep: "ECR", wiki: "National Unity Party (Northern Cyprus)" },
  { id: "ctp",   name: "Republican Turkish Party",   abbr: "CTP",   color: "#008000", ep: "S&D", wiki: "Republican Turkish Party" },
  { id: "dpn",   name: "Democratic Party",           abbr: "DP",    color: "#E5382B", ep: null, wiki: "Democratic Party (Northern Cyprus)" },
  { id: "hp",    name: "People's Party",             abbr: "HP",    color: "#254561", ep: null, wiki: "People's Party (Northern Cyprus)" },
  { id: "tdp",   name: "Communal Democracy Party",   abbr: "TDP",   color: "#0D1AAF", ep: null, wiki: "Communal Democracy Party" },
  { id: "ydp",   name: "Rebirth Party",              abbr: "YDP",   color: "#00CCFF", ep: null, wiki: "Rebirth Party (Northern Cyprus)" }
];
P["BG"] = [
  { id: "gerb",  name: "GERB",                       abbr: "GERB",  color: "#0054A6", ep: "EPP",   wiki: "GERB" },
  { id: "pp",    name: "We Continue the Change",     abbr: "PP",    color: "#1A2DB8", ep: "Renew", wiki: "We Continue the Change" },
  { id: "db",    name: "Democratic Bulgaria",        abbr: "DB",    color: "#004A80", ep: "EPP",   wiki: "Democratic Bulgaria" },
  { id: "vaz",   name: "Revival",                    abbr: "V",     color: "#C8102E", ep: "ESN",   wiki: "Revival (Bulgaria)" },
  { id: "dps",   name: "DPS – New Beginning",        abbr: "DPS",   color: "#0065B7", ep: "ECR",   wiki: "Movement for Rights and Freedoms" },
  { id: "aps",   name: "Alliance for Rights and Freedoms", abbr: "APS", color: "#C55AD3", ep: "Renew", wiki: "Alliance for Rights and Freedoms" },
  { id: "bsp",   name: "Bulgarian Socialist Party",  abbr: "BSP",   color: "#D61920", ep: "S&D",   wiki: "Bulgarian Socialist Party" },
  { id: "itn",   name: "There Is Such a People",     abbr: "ITN",   color: "#4BB7DE", ep: "ECR",   wiki: "There Is Such a People" },
  { id: "mech",  name: "Morality, Unity, Honour",    abbr: "MECh",  color: "#1A2C44", ep: null,    wiki: "Morality, Unity, Honour" },
  { id: "velichie", name: "Greatness",               abbr: "Velichie", color: "#AC2225", ep: null, wiki: "Velichie" }
];
P["RO"] = [
  { id: "psd",   name: "Social Democratic Party",             abbr: "PSD",   color: "#EF3340", ep: "S&D",   wiki: "Social Democratic Party (Romania)" },
  { id: "pnl",   name: "National Liberal Party",              abbr: "PNL",   color: "#FDE000", ep: "EPP",   wiki: "National Liberal Party (Romania)" },
  { id: "aur",   name: "Alliance for the Union of Romanians", abbr: "AUR",   color: "#FCB21F", ep: "ECR",   wiki: "Alliance for the Union of Romanians" },
  { id: "usr",   name: "Save Romania Union",                  abbr: "USR",   color: "#00AAE7", ep: "Renew", wiki: "Save Romania Union" },
  { id: "udmr",  name: "Democratic Alliance of Hungarians",   abbr: "UDMR",  color: "#00833E", ep: "EPP",   wiki: "Democratic Alliance of Hungarians in Romania" },
  { id: "sos",   name: "S.O.S. Romania",                      abbr: "SOS",   color: "#4DA9DA", ep: "NI",    wiki: "S.O.S. Romania" },
  { id: "pot",   name: "Party of Young People",               abbr: "POT",   color: "#330099", ep: "ECR",    wiki: "Party of Young People" },
  { id: "pace",  name: "Peace – Romania First",               abbr: "PACE",  color: "#F44B1D", ep: null,    wiki: "Peace – Romania First" },
  { id: "sens",  name: "Health Education Nature Sustainability Party", abbr: "SENS", color: "#A2DA5A", ep: "Greens/EFA", wiki: "Health Education Nature Sustainability Party" },
  { id: "psdu",  name: "United Social Democratic Party",      abbr: "PSDU",  color: "#623A9D", ep: null,    wiki: "United Social Democratic Party (Romania)" },
  { id: "fd",    name: "Force of the Right",                  abbr: "FD",    color: "#08510A", ep: "EPP",    wiki: "Force of the Right" },
  { id: "reper", name: "Renewing Romania's European Project", abbr: "REPER", color: "#C40075", ep: "Renew", wiki: "Renewing Romania's European Project" }
];
P["MD"] = [
  { id: "pas",   name: "Party of Action and Solidarity", abbr: "PAS",  color: "#FFDD00", ep: "EPP", wiki: "Party of Action and Solidarity" },
  { id: "psrm",  name: "Party of Socialists",            abbr: "PSRM", color: "#9C162E", ep: null, wiki: "Party of Socialists of the Republic of Moldova" },
  { id: "pcrm",  name: "Party of Communists",            abbr: "PCRM", color: "#C00302", ep: "Left", wiki: "Party of Communists of the Republic of Moldova" },
  { id: "ba",    name: "Alternative Bloc",               abbr: "Alternativa", color: "#086858", ep: null, wiki: "Alternative (political bloc)" },
  { id: "pn",    name: "Our Party",                      abbr: "PN",   color: "#2680FA", ep: null, wiki: "Our Party (Moldova)" },
  { id: "ppda",  name: "Democracy at Home",              abbr: "PPDA", color: "#24247A", ep: "ECR", wiki: "Democracy at Home Party" }
];
P["MD-TR"] = [
  { id: "obnovlenie", name: "Renewal",                   abbr: "Obnovlenie", color: "#00A64F", ep: null, wiki: "Renewal (Transnistria)" }
];
P["RS"] = [
  { id: "studlist", name: "Student List",                abbr: "SL",    color: "#A81A32", ep: null, wiki: "Student List" },
  { id: "sns",   name: "Serbian Progressive Party",      abbr: "SNS",   color: "#242970", ep: "EPP", wiki: "Serbian Progressive Party" },
  { id: "sps",   name: "Socialist Party of Serbia",      abbr: "SPS",   color: "#EB1B23", ep: null, wiki: "Socialist Party of Serbia" },
  { id: "ssp",   name: "Party of Freedom and Justice",   abbr: "SSP",   color: "#DB2927", ep: "S&D", wiki: "Party of Freedom and Justice" },
  { id: "zlf",   name: "Green–Left Front",               abbr: "ZLF",   color: "#015E50", ep: "Greens/EFA", wiki: "Green–Left Front" },
  { id: "kp",    name: "Kreni-Promeni",                   abbr: "KP", color: "#FDB913", ep: null, wiki: "Kreni-Promeni" },
  { id: "nps",   name: "People's Movement of Serbia",    abbr: "NPS",   color: "#235FCF", ep: null, wiki: "People's Movement of Serbia" },
  { id: "dss",   name: "Democratic Party of Serbia",     abbr: "DSS",   color: "#126180", ep: null, wiki: "Democratic Party of Serbia" },
  { id: "ds",    name: "Democratic Party",               abbr: "DS",    color: "#FFF500", ep: "S&D", wiki: "Democratic Party (Serbia)" },
  { id: "svm",   name: "Alliance of Vojvodina Hungarians", abbr: "VMSZ", color: "#00732B", ep: "EPP", wiki: "Alliance of Vojvodina Hungarians" },
  { id: "srce",  name: "Serbia Centre",                  abbr: "SRCE",  color: "#364FA3", ep: null, wiki: "Serbia Centre" }
];
P["BA"] = [
  { id: "sda",   name: "Party of Democratic Action",     abbr: "SDA",   color: "#00A859", ep: "EPP", wiki: "Party of Democratic Action" },
  { id: "sdp",   name: "Social Democratic Party",        abbr: "SDP",   color: "#FF0000", ep: "S&D", wiki: "Social Democratic Party of Bosnia and Herzegovina" },
  { id: "hdzbih", name: "Croatian Democratic Union of BiH", abbr: "HDZ BiH", color: "#0064AA", ep: "EPP", wiki: "Croatian Democratic Union of Bosnia and Herzegovina" },
  { id: "nip",   name: "People and Justice",             abbr: "NiP",   color: "#142C4C", ep: null, wiki: "People and Justice" },
  { id: "ns",    name: "Our Party",                      abbr: "NS",    color: "#FA451F", ep: "Renew", wiki: "Our Party (Bosnia and Herzegovina)" },
  { id: "df",    name: "Democratic Front",               abbr: "DF",    color: "#F37A20", ep: null, wiki: "Democratic Front (Bosnia and Herzegovina)" },
  { id: "snsd",  name: "Alliance of Independent Social Democrats", abbr: "SNSD", color: "#C40000", ep: null, wiki: "Alliance of Independent Social Democrats" }
];
P["BA-SRP"] = [
  { id: "snsd",  name: "Alliance of Independent Social Democrats", abbr: "SNSD", color: "#C40000", ep: null, wiki: "Alliance of Independent Social Democrats" },
  { id: "sds",   name: "Serb Democratic Party",          abbr: "SDS",   color: "#38659C", ep: null, wiki: "Serb Democratic Party (Bosnia and Herzegovina)" },
  { id: "pdp",   name: "Party of Democratic Progress",   abbr: "PDP",   color: "#343399", ep: "EPP", wiki: "Party of Democratic Progress" },
  { id: "dns",   name: "Democratic People's Alliance",   abbr: "DNS",   color: "#2B0E72", ep: null, wiki: "Democratic People's Alliance" },
  { id: "sp",    name: "Socialist Party",                abbr: "SP",    color: "#E2001A", ep: null, wiki: "Socialist Party (Republika Srpska)" }
];
P["ME"] = [
  { id: "pes",   name: "Europe Now!",                    abbr: "PES",   color: "#F1C851", ep: "EPP", wiki: "Europe Now!" },
  { id: "dps",   name: "Democratic Party of Socialists", abbr: "DPS",   color: "#F58634", ep: "S&D", wiki: "Democratic Party of Socialists of Montenegro" },
  { id: "nsd",   name: "New Serb Democracy",             abbr: "NSD",   color: "#163868", ep: null, wiki: "New Serb Democracy" },
  { id: "dnp",   name: "Democratic People's Party",      abbr: "DNP",   color: "#6CB4EE", ep: null, wiki: "Democratic People's Party (Montenegro)" },
  { id: "dcg",   name: "Democratic Montenegro",          abbr: "DCG",   color: "#F5911D", ep: "EPP", wiki: "Democratic Montenegro" },
  { id: "bs",    name: "Bosniak Party",                  abbr: "BS",    color: "#0B9444", ep: "EPP", wiki: "Bosniak Party" },
  { id: "ura",   name: "United Reform Action",           abbr: "URA",   color: "#00CC55", ep: "Greens/EFA", wiki: "United Reform Action" },
  { id: "snp",   name: "Socialist People's Party",       abbr: "SNP",   color: "#00A2E4", ep: "S&D", wiki: "Socialist People's Party of Montenegro" }
];
P["XK"] = [
  { id: "vv",    name: "Vetëvendosje",                   abbr: "VV",    color: "#CC0033", ep: "S&D", wiki: "Vetëvendosje" },
  { id: "pdk",   name: "Democratic Party of Kosovo",     abbr: "PDK",   color: "#2E96D2", ep: "Renew", wiki: "Democratic Party of Kosovo" },
  { id: "ldk",   name: "Democratic League of Kosovo",    abbr: "LDK",   color: "#F37476", ep: "EPP", wiki: "Democratic League of Kosovo" },
  { id: "aak",   name: "Alliance for the Future of Kosovo", abbr: "AAK", color: "#03112C", ep: null, wiki: "Alliance for the Future of Kosovo" },
  { id: "sl",    name: "Serb List",                      abbr: "SL",    color: "#173968", ep: "EPP", wiki: "Serb List (Kosovo)" }
];
P["MK"] = [
  { id: "vmro",  name: "VMRO-DPMNE",                     abbr: "VMRO-DPMNE", color: "#E2001A", ep: "EPP", wiki: "VMRO-DPMNE" },
  { id: "sdsm",  name: "Social Democratic Union",        abbr: "SDSM",  color: "#063A73", ep: "S&D", wiki: "Social Democratic Union of Macedonia" },
  { id: "dui",   name: "Democratic Union for Integration", abbr: "DUI", color: "#344B9B", ep: "S&D", wiki: "Democratic Union for Integration" },
  { id: "vlen",  name: "VLEN Coalition",                 abbr: "VLEN",  color: "#A5021F", ep: null, wiki: "VLEN Coalition" },
  { id: "levica", name: "Levica",                        abbr: "Levica", color: "#B22222", ep: null, wiki: "Levica (North Macedonia)" },
  { id: "znam",  name: "ZNAM",                           abbr: "ZNAM",  color: "#416DB4", ep: null, wiki: "For Our Macedonia" }
];
P["AL"] = [
  { id: "ps",    name: "Socialist Party",                abbr: "PS",    color: "#5E3894", ep: "S&D", wiki: "Socialist Party of Albania" },
  { id: "pd",    name: "Democratic Party",               abbr: "PD",    color: "#00529C", ep: "EPP", wiki: "Democratic Party of Albania" },
  { id: "pl",    name: "Freedom Party",                  abbr: "PL",    color: "#C02428", ep: null, wiki: "Freedom Party of Albania" },
  { id: "mundesia", name: "Opportunity Party",           abbr: "Mundësia", color: "#FF9F00", ep: null, wiki: "Opportunity Party (Albania)" },
  { id: "nsb",   name: "Albania Becomes",                abbr: "NSB",   color: "#F57F20", ep: null, wiki: "Lëvizja Shqipëria Bëhet" },
  { id: "pdiu",  name: "Party for Justice, Integration and Unity", abbr: "PDIU", color: "#009EE2", ep: null, wiki: "Party for Justice, Integration and Unity" }
];

/* ======================= EASTERN EUROPE & CAUCASUS ======================= */
P["UA"] = [
  { id: "sn",    name: "Servant of the People",          abbr: "SN",    color: "#38B34A", ep: "Renew", wiki: "Servant of the People (political party)" },
  { id: "es",    name: "European Solidarity",            abbr: "YeS",   color: "#1B3892", ep: "EPP", wiki: "European Solidarity" },
  { id: "bat",   name: "Batkivshchyna",                  abbr: "Batk.", color: "#ED1C24", ep: "EPP", wiki: "Batkivshchyna" },
  { id: "holos", name: "Holos",                          abbr: "Holos", color: "#FA4616", ep: "Renew", wiki: "Holos (political party)" },
  { id: "zm",    name: "For the Future",                 abbr: "ZM",    color: "#5C068C", ep: "ECR", wiki: "For the Future (political party)" },
  { id: "svoboda", name: "Svoboda",                      abbr: "Svoboda", color: "#0E294D", ep: null, wiki: "Svoboda (political party)" },
  { id: "rp",    name: "Radical Party",                  abbr: "RP",    color: "#F3534D", ep: null, wiki: "Radical Party of Oleh Liashko" }
];
P["BY"] = [
  { id: "br",    name: "Belaya Rus",                     abbr: "BR",    color: "#C8102E", ep: null, wiki: "Belaya Rus" },
  { id: "kpb",   name: "Communist Party of Belarus",     abbr: "KPB",   color: "#D30400", ep: null, wiki: "Communist Party of Belarus" },
  { id: "ldpb",  name: "Liberal Democratic Party",       abbr: "LDPB",  color: "#011E41", ep: null, wiki: "Liberal Democratic Party of Belarus" },
  { id: "rptc",  name: "Republican Party of Labour and Justice", abbr: "RPTS", color: "#DE7673", ep: null, wiki: "Republican Party of Labour and Justice" }
];
P["RU"] = [
  { id: "er",    name: "United Russia",                  abbr: "ER",    color: "#2E4EA4", ep: null, wiki: "United Russia" },
  { id: "kprf",  name: "Communist Party",                abbr: "KPRF",  color: "#CC1111", ep: null, wiki: "Communist Party of the Russian Federation" },
  { id: "ldpr",  name: "Liberal Democratic Party",       abbr: "LDPR",  color: "#4488CC", ep: null, wiki: "Liberal Democratic Party of Russia" },
  { id: "sr",    name: "A Just Russia – For Truth",      abbr: "SRZP",  color: "#FFC003", ep: null, wiki: "A Just Russia – For Truth" },
  { id: "nl",    name: "New People",                     abbr: "NL",    color: "#00C4D4", ep: null, wiki: "New People (Russia)" },
  { id: "yabloko", name: "Yabloko",                      abbr: "Yabloko", color: "#00A23D", ep: null, wiki: "Yabloko" }
];
P["TR"] = [
  { id: "akp",   name: "Justice and Development Party",  abbr: "AK Parti", color: "#FDA000", ep: null, wiki: "Justice and Development Party (Turkey)" },
  { id: "yeni",  name: "New Party",                      abbr: "Yeni",  color: "#ED1C24", ep: null, wiki: "New Party (Turkey, 2026)" },
  { id: "chp",   name: "Republican People's Party",      abbr: "CHP",   color: "#ED1C24", ep: "S&D", wiki: "Republican People's Party" },
  { id: "mhp",   name: "Nationalist Movement Party",     abbr: "MHP",   color: "#C83737", ep: null, wiki: "Nationalist Movement Party" },
  { id: "dem",   name: "Peoples' Equality and Democracy Party", abbr: "DEM", color: "#74489D", ep: "S&D", wiki: "Peoples' Equality and Democracy Party" },
  { id: "iyi",   name: "Good Party",                     abbr: "İYİ",   color: "#3DB5E6", ep: "Renew", wiki: "Good Party" },
  { id: "yrp",   name: "New Welfare Party",              abbr: "YRP",   color: "#474647", ep: null, wiki: "New Welfare Party" },
  { id: "zafer", name: "Victory Party",                  abbr: "Zafer", color: "#373736", ep: null, wiki: "Victory Party (Turkey)" },
  { id: "deva",  name: "Democracy and Progress Party",   abbr: "DEVA",  color: "#0069A7", ep: null, wiki: "Democracy and Progress Party" },
  { id: "gelecek", name: "Future Party",                 abbr: "Gelecek", color: "#2DB34A", ep: null, wiki: "Future Party (Turkey)" },
  { id: "saadet", name: "Felicity Party",                abbr: "SP",    color: "#FF2E84", ep: null, wiki: "Felicity Party" },
  { id: "tip",   name: "Workers' Party of Turkey",       abbr: "TİP",   color: "#B71C1C", ep: null, wiki: "Workers' Party of Turkey (2017)" }
];
P["GE"] = [
  { id: "gd",    name: "Georgian Dream",                 abbr: "GD",    color: "#27509C", ep: "PfE", wiki: "Georgian Dream" },
  { id: "unm",   name: "United National Movement",       abbr: "UNM",   color: "#BC0000", ep: "EPP", wiki: "United National Movement (Georgia)" },
  { id: "cfc",   name: "Coalition for Change",           abbr: "CfC",   color: "#0D5E48", ep: "Renew", wiki: "Coalition for Change (Georgia)" },
  { id: "sg",    name: "Strong Georgia",                 abbr: "SG",    color: "#FBAF12", ep: "Renew", wiki: "Strong Georgia" },
  { id: "gfg",   name: "For Georgia",                    abbr: "FG",    color: "#4B2A75", ep: null, wiki: "For Georgia" },
  { id: "girchi", name: "Girchi",                        abbr: "Girchi", color: "#327F37", ep: null, wiki: "Girchi" }
];
P["GE-AB"] = [
  { id: "amtsakhara", name: "Amtsakhara",                abbr: "Amtsakhara", color: "#FE2726", ep: null, wiki: "Amtsakhara" },
  { id: "fnua",  name: "Forum for the National Unity of Abkhazia", abbr: "FNUA", color: "#368118", ep: null, wiki: "Forum for the National Unity of Abkhazia" }
];
P["GE-SO"] = [
  { id: "uo",    name: "United Ossetia",                 abbr: "UO",    color: "#3498DB", ep: null, wiki: "United Ossetia" },
  { id: "nykhas", name: "Nykhas",                        abbr: "Nykhas", color: "#13193B", ep: null, wiki: "Nykhas" }
];
P["AM"] = [
  { id: "cc",    name: "Civil Contract",                 abbr: "CC",    color: "#5169B1", ep: null, wiki: "Civil Contract (Armenia)" },
  { id: "aa",    name: "Armenia Alliance",               abbr: "HD",    color: "#1D2E69", ep: null, wiki: "Armenia Alliance" },
  { id: "pa",    name: "I Have Honor Alliance",          abbr: "PA",    color: "#D9222A", ep: null, wiki: "I Have Honor Alliance" },
  { id: "arf",   name: "Armenian Revolutionary Federation", abbr: "ARF", color: "#AA0000", ep: "S&D", wiki: "Armenian Revolutionary Federation" },
  { id: "bha",   name: "Prosperous Armenia",             abbr: "BHK",   color: "#183883", ep: null, wiki: "Prosperous Armenia" },
  { id: "strong", name: "Strong Armenia",                abbr: "SA",    color: "#001489", ep: null, wiki: "Strong Armenia" }
];
P["AZ"] = [
  { id: "yap",   name: "New Azerbaijan Party",           abbr: "YAP",   color: "#0075C1", ep: "ECR", wiki: "New Azerbaijan Party" },
  { id: "musavat", name: "Musavat",                      abbr: "Musavat", color: "#3BB9FF", ep: "Renew", wiki: "Musavat" },
  { id: "apfp",  name: "Azerbaijani Popular Front Party", abbr: "AXCP", color: "#5C5858", ep: "ECR", wiki: "Azerbaijani Popular Front Party" },
  { id: "cssp",  name: "Civic Solidarity Party",         abbr: "VHP",   color: "#0F88C9", ep: null, wiki: "Civic Solidarity Party" }
];
P["AZ-NK"] = [  // Artsakh: parliament in exile; parties from the 2020 election
  { id: "fm",    name: "Free Motherland",                   abbr: "AH",   color: "#F7931E", ep: null, wiki: "Free Motherland" },
  { id: "um",    name: "United Motherland",                 abbr: "MH",   color: "#1F4E9D", ep: null, wiki: "United Motherland" },
  { id: "arf",   name: "Armenian Revolutionary Federation", abbr: "ARF",  color: "#E2001A", ep: "S&D", wiki: "Armenian Revolutionary Federation" },
  { id: "just",  name: "Justice",                           abbr: "Ardarutyun", color: "#6A1B9A", ep: null, wiki: "Justice (Artsakh)" },
  { id: "dpa",   name: "Democratic Party of Artsakh",       abbr: "DPA",  color: "#0072BC", ep: "Greens/EFA", wiki: "Democratic Party of Artsakh" }
];
P["KZ"] = [
  { id: "adilet", name: "Ädilet",                        abbr: "Ädilet", color: "#00AEEF", ep: null, wiki: "Ädilet (political party)" },
  { id: "auyl",  name: "Auyl People's Democratic Patriotic Party", abbr: "Auyl", color: "#0A5B2D", ep: null, wiki: "Auyl People's Democratic Patriotic Party" },
  { id: "respublica", name: "Respublica",                abbr: "Respublica", color: "#F28C00", ep: null, wiki: "Respublica (Kazakhstan)" },
  { id: "akzhol", name: "Ak Zhol Democratic Party",      abbr: "Ak Zhol", color: "#043381", ep: null, wiki: "Ak Zhol Democratic Party" },
  { id: "ppk",   name: "People's Party of Kazakhstan",   abbr: "QHP",   color: "#DC0F2D", ep: null, wiki: "People's Party of Kazakhstan" },
  { id: "nsdp",  name: "Nationwide Social Democratic Party", abbr: "JSDP", color: "#0045AF", ep: null, wiki: "Nationwide Social Democratic Party" }
];

/* ======================= ADDITIONS (from review notes) =======================
   color "#777777" = not set yet; filled in from Wikipedia or the logo by tools/fill-colors.mjs */
P["BE-BRU"] = P["BE-BRU"].filter(p => p.id !== "pvdanl");   // Brussels keeps the French-language PTB entry
const add = (key, list) => {
  const e = P[key];
  const arr = Array.isArray(e) ? e : e.parties;
  for (const [id, name, abbr, wiki, ep, color] of list)
    arr.push({ id, name, abbr, color: color || "#777777", ep: ep || null, wiki: wiki || null });
};
const SHARED_BA = {};

add("ES", [
  ["ie", "Spanish Left", "IE", "Izquierda Española", null, "#FF3227"],
  ["d21", "Democracia 21", "D21", "Democracia 21", null, "#FFE900"]
]);
add("EE", [
  ["koos", "Together", "KOOS", "Together (Estonian political party)", null, "#005BAA"],
  ["eer", "Estonian Greens", "EER", "Estonian Greens", "Greens/EFA", "#96C93D"],
  ["erk", "Estonian Nationalists and Conservatives", "ERK", "Estonian Nationalists and Conservatives", null, "#CFA14A"]
]);
add("LV", [
  ["mmn", "We Change the Rules", "MMN", "We Change the Rules", null, "#000000"],
  ["la", "For Latvia's Development", "LA", "For Latvia's Development", "Renew", "#FFDD00"],
  ["saskana", "Harmony", "S", "Social Democratic Party \"Harmony\"", "S&D", "#EF1C27"]
]);
add("LT", [
  ["nacs", "National Alliance", "NS", "National Alliance (Lithuania)", null, "#BB2212"],
  ["plt", "Centre-Right Union", "CRU", "Centre-Right Union", null, "#274492"],
  ["tts", "People and Justice Union", "TTS", "People and Justice Union", "ESN", "#013861"]
]);
add("SI", [
  ["prerod", "Prerod", "Prerod", "Prerod", "Greens/EFA", "#6E288F"],
  ["sns", "Slovenian National Party", "SNS", "Slovenian National Party", null, "#221F1F"],
  ["mi", "We, Socialists!", "Mi", "We, Socialists!", null, "#EE4323"]
]);
add("HU", [ ["kdnp", "Christian Democratic People's Party", "KDNP", "Christian Democratic People's Party (Hungary)", "PfE", "#938862"] ]);
add("SK", [
  ["lsns", "Kotleba – People's Party Our Slovakia", "ĽSNS", "Kotleba – People's Party Our Slovakia", null, "#2B7C2E"],
  ["patriot", "Slovak Patriot", "SP", "Slovak Patriot", null, "#E30511"],
  ["zl", "For the People", "ZL", "For the People (Slovakia)", "EPP", "#22468D"],
  ["nova", "NOVA", "NOVA", "NOVA (Slovakia)", null, "#D01E25"],
  ["ku", "Christian Union", "KÚ", "Christian Union (Slovakia)", "ECR", "#FDB933"],
  ["smerodina", "We Are Family", "Sme Rodina", "We Are Family (Slovakia)", null, "#164194"]
]);
add("PL", [
  ["zieloni", "The Greens", "Zieloni", "The Greens (Poland)", "Greens/EFA", "#6CB41E"],
  ["cdp", "Centre for Poland", "CdP", "Centre for Poland", null, "#0D3570"],
  ["onrp", "ONRP", "ONRP", "Renewal of the Republic of Poland", "ECR", "#272427"],
  ["wr", "Free Republicans", "WR", "Free Republicans (party)", "ECR", "#1E3A6E"],
  ["wid", "WiD", "WiD", "Wolność i Dobrobyt", null, "#E2341D"]
]);
add("BY", [  // Coordination Council (in exile)
  ["latushka", "Coalition of Pavel Latushka and the Movement \"For Freedom\"", "Latushka", "Coordination Council (Belarus)", null, "#C8102E"],
  ["eurchoice", "European Choice", "EV", "be:Еўрапейскі выбар", null, "#003399"],
  ["volya", "Volya", "Volya", "Coordination Council (Belarus)", null, "#D81B60"],
  ["nastup", "Nastup", "Nastup", "Coordination Council (Belarus)", null, "#00897B"],
  ["ucp", "United Civic Party", "AGP", "United Civic Party of Belarus", "EPP", "#DB000F"],
  ["nebojsia", "Stop Being Afraid", "SBA", "Coordination Council (Belarus)", null, "#6A1B9A"],
  ["tvajholas", "Your Voice", "YV", "Coordination Council (Belarus)", null, "#F57C00"],
  ["bya", "Belarusians of Action", "BoA", "Coordination Council (Belarus)", null, "#455A64"]
]);
add("UA", [
  ["rou", "Restoration of Ukraine", "RoU", "Restoration of Ukraine", null, "#FFDD00"],
  ["dovira", "Dovira", "Dovira", "Dovira", null, "#1A9DAA"],
  ["sic", "Strength and Honor", "SiCh", "Strength and Honor", null, "#19327B"],
  ["uoh", "Ukraine is Our Home", "UNH", "Ukraine is Our Home", null, "#F4C711"],
  ["usg", "Ukrainian Strategy of Groysman", "USG", "Ukrainian Strategy of Groysman", null, "#F2A900"],
  ["nk", "National Corps", "NK", "National Corps", null, "#020233"],
  ["udar", "UDAR", "UDAR", "UDAR", "EPP", "#C93732"],
  ["smart", "Smart Politics", "RP", "Smart Politics (Ukraine)", null, "#00264A"],
  ["strong", "Strong Ukraine", "SU", "Strong Ukraine", null, "#0080FF"],
  ["samopomich", "Self Reliance", "Samopomich", "Self Reliance (political party)", "EPP", "#5DBB63"],
  ["propozytsia", "Proposition", "Propozytsia", "Proposition (political party)", null, "#0060A2"],
  ["zaluzhnyi", "Party of Zaluzhnyi", "Zaluzhnyi", "Valerii Zaluzhnyi", null, "#2E5E3E"],
  ["fedorov", "Party of Fedorov", "Fedorov", "Mykhailo Fedorov", null, "#1E88E5"],
  ["budanov", "Party of Budanov", "Budanov", "Kyrylo Budanov", null, "#37474F"],
  ["prytula", "Party of Serhiy Prytula", "Prytula", "Serhiy Prytula", null, "#F9A825"],
  ["azov", "Party of Prokopenko (Azov)", "Prokopenko Azov", "Denys Prokopenko", null, "#1C3F94"],
  ["usyk", "Party of Usyk", "Usyk", "Oleksandr Usyk", null, "#0057B7"],
  ["goncharenko", "Party of Goncharenko", "Goncharenko", "Oleksiy Goncharenko", null, "#E65100"]
]);
add("MD-TR", [ ["pcp", "Transnistrian Communist Party", "PCP", "Transnistrian Communist Party", null, "#CD0001"] ]);
add("MD", [
  ["pdad", "Dignity and Truth Platform", "PPDA", "Dignity and Truth Platform Party", "EPP", "#5E0C06"],
  ["mna", "National Alternative Movement", "MAN", "National Alternative Movement", null, "#0F7B61"],
  ["pacc", "PAC-CC", "PAC-CC", "Common Action Party – Civil Congress", null, "#5B5B5B"],
  ["pvm", "PVM", "PVM", "Future of Moldova Party", null, "#FF7900"],
  ["psde", "European Social Democratic Party", "PSDE", "European Social Democratic Party", "S&D", "#D93029"]
]);
add("HR", [
  ["hns", "Croatian People's Party – Liberal Democrats", "HNS", "Croatian People's Party – Liberal Democrats", "Renew", "#FF931E"],
  ["hsu", "Croatian Party of Pensioners", "HSU", "Croatian Party of Pensioners", null, "#004B88"],
  ["drito", "Drito", "Drito", "Drito (political party)", null, "#F9AE42"],
  ["centar", "Centre", "Centar", "Centre (Croatian political party)", "Renew", "#0A7AC2"],
  ["nps", "Independent Platform of the North", "NPS", "Independent Platform of the North", null, "#2C9180"],
  ["glas", "Civic Liberal Alliance", "GLAS", "Civic Liberal Alliance", "Renew", "#067CBF"],
  ["hs", "Croatian Sovereignists", "HS", "Croatian Sovereignists", "ECR", "#033E7C"],
  ["dosip", "DOSIP", "DOSIP", "Dalija Orešković and People with a First and Last Name", null, "#CF1F61"],
  ["rf", "Workers' Front", "RF", "Workers' Front (Croatia)", "Left", "#CC0000"],
  ["domino", "DOMiNO", "DOMiNO", "Home and National Rally", "ECR", "#000000"],
  ["pip", "Law and Justice", "PiP", "Law and Justice (Croatia)", null, "#203D71"]
]);
const baNew = [
  ["demos", "Democratic Union", "DEMOS", "Democratic Union (Bosnia and Herzegovina)", null, "#ED1C24"],
  ["us", "United Srpska", "US", "United Srpska", null, "#0B4877"],
  ["zpr", "For Justice and Order", "ZPR", "For Justice and Order", null, "#2456A6"]
];
add("BA-SRP", [
  ...baNew,
  ["npsrs", "People's Movement of Srpska", "NPS", null, null, "#1F4E9D"]
]);
P["BA-SRP"].push(...P["BA"].filter(p => ["sdp", "sda"].includes(p.id)));
add("BA-SRP", [ ["bhz", "BHZ", "BHZ", "bs:Bosanskohercegovački zeleni", null, "#479335"] ]);
add("BA", [
  ...baNew,
  ["bhi", "Bosnian-Herzegovinian Initiative", "BHI", "Bosnian-Herzegovinian Initiative", null, "#1520A6"],
  ["gs", "Civic Alliance", "GS", "Civic Alliance (Bosnia and Herzegovina)", null, "#F0D418"],
  ["nes", "People's European Union", "NES", "People's European Union of Bosnia and Herzegovina", null, "#87B030"],
  ["npd", "People's Party Work for Betterment", "NPR", "People's Party Work for Betterment", null, "#00A650"],
  ["sbih", "Party for Bosnia and Herzegovina", "SBiH", "Party for Bosnia and Herzegovina", null, "#FFD900"],
  ["sdbih", "Social Democrats of Bosnia and Herzegovina", "SD BiH", "Social Democrats (Bosnia and Herzegovina)", null, "#D10000"],
  ["pda", "Party of Democratic Activity", "PDA", "Party of Democratic Activity", null, "#0B5A90"]
]);
P["BA"].push(...P["BA-SRP"].filter(p => ["sds", "pdp", "sp"].includes(p.id) && !P["BA"].includes(p)));
add("RS", [
  ["pups", "Party of United Pensioners of Serbia", "PUPS", "PUPS – Solidarity and Justice", null, "#971117"],
  ["sdps", "Social Democratic Party of Serbia", "SDPS", "Social Democratic Party of Serbia", null, "#FF355E"],
  ["js", "United Serbia", "JS", "United Serbia", null, "#800000"],
  ["rp", "Workers' Party", "RP", "Workers' Party (Serbia)", null, "#FD0000"],
  ["rsr", "Russian Party", "RS", "Russian Party (Serbia)", null, "#1972B6"],
  ["uss", "United Peasant Party", "USS", "United Peasant Party", "EPP", "#2A9A6C"],
  ["zs", "Healthy Serbia", "ZS", "Healthy Serbia", null, "#1B7851"],
  ["ps", "Movement of Socialists", "PS", "Movement of Socialists", null, "#E62020"],
  ["nls", "NLS", "NLS", "sr:Ново лице Србије", null, "#243B77"],
  ["nada", "NADA", "NADA", "National Democratic Alternative (Serbia)", null, "#616264"],
  ["migin", "We – Voice of the People", "MI-GIN", "We – Voice from the People", null, "#263B50"],
  ["psg", "Movement of Free Citizens", "PSG", "Movement of Free Citizens (Serbia)", "Renew", "#0083B3"],
  ["sdas", "Party of Democratic Action of Sandžak", "SDA S", "Party of Democratic Action of Sandžak", null, "#069443"],
  ["pdd", "Party for Democratic Action", "PDD", "Party for Democratic Action", null, "#0372BB"],
  ["eu", "Ecological Uprising", "EU", "Ecological Uprising", null, "#9AC30B"],
  ["misn", "We – Power of the People", "MI-SN", "We – Power of the People", null, "#1B3160"],
  ["zeleni", "Greens of Serbia", "Zeleni", "Greens of Serbia", "Greens/EFA", "#059649"]
]);
add("ME", [
  ["ucg", "United Montenegro", "UCG", "United Montenegro", null, "#2598D4"],
  ["ash", "Albanian Alliance", "ASh", null, null, "#FBE801"],
  ["civis", "Civis", "Civis", "Civis (Montenegro)", null, "#82288A"],
  ["ldsh", "Democratic League in Montenegro", "LDSh", "Democratic League in Montenegro", null, "#0A9EE2"],
  ["forca", "Albanian Forca", "FORCA", "New Democratic Power – FORCA", null, "#1A3F6F"],
  ["udsh", "Democratic Union of Albanians", "UDSh", "Democratic Union of Albanians", null, "#E65532"],
  ["sd", "Social Democrats", "SD", "Social Democrats of Montenegro", null, "#F04949"],
  ["hgi", "Croatian Civic Initiative", "HGI", "Croatian Civic Initiative", null, "#F08080"],
  ["sdp", "Social Democratic Party", "SDP", "Social Democratic Party of Montenegro", "S&D", "#FF1A1A"],
  ["pzp", "Movement for Changes", "PzP", "Movement for Changes", null, "#0D70B1"]
]);
add("AL", [ ["bashke", "Together Movement", "Bashkë", "Lëvizja Bashkë", null, "#E82D36"] ]);
add("MK", [
  ["spm", "Socialist Party of Macedonia", "SPM", "Socialist Party of Macedonia", null, "#FFF400"],
  ["nsdp", "New Social Democratic Party", "NSDP", "New Social Democratic Party", null, "#01336E"],
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (North Macedonia)", "Renew", "#303A7E"],
  ["ash", "Alliance for Albanians", "ASh", "Alliance for Albanians", null, "#523467"],
  ["pdsh", "Democratic Party of Albanians", "PDSh", "Democratic Party of Albanians", "EPP", "#C92C31"],
  ["tdp", "Turkish Democratic Party", "TDP", "Democratic Party of Turks of Macedonia", null, "#E30A17"]
]);
add("BG", [
  ["pb", "PB", "PB", "Progressive Bulgaria", null, "#3C726A"],
  ["sds", "Union of Democratic Forces", "SDS", "Union of Democratic Forces (Bulgaria)", "EPP", "#295CB3"],
  ["siyanie", "Siyanie", "Siyanie", "Siyanie", null, "#0D4DA4"]
]);
add("GR", [ ["oakke", "Organisation for the Reconstruction of the Communist Party of Greece", "OAKKE", "Organization for the Reconstruction of the Communist Party of Greece", null, "#CA0904"] ]);
add("TR", [
  ["hudapar", "Free Cause Party", "HÜDA PAR", "Free Cause Party", null, "#00A950"],
  ["dsp", "Democratic Left Party", "DSP", "Democratic Left Party (Turkey)", null, "#00A9E4"],
  ["dbp", "Democratic Regions Party", "DBP", "Democratic Regions Party", null, "#DB2326"],
  ["emep", "Labour Party", "EMEP", "Labour Party (Turkey)", null, "#D8001D"],
  ["dp", "Democrat Party", "DP", "Democrat Party (Turkey, 2007)", null, "#E30016"],
  ["bbp", "Great Unity Party", "BBP", "Great Unity Party", null, "#ED1C24"],
  ["ap", "Motherland Party", "AP", "Motherland Party (Turkey, 2011)", null, "#FFBA07"],
  ["sol", "Left Party", "SOL", "Left Party (Turkey)", "Left", "#0069B4"]
]);
add("CY", [
  ["kekk", "KEKK", "KEKK", "Active Citizens – Movement of Cypriot United Hunters", null, "#106851"],
  ["dipa", "Democratic Alignment", "DIPA", "Democratic Alignment (Cyprus)", "Renew", "#00AEEF"]
]);
add("AM", [
  ["ctl", "Country to Live", "CtL", "hy:Ապրելու երկիր կուսակցություն", null, "#FC283F"],
  ["republic", "Republic Party", "Republic", "Hanrapetutyun Party", null, "#E2B100"],
  ["rpa", "Republican Party of Armenia", "HHK", "Republican Party of Armenia", "EPP", "#D2691E"],
  ["wings", "Wings of Unity", "WoU", "Wings of Unity", null, "#0E2970"],
  ["merit", "Meritocratic Party", "MP", "Meritocratic Party of Armenia", null, "#690869"],
  ["epa", "European Party of Armenia", "EPA", "European Party of Armenia", null, "#003399"],
  ["newpower", "New Power Party", "NP", "New Power (Armenia)", null, "#193050"],
  ["bright", "Bright Armenia", "LHK", "Bright Armenia", "Renew", "#6D2889"],
  ["ndp", "National Democratic Pole", "NDP", "National Democratic Pole", null, "#292929"],
  ["sasna", "Sasna Tsrer Pan-Armenian Party", "ST", "Sasna Tsrer Pan-Armenian Party", null, "#D42222"],
  ["anc", "Armenian National Congress", "ANC", "Armenian National Congress", "Renew", "#0033A0"]
]);
add("AZ-NK", [
  ["nr", "National Revival", "NR", "National Revival (Artsakh)", null, "#F26737"],
  ["uap", "United Armenia Party", "UAP", "United Armenia Party", null, "#F48739"]
]);
add("AZ", [
  ["hhd", "Justice, Law, Democracy", "HHD", "Justice, Law, Democracy Party", null, "#29617A"],
  ["ralt", "Republican Alternative", "ReAl", "Republican Alternative Party (Azerbaijan)", null, "#EE3340"],
  ["dmp", "Democratic Enlightenment", "DMP", "Azerbaijan Democratic Enlightenment Party", null, "#C3C3C3"],
  ["vatan", "Motherland Party", "Vatan", "Motherland Party (Azerbaijan)", null, "#022F56"],
  ["boyuk", "Great Order", "BQP", "Great Order Party", null, "#ED2939"],
  ["amip", "Azerbaijan National Independence Party", "AMİP", "Azerbaijan National Independence Party", null, "#0B94C2"],
  ["mcp", "National Front Party", "MCP", "National Front Party (Azerbaijan)", null, "#14B5E1"]
]);
add("GE", [
  ["ppg", "People's Power", "PP", "People's Power (Georgia)", null, "#8E1922"],
  ["eus", "European Socialists", "ES", "European Socialists (Georgia)", null, "#354C9C"],
  ["aop", "Alliance of Patriots", "AoP", "Alliance of Patriots of Georgia", null, "#DB9F00"],
  ["glp", "Georgian Labour Party", "Labour", "Georgian Labour Party", null, "#E1073B"]
]);
add("GE-SO", [
  ["ppso", "People's Party", "PP", "People's Party of South Ossetia", null, "#1788F7"],
  ["cpso", "Communist Party", "CP", "Communist Party of South Ossetia", null, "#CA0808"],
  ["unityso", "Unity of the People", "Unity", "Unity of the People (South Ossetia)", null, "#B7B4C8"]
]);
add("GE-AB", [
  ["aitaira", "Aitaira", "Aitaira", "Aitaira", null, "#320064"],
  ["apsny", "Apsny", "Apsny", "Apsny (political party)", null, "#2E7D32"]
]);
add("RU", [
  ["rodina", "Rodina", "Rodina", "Rodina (political party)", null, "#E61B23"],
  ["pensioners", "Party of Pensioners", "RPPSJ", "Russian Party of Pensioners for Social Justice", null, "#C52030"],
  ["rvc", "Russian Volunteer Corps", "RDK", "Russian Volunteer Corps", null, "#14252C"],
  ["frl", "Freedom of Russia Legion", "FRL", "Freedom of Russia Legion", null, "#2F2F30"]
]);
add("GE-AB", [ ["aruaa", "Aruaa", "Aruaa", "Aruaa", null, "#E30613"] ]);
add("LT", [
  ["lrp", "Lithuanian Regions Party", "LRP", "Lithuanian Regions Party", null, "#2E9E48"],
  ["lzp", "Lithuanian Green Party", "LŽP", "Lithuanian Green Party", null, "#17B07B"]
]);
add("CY-N", [ ["ykp", "New Cyprus Party", "YKP", "New Cyprus Party", "Left", "#3157A4"] ]);
add("CZ", [ ["socdem", "Social Democracy", "SOCDEM", "Social Democracy (Czech Republic)", "S&D", "#FF5F5F"] ]);
add("MD", [ ["pevm", "Ecologist Green Party", "PEVM", "Ecologist Green Party (Moldova)", "Greens/EFA", "#3E7D1E"] ]);
add("IT", [ ["piueuropa", "More Europe", "+E", "More Europe", "Renew", "#FFE680"] ]);
add("SI", [ ["zelenislo", "Greens of Slovenia", "ZS", "Greens of Slovenia", "Greens/EFA", "#4CAF50"] ]);
add("MC", [
  ["primo", "Priorité Monaco", "Primo!", "Priorité Monaco", null, "#172B47"],
  ["horizon", "Horizon Monaco", "HM", "Horizon Monaco", null, "#DA1F2D"],
  ["um", "Monegasque Union", "UM", "Union Monégasque", null, "#E30000"],
  ["nim", "New Ideas for Monaco", "NIM", "New Ideas for Monaco", null, "#E6007E"]
]);
add("SM", [ ["ps", "Socialist Party", "PS", "Socialist Party (San Marino)", null, "#D7242B"] ]);
add("AL", [ ["psd", "Social Democratic Party of Albania", "PSD", "Social Democratic Party of Albania", null, "#0E5E34"] ]);
add("MT", [ ["imperium", "Imperium Europa", "IE", "Imperium Europa", null, "#FF9F00"] ]);
add("UA", [ ["plp", "Platform for Life and Peace", "PZZhM", "Platform for Life and Peace", null, "#8EC5FF"] ]);
add("EE", [ ["vasakliit", "Left Alliance of Estonia", "Vasakliit", "Left Alliance of Estonia", "Left", "#F70000"] ]);
add("RO", [
  ["pmp", "People's Movement Party", "PMP", "People's Movement Party", "EPP", "#0279BF"],
  ["ema", "Hungarian Alliance of Transylvania", "EMSZ", "Hungarian Alliance of Transylvania", "Greens/EFA", "#C8102E"],
  ["pncr", "Romanian National Conservative Party", "PNCR", "Romanian National Conservative Party", "ECR", "#1A66FF"],
  ["proro", "PRO Romania", "PRO", "PRO Romania", "S&D", "#1771BA"]
]);
// ---- 16 Oct additions ----
add("JE", [
  ["pf", "People First", "PF", "People First Party (Jersey)", null, "#000000"],
  ["vj", "Value Jersey", "VJ", "Value Jersey", null, "#8162FF"]
]);
add("ES", [ ["fa", "Frente Amplio", "FA", "Broad Front (Spain)", null, "#EE3500"] ]);
add("AD", [
  ["sdp", "Social Democracy and Progress", "SDP", "Social Democracy and Progress", null, "#A91254"],
  ["cc", "Committed Citizens", "CC", "Committed Citizens", null, "#702584"],
  ["acc", "Action for Andorra", "Acció", "Action for Andorra", null, "#6BDBD7"]
]);
add("IT", [ ["svp", "South Tyrolean People's Party", "SVP", "South Tyrolean People's Party", null, "#231F20"] ]);
add("LU", [ ["kpl", "Communist Party of Luxembourg", "KPL", "Communist Party of Luxembourg", null, "#FF0000"] ]);
add("BE-VLG", [
  ["vooru", "Voor U", "Voor U", "nl:Voor U (politieke partij)", null, "#DC04BC"],
  ["bub", "Belgische Unie – Union Belge", "B.U.B.", "Belgische Unie – Union Belge", null, "#174393"],
  ["uf", "Union of Francophones", "UF", "Union des Francophones", null, "#00A99D"]
]);
add("BE-WAL", [
  ["collcit", "Citizen Collective", "CC", "Citizen Collective", null, "#4C8799"],
  ["bub", "Belgische Unie – Union Belge", "B.U.B.", "Belgische Unie – Union Belge", null, "#174393"]
]);
add("BE-BRU", [
  ["vooru", "Voor U", "Voor U", "nl:Voor U (politieke partij)", null, "#DC04BC"],
  ["collcit", "Citizen Collective", "CC", "Citizen Collective", null, "#4C8799"],
  ["bub", "Belgische Unie – Union Belge", "B.U.B.", "Belgische Unie – Union Belge", null, "#174393"],
  ["vivapal", "Viva Palestina", "VP", null, null, "#FFFFFF"]
]);
add("NL", [ ["bvnl", "Interest of the Netherlands", "BVNL", "Belang van Nederland", null, "#1D2446"] ]);
add("NO", [
  ["pp", "Pensioners' Party", "PP", "Pensioners' Party (Norway)", null, "#8098CE"],
  ["nd", "Norway Democrats", "ND", "Norway Democrats", null, "#00205B"],
  ["gp", "Generation Party", "GP", "Generation Party", null, "#000000"]
]);
add("FI", [ ["vl", "Freedom Alliance", "VL", "Freedom Alliance (Finland)", null, "#EFC454"] ]);
add("LV", [
  ["ajl", "Alliance of Young Latvians", "AJL", "Alliance of Young Latvians", null, "#C71111"],
  ["ulsl", "Rising Sun for Latvia", "ULSL", "Rising Sun for Latvia", null, "#9D2236"]
]);
add("LT", [ ["llp", "Lithuanian People's Party", "LLP", "Lithuanian People's Party", null, "#E6AD1E"] ]);

// ---- 16 Oct additions (2) ----
add("CH", [
  ["pda", "Swiss Party of Labour", "PdA", "Swiss Party of Labour", "Left", "#9B011B"],
  ["lega", "Ticino League", "Lega", "Ticino League", null, "#6495ED"]
]);
add("SM", [ ["rete", "RETE", "RETE", "RETE Movement", "Left", "#07545E"] ]);
add("LI", [
  ["du", "The Independents", "DU", "The Independents (Liechtenstein)", null, "#E5CF29"],
  ["mim", "People at the Center", "MiM", "Mensch im Mittelpunkt", null, "#9B2A58"]
]);
add("SK", [
  ["kss", "Communist Party of Slovakia", "KSS", "Communist Party of Slovakia", "Left", "#E70101"],
  ["pirati", "Pirate Party", "Piráti", "Pirate Party – Slovakia", "Greens/EFA", "#000000"]
]);
add("HR", [
  ["buz", "Bloc Pensioners Together", "BUZ", "hr:Blok umirovljenici zajedno", null, "#8B1E1B"],
  ["pernar", "Party of Ivan Pernar", "SIP", "Party of Ivan Pernar", null, "#00334E"],
  ["kalisara", "Kali Sara", "KS", "Croatian Romani Union \"Kali Sara\"", null, "#ED1C24"],
  ["bz", "Bosniaks Together!", "BZ", "Bošnjaci zajedno!", null, "#003464"],
  ["republika", "Republic Party", "Republika", "Republic (Croatian political party)", null, "#F3C300"]
]);
add("BA", [
  ["hdz1990", "Croatian Democratic Union 1990", "HDZ 1990", "Croatian Democratic Union 1990", null, "#A3DCFF"],
  ["hds", "Croatian Christian Democratic Party", "HDS", null, null, "#26256B"],
  ["hnp", "Croatian National Shift", "HNP", "Croatian National Shift", null, "#ED362C"],
  ["zng", "ZNG", "ZNG", "For New Generations", null, "#2C3370"],
  ["boss", "Bosnian Party", "BOSS", "Bosnian Party", null, "#F75D63"]
]);
add("BA-SRP", [ ["boss", "Bosnian Party", "BOSS", "Bosnian Party", null, "#F75D63"] ]);
add("PL", [
  ["nn", "New Hope", "NN", "New Hope (Poland)", "ESN", "#093354"],
  ["rn", "National Movement", "RN", "National Movement (Poland)", "PfE", "#C11F20"]
]);
add("CY-N", [ ["by", "Independence Path", "BY", "Independence Path", null, "#000000"] ]);
add("AZ", [ ["edalet", "Justice Party", "AP", "Justice Party (Azerbaijan)", null, "#C20403"] ]);
add("GE-AB", [ ["kpra", "Communist Party of Abkhazia", "KPRA", "Communist Party of Abkhazia", null, "#C62C24"] ]);
add("RU", [
  ["navalny", "Navalny Headquarters", "Navalny HQ", "Navalny Headquarters", null, "#0D7FA3"],
  ["boak", "Combat Organization of Anarcho-Communists", "BOAK", "Combat Organization of Anarcho-Communists", null, "#000000"]
]);

// ---- 17 Oct additions ----
add("IE", [
  ["ifp", "Irish Freedom Party", "IFP", "Irish Freedom Party", null, "#02713E"],
  ["na", "National Alliance", "NA", "National Alliance (Ireland)", null, "#093C40"],
  ["np", "National Party", "NP", "National Party (Ireland, 2016)", null, "#28493A"]
]);
add("GB-NIR", [
  ["gpni", "Green Party Northern Ireland", "GPNI", "Green Party Northern Ireland", "Greens/EFA", "#8DC63F"],
  ["aontu", "Aontú", "Aontú", "Aontú", null, "#44532A"],
  ["pup", "Progressive Unionist Party", "PUP", "Progressive Unionist Party", null, "#2B45A2"]
]);
add("GB-SCT", [
  ["als", "Alliance to Liberate Scotland", "ALBA+", "Alliance to Liberate Scotland", null, "#000000"],
  ["sov", "Sovereignty", "Sovereignty", "Sovereignty (Scotland)", null, "#000000"],
  ["igv", "Independent Green Voice", "IGV", "Independent Green Voice", null, "#000000"],
  ["sfp", "Scottish Family Party", "SFP", "Scottish Family Party", null, "#19369A"],
  ["isp", "Independence for Scotland Party", "ISP", "Independence for Scotland Party", null, "#1E5EAA"],
  ["ssp", "Scottish Socialist Party", "SSP", "Scottish Socialist Party", null, "#E30613"]
]);
add("GB-WLS", [
  ["heritage", "Heritage Party", "Heritage", "Heritage Party (UK)", null, "#0A00A6"],
  ["propel", "Propel", "Propel", "Propel (political party)", null, "#129038"],
  ["gwlad", "Gwlad", "Gwlad", "Gwlad", null, "#FF8000"]
]);
add("ES-CN", [
  ["drago", "Drago Canarias", "Drago", "Drago Canarias", null, "#000000"],
  ["ugc", "United for Gran Canaria", "UxGC", "United for Gran Canaria", null, "#FFDD3C"],
  ["pnc", "Canarian Nationalist Party", "PNC", "Canarian Nationalist Party", null, "#495087"],
  ["ahora", "Ahora Canarias", "AC", "Ahora Canarias", null, "#3D8057"]
]);
add("PT", [
  ["rir", "React, Include, Recycle", "RIR", "React, Include, Recycle", null, "#00939D"],
  ["volt", "Volt Portugal", "Volt", "Volt Portugal", "Greens/EFA", "#502379"],
  ["pctp", "Portuguese Workers' Communist Party", "PCTP", "Portuguese Workers' Communist Party", null, "#E00B02"],
  ["nd", "New Right", "ND", "New Right (Portugal)", null, "#002355"]
]);
add("ES", [
  ["fo", "Workers' Front", "FO", "Workers' Front (Spain)", null, "#000000"],
  ["ev", "Empty Spain", "EV", "España Vaciada", null, "#E20A17"],
  ["rc", "Zero Cuts", "RC", "Zero Cuts", null, "#1DAA75"],
  ["pumj", "For a Fairer World", "PUM+J", "For a Fairer World", null, "#F6C293"],
  ["pcte", "Communist Party of the Workers of Spain", "PCTE", "Communist Party of the Workers of Spain", null, "#E3061A"]
]);
add("IT", [
  ["cd", "Democratic Centre", "CD", "Democratic Centre (Italy)", null, "#C7002F"],
  ["pld", "Liberal Democratic Party", "PLD", "Liberal Democratic Party (Italy, 2025)", "Renew", "#43B8E0"],
  ["ci", "Coraggio Italia", "CI", "Coraggio Italia", null, "#ED008E"],
  ["ora", "Ora!", "Ora!", "Ora!", null, "#FFDA58"],
  ["pap", "Power to the People", "PaP", "Power to the People (Italy)", null, "#840424"]
]);
add("AT", [
  ["lmp", "Madeleine Petrovic List", "LMP", "Madeleine Petrovic List", null, "#51184E"],
  ["gaza", "Gaza List", "Gaza", "de:Liste Gaza", null, "#108905"]
]);
add("DE-BY", [ ["bp", "Bavaria Party", "BP", "Bavaria Party", "Greens/EFA", "#386ABC"] ]);
add("DE", [
  ["basis", "Grassroots Democratic Party of Germany", "dieBasis", "Grassroots Democratic Party of Germany", null, "#4AA79D"],
  ["todenhofer", "Team Todenhöfer", "Team Todenhöfer", "Team Todenhöfer", null, "#DA4048"],
  ["mlpd", "Marxist–Leninist Party of Germany", "MLPD", "Marxist–Leninist Party of Germany", null, "#ED1C24"]
]);
add("LU", [
  ["konservativ", "The Conservatives", "Déi Konservativ", "The Conservatives (Luxembourg)", null, "#48A5DC"],
  ["liberte", "Liberté – Fräiheet!", "LF", "lb:Liberté - Fräiheet!", null, "#00E000"],
  ["volt", "Volt Luxembourg", "Volt", "Volt Luxembourg", "Greens/EFA", "#502379"]
]);
add("BE-VLG", [
  ["bbb", "BoerBurgerBelangen", "BBB", "nl:BoerBurgerBelangen", null, "#8DC63F"],
  ["dieranimal", "DierAnimal", "DierAnimal", "DierAnimal", "Left", "#1A8E8D"],
  ["volt", "Volt Belgium", "Volt", "Volt Belgium", "Greens/EFA", "#502379"]
]);
add("BE-WAL", [
  ["dieranimal", "DierAnimal", "DierAnimal", "DierAnimal", "Left", "#1A8E8D"],
  ["volt", "Volt Belgium", "Volt", "Volt Belgium", "Greens/EFA", "#502379"]
]);
add("BE-BRU", [
  ["dieranimal", "DierAnimal", "DierAnimal", "DierAnimal", "Left", "#1A8E8D"],
  ["volt", "Volt Belgium", "Volt", "Volt Belgium", "Greens/EFA", "#502379"]
]);
// Brussels shows the bilingual PVDA-PTB logo, Wallonia keeps the French one.
P["BE-BRU"] = P["BE-BRU"].map(p => p.id === "pvda" ? Object.assign({}, p, { id: "pvdabru" }) : p);
add("NO", [
  ["inp", "Industry and Business Party", "INP", "Industry and Business Party", null, "#FD4D00"],
  ["k", "Conservative Party", "K", "Conservative (Norwegian political party)", null, "#2E316F"],
  ["for", "Peace and Justice", "FOR", "Peace and Justice (Norway)", null, "#D14444"]
]);
add("AX", [ ["hi", "Sustainable Initiative", "HI", "Sustainable Initiative", "Greens/EFA", "#34943F"] ]);
add("FI", [
  ["liber", "Liberal Party – Freedom to Choose", "Liber", "Liberal Party – Freedom to Choose", null, "#F7932E"],
  ["vkk", "Power Belongs to the People", "VKK", "Power Belongs to the People", null, "#152A1B"]
]);
add("PL", [
  ["bs", "Nonpartisan Local Government Activists", "BS", "Nonpartisan Local Government Activists", null, "#E12821"],
  ["pjj", "There is One Poland", "PJJ", "There is One Poland", null, "#0054A5"]
]);
add("CZ", [
  ["nc", "Our Czechia", "NČ", "Our Czechia", null, "#0054CF"],
  ["pro", "Law, Respect, Expertise", "PRO", "Law, Respect, Expertise", null, "#029DC2"]
]);
add("UA", [ ["pz", "Party of Greens of Ukraine", "PZU", "Party of Greens of Ukraine", "Greens/EFA", "#00A950"] ]);
add("SK", [ ["vidiecka", "Rural Party", "VS", "Rural Party (Slovakia)", null, "#B72025"] ]);
add("MT", [ ["ahwa", "Aħwa Maltin", "AM", "Aħwa Maltin", null, "#CC0000"] ]);
add("GR", [
  ["patriotes", "Patriots", "Patriotes", "Patriots – Prodromos Emfietzoglou", null, "#044672"],
  ["pdy", "Patriot Force for Change", "PDA", "el:Πατριωτική Δύναμη Αλλαγής", null, "#15375B"],
  ["oikologoi", "Ecologist Greens – Green Unity", "OP", "Ecologist Greens", null, "#9ACD32"]
]);
add("TR", [
  ["genc", "Young Party", "GP", "Young Party", null, "#FF0000"],
  ["vatan", "Patriotic Party", "VP", "Patriotic Party (Turkey)", null, "#ED1D24"],
  ["millet", "Nation Party", "MP", "Nation Party (Turkey, 1992)", null, "#0D3A70"],
  ["tkp", "Communist Party of Turkey", "TKP", "Communist Party of Turkey (modern)", null, "#CD181D"]
]);

// ---- 19 Oct additions ----
add("AZ", [ ["drp", "Democratic Reforms Party", "DIP", "Democratic Reforms Party", null, "#333399"] ]);
add("AM", [
  ["ftr", "For the Republic Party", "FRP", "For The Republic Party", null, "#F56F3A"],
  ["npp", "National Progress Party", "NPP", "National Progress Party of Armenia", null, "#F3A81D"]
]);
add("AL", [
  ["ead", "Euroatlantic Democrats", "DEA", "sq:Demokratët EuroAtlantikë", null, "#005EBD"],
  ["hashtag", "Hashtag Initiative", "#", "sq:Nisma Thurje", null, "#00798D"],
  ["lzhk", "Movement for National Development", "LZHK", "Movement for National Development", null, "#2C276A"]
]);
add("RU", [
  ["greens", "Russian Ecological Party \"The Greens\"", "Greens", "Russian Ecological Party \"The Greens\"", null, "#438E58"],
  ["kr", "Communists of Russia", "KR", "Communists of Russia", null, "#D71A21"],
  ["ppd", "Party of Direct Democracy", "PPD", "Party of Direct Democracy", null, "#08457E"]
]);
add("SE", [
  ["nyans", "Nuance Party", "Nyans", "Nuance Party", null, "#FF8544"],
  ["ambition", "Ambition Sweden", "AS", "Ambition Sweden", null, "#F2B300"],
  ["fv", "Future Left", "FV", "Future Left (Sweden)", "Left", "#ED1C24"],
  ["enhet", "Unity Party", "Enhet", "Unity (Sweden)", null, "#0C3E63"]
]);
add("DE", [ ["dava", "DAVA", "DAVA", "Democratic Alliance for Diversity and Awakening", null, "#068E91"] ]);

// ---- 20 Oct additions ----
add("RO", [
  ["psrom", "Romanian Socialist Party", "PSR", "Romanian Socialist Party (2003)", "Left", "#E5322C"],
  ["pac", "Conservative Action Party", "PAC", null, "ECR", "#1F3356"],
  ["per", "Romanian Ecologist Party", "PER", "Romanian Ecologist Party", null, "#06723E"],
  ["pv", "Green Party", "PV", "Green Party (Romania)", "Greens/EFA", "#5BB762"],
  ["ria", "Romania in Action Party", "PRA", "Romania in Action Party", null, "#00446B"],
  ["prm", "Greater Romania Party", "PRM", "Greater Romania Party", null, "#0859A3"],
  ["pusl", "Conservative Liberal Humanist Party", "PUSL", "Social Liberal Humanist Party", "S&D", "#1C69B3"]
]);
add("BG", [
  ["sb", "Blue Bulgaria", "SB", "Blue Bulgaria", null, "#0C73AD"],
  ["solb", "Solidary Bulgaria", "SolB", "Solidary Bulgaria", "Left", "#B71F34"],
  ["pz", "Party of the Greens", "PZ", "bg:Партия на зелените (България)", null, "#008D47"]
]);
add("GR", [
  ["dimokrates", "Democrats", "Dimokrates", "Democrats – Progressive Centre", "Renew", "#011589"],
  ["kosmos", "Kosmos", "Kosmos", "Kosmos (political party)", "Greens/EFA", "#119C4A"],
  ["deb", "Party of Friendship, Equality and Peace", "DEB", "Party of Friendship, Equality and Peace", "Greens/EFA", "#2B8724"]
]);
add("HU", [ ["mr", "Second Reform Era Party", "MR", "Second Reform Era Party", null, "#FFD700"] ]);
add("HR", [ ["oip", "Determination and Fairness", "OiP", "hr:Odlučnost i pravednost", null, "#262757"] ]);
add("AT", [ ["dna", "Democratic – Neutral – Authentic", "DNA", "Democratic – Neutral – Authentic", "ECR", "#2C2D84"] ]);
add("CZ", [
  ["svobodni", "Svobodní", "Svobodní", "Svobodní", null, "#009682"],
  ["anocr", "Alliance for the Independence of the Czech Republic", "ANČR", "Alliance for the Independence of the Czech Republic", null, "#2E5EFE"]
]);
add("PL", [
  ["polexit", "Polexit", "Polexit", "pl:PolExit (partia polityczna)", null, "#3FBF5A"],
  ["nk", "Normal Country", "NK", "Normal Country", null, "#02B4A9"]
]);
add("LT", [
  ["lkdp", "Lithuanian Christian Democratic Party", "LKDP", "Lithuanian Christian Democratic Party", "ECR", "#375699"],
  ["lcp", "Centre Party", "LCP", "Lithuanian Centre Party", null, "#8D0710"]
]);
add("SE", [
  ["pp", "Pirate Party", "PP", "Pirate Party (Sweden)", "Greens/EFA", "#512483"],
  ["ms", "Citizens' Coalition", "MED", "Citizens' Coalition", null, "#506D28"]
]);
add("DE", [
  ["piraten", "Pirate Party Germany", "Piraten", "Pirate Party Germany", "Greens/EFA", "#FF8700"],
  ["tierschutzhier", "Action Party for Animal Welfare", "Tierschutz hier!", "Action Party for Animal Welfare", null, "#45AD4C"]
]);
add("IT", [ ["ptd", "Peace Land Dignity", "PTD", "Peace Land Dignity", null, "#C20008"] ]);
add("FR", [
  ["pa", "Animalist Party", "PA", "Animalist Party", "Left", "#9C0C99"],
  ["eac", "Ecology at the Centre", "EAC", "Ecology at the Centre", null, "#25A538"],
  ["upr", "Popular Republican Union", "UPR", "Popular Republican Union (2007)", null, "#118088"],
  ["lp", "The Patriots", "LP", "The Patriots (France)", null, "#FF9101"],
  ["lo", "Workers' Struggle", "LO", "Lutte Ouvrière", null, "#ED1922"]
]);
add("LU", [ ["mdv", "Mir d'Vollek", "MdV", "lb:Mir d'Vollek (Lëtzebuergesch Partei)", null, "#026FB4"] ]);
add("PT", [ ["erguete", "Ergue-te", "E", "Ergue-te", null, "#1E3180"] ]);
add("SI", [ ["desus", "Democratic Party of Pensioners of Slovenia", "DeSUS", "Democratic Party of Pensioners of Slovenia", "Renew", "#8DC63F"] ]);
add("GB-ENG", [
  ["ukip", "UK Independence Party", "UKIP", "UK Independence Party", null, "#4C006E"],
  ["yorks", "Yorkshire Party", "YP", "Yorkshire Party", "Greens/EFA", "#16ACE2"],
  ["inet", "Independent Network", "IN", "Independent Network", null, "#5C295F"],
  ["rejoin", "Rejoin EU", "Rejoin", "Rejoin EU", null, "#022986"],
  ["reclaim", "Reclaim Party", "Reclaim", "Reclaim Party", null, "#CB151A"]
]);
add("AZ-NK", [ ["cpa", "Communist Party of Artsakh", "AKK", "Communist Party of Artsakh", null, "#FF0A0D"] ]);
add("AZ", [
  ["ap2", "White Party", "AP", "White Party (Azerbaijan)", null, "#FFFFFF"],
  ["aum", "Azerbaijan Hope Party", "AUMP", "Azerbaijan Hope Party", null, "#FFEA00"]
]);

// ---- North America: Canada (21 Oct) ----
P["CA-NL"] = P["CA-NL"] || [];
P["CA-NS"] = P["CA-NS"] || [];
P["CA-NB"] = P["CA-NB"] || [];
P["CA-PE"] = P["CA-PE"] || [];
P["CA-QC"] = P["CA-QC"] || [];
P["CA-ON"] = P["CA-ON"] || [];
P["CA-MB"] = P["CA-MB"] || [];
P["CA-SK"] = P["CA-SK"] || [];
P["CA-AB"] = P["CA-AB"] || [];
P["CA-BC"] = P["CA-BC"] || [];
P["CA-YT"] = P["CA-YT"] || [];
P["CA"] = P["CA"] || [];
add("CA-NL", [
  ["nlpc", "Progressive Conservative Party of Newfoundland and Labrador", "PC", "Progressive Conservative Party of Newfoundland and Labrador", null, "#0032A0"],
  ["nllib", "Liberal Party of Newfoundland and Labrador", "Liberal", "Liberal Party of Newfoundland and Labrador", null, "#D71920"],
  ["nlndp", "Newfoundland and Labrador New Democratic Party", "NDP", "Newfoundland and Labrador New Democratic Party", null, "#F37021"]
]);
add("CA-NS", [
  ["nspc", "Progressive Conservative Association of Nova Scotia", "PC", "Progressive Conservative Association of Nova Scotia", null, "#639FE1"],
  ["nsndp", "Nova Scotia New Democratic Party", "NDP", "Nova Scotia New Democratic Party", null, "#F9A01B"],
  ["nslib", "Nova Scotia Liberal Party", "Liberal", "Nova Scotia Liberal Party", null, "#D71A20"],
  ["nsgreen", "Green Party of Nova Scotia", "Green", "Green Party of Nova Scotia", null, "#6CBD45"]
]);
add("CA-NB", [
  ["nblib", "New Brunswick Liberal Association", "Liberal", "New Brunswick Liberal Association", null, "#EE3425"],
  ["nbpc", "Progressive Conservative Party of New Brunswick", "PC", "Progressive Conservative Party of New Brunswick", null, "#005DAA"],
  ["nbgreen", "Green Party of New Brunswick", "Green", "Green Party of New Brunswick", null, "#4B9E46"],
  ["nbpa", "People's Alliance of New Brunswick", "PANB", "People's Alliance of New Brunswick", null, "#531A8B"]
]);
add("CA-PE", [
  ["pepc", "Progressive Conservative Party of Prince Edward Island", "PC", "Progressive Conservative Party of Prince Edward Island", null, "#005394"],
  ["pelib", "Prince Edward Island Liberal Party", "Liberal", "Prince Edward Island Liberal Party", null, "#E31B23"],
  ["pegreen", "Green Party of Prince Edward Island", "Green", "Green Party of Prince Edward Island", null, "#3E9C46"],
  ["pendp", "New Democratic Party of Prince Edward Island", "NDP", "New Democratic Party of Prince Edward Island", null, "#F68121"],
  ["peisland", "Island Party", "Island", "Island Party of Prince Edward Island", null, "#5D2515"]
]);
add("CA-QC", [
  ["pq", "Parti Québécois", "PQ", "Parti Québécois", null, "#87CEFA"],
  ["plq", "Quebec Liberal Party", "PLQ", "Quebec Liberal Party", null, "#EA6D6A"],
  ["pcq", "Conservative Party of Quebec", "PCQ", "Conservative Party of Quebec", null, "#313E6B"],
  ["qs", "Québec solidaire", "QS", "Québec solidaire", null, "#FF8040"],
  ["caq", "Coalition Avenir Québec", "CAQ", "Coalition Avenir Québec", null, "#1E90FF"],
  ["pvq", "Green Party of Quebec", "PVQ", "Green Party of Quebec", null, "#0FAB4B"],
  ["climat", "Climat Québec", "CQ", "Climat Québec", null, "#0C9E0C"],
  ["pcdq", "Canadian Party of Quebec", "PCQ-CPQ", "Canadian Party of Quebec", null, "#EC1C24"],
  ["partinul", "Parti nul", "Nul", "Parti nul", null, "#000000"]
]);
add("CA-ON", [
  ["onpc", "Progressive Conservative Party of Ontario", "PC", "Progressive Conservative Party of Ontario", null, "#11A0DB"],
  ["onndp", "Ontario New Democratic Party", "NDP", "Ontario New Democratic Party", null, "#FF6600"],
  ["onlib", "Ontario Liberal Party", "Liberal", "Ontario Liberal Party", null, "#ED1C24"],
  ["ongreen", "Green Party of Ontario", "Green", "Green Party of Ontario", null, "#307730"],
  ["newblue", "New Blue Party of Ontario", "New Blue", "New Blue Party of Ontario", null, "#002F9E"],
  ["onparty", "Ontario Party", "OP", "Ontario Party", null, "#132F53"],
  ["onlibert", "Ontario Libertarian Party", "Libertarian", "Ontario Libertarian Party", null, "#F9CB0A"],
  ["nota", "None of the Above Direct Democracy Party", "NOTA", "None of the Above Direct Democracy Party", null, "#000000"]
]);
add("CA-MB", [
  ["mbndp", "New Democratic Party of Manitoba", "NDP", "New Democratic Party of Manitoba", null, "#BA7637"],
  ["mbpc", "Progressive Conservative Party of Manitoba", "PC", "Progressive Conservative Party of Manitoba", null, "#00B4ED"],
  ["mblib", "Manitoba Liberal Party", "Liberal", "Manitoba Liberal Party", null, "#D61820"],
  ["keystone", "Keystone Party", "Keystone", "Keystone Party of Manitoba", null, "#513278"],
  ["mbgreen", "Green Party of Manitoba", "Green", "Green Party of Manitoba", null, "#00A127"],
  ["mbcomm", "Communist Party of Canada – Manitoba", "CPC-M", "Communist Party of Canada – Manitoba", null, "#ED1C24"]
]);
add("CA-SK", [
  ["skparty", "Saskatchewan Party", "Sask Party", "Saskatchewan Party", null, "#005941"],
  ["skndp", "Saskatchewan New Democratic Party", "NDP", "Saskatchewan New Democratic Party", null, "#FF9800"],
  ["skunited", "Saskatchewan United Party", "SUP", "Saskatchewan United Party", null, "#055385"],
  ["skgreen", "Green Party of Saskatchewan", "Green", "Green Party of Saskatchewan", null, "#009056"],
  ["skpc", "Progressive Conservative Party of Saskatchewan", "PC", "Progressive Conservative Party of Saskatchewan", null, "#005AA9"],
  ["buffalo", "Buffalo Party", "Buffalo", "Buffalo Party of Saskatchewan", null, "#FDCB0C"],
  ["skprogress", "Saskatchewan Progress Party", "SPP", "Saskatchewan Progress Party", null, "#980000"]
]);
add("CA-AB", [
  ["ucp", "United Conservative Party", "UCP", "United Conservative Party", null, "#005D7C"],
  ["abndp", "Alberta New Democratic Party", "NDP", "Alberta New Democratic Party", null, "#FF840E"],
  ["abtory", "Progressive Tory Party of Alberta", "Tory", null, null, "#1C4B68"],
  ["abindep", "Independence Party of Alberta", "IPA", "Independence Party of Alberta", null, "#498B2A"],
  ["ablib", "Alberta Liberal Party", "Liberal", "Alberta Liberal Party", null, "#E23B22"],
  ["wildrose", "Wildrose Loyalty Coalition", "WLC", "Wildrose Loyalty Coalition", null, "#E578CB"]
]);
add("CA-BC", [
  ["bcndp", "British Columbia New Democratic Party", "NDP", "British Columbia New Democratic Party", null, "#ED5131"],
  ["bccon", "Conservative Party of British Columbia", "Conservative", "Conservative Party of British Columbia", null, "#294296"],
  ["bcgreen", "Green Party of British Columbia", "Green", "Green Party of British Columbia", null, "#12B259"],
  ["onebc", "OneBC", "OneBC", "OneBC (political party)", null, "#D2A65C"],
  ["centrebc", "CentreBC", "CentreBC", "CentreBC", null, "#ED2A29"],
  ["bcunited", "BC United", "BCU", "BC United", null, "#19BFD2"],
  ["bclibert", "British Columbia Libertarian Party", "Libertarian", "British Columbia Libertarian Party", null, "#F6C139"]
]);
add("CA-YT", [
  ["ytparty", "Yukon Party", "YP", "Yukon Party", null, "#114A72"],
  ["ytndp", "Yukon New Democratic Party", "NDP", "Yukon New Democratic Party", null, "#F58220"],
  ["ytlib", "Yukon Liberal Party", "Liberal", "Yukon Liberal Party", null, "#ED1C24"]
]);
add("CA", [
  ["lpc", "Liberal Party of Canada", "LPC", "Liberal Party of Canada", null, "#EA6D6A"],
  ["cpc", "Conservative Party of Canada", "CPC", "Conservative Party of Canada", null, "#6495ED"],
  ["bq", "Bloc Québécois", "BQ", "Bloc Québécois", null, "#87CEFA"],
  ["ndp", "New Democratic Party", "NDP", "New Democratic Party", null, "#F4A460"],
  ["gpc", "Green Party of Canada", "GPC", "Green Party of Canada", null, "#99C955"],
  ["ppc", "People's Party of Canada", "PPC", "People's Party of Canada", null, "#6F5D9A"],
  ["chp", "Christian Heritage Party of Canada", "CHP", "Christian Heritage Party of Canada", null, "#7C2348"],
  ["rhino", "Rhinoceros Party", "Rhino", "Rhinoceros Party", null, "#D8BFD8"],
  ["reforge", "Reforge Party", "Reforge", null, null, "#1B6275"],
  ["lbpc", "Libertarian Party of Canada", "LPC", "Libertarian Party of Canada", null, "#F2BA00"],
  ["mlpc", "Marxist–Leninist Party of Canada", "MLPC", "Marxist–Leninist Party of Canada", null, "#F5191A"],
  ["cpcc", "Communist Party of Canada", "CPC", "Communist Party of Canada", null, "#EC1B24"]
]);
add("GL", [
  ["qulleq", "Qulleq", "Qulleq", "Qulleq", null, "#F7F17F"]
]);
add("FR", [
  ["ppld", "Party for Degrowth", "PPLD", "fr:Parti pour la décroissance", null, "#FE2800"],
  ["udmf", "Union of French Muslim Democrats", "UDMF", "Union of French Muslim Democrats", null, "#9E0000"]
]);
add("DE", [
  ["big", "Alliance for Innovation and Justice", "BIG", "Alliance for Innovation and Justice", null, "#ED8045"]
]);
add("NL", [
  ["nida", "Nida", "Nida", "Nida (political party)", null, "#85B445"]
]);
add("ES", [
  ["pa", "Andalusi Party", "PA", null, null, "#1A71B4"]
]);

// ---- North America: US Democratic parties (21 Oct) ----
P["US"] = P["US"] || [];
P["US-ME"] = P["US-ME"] || [];
P["US-NH"] = P["US-NH"] || [];
P["US-VT"] = P["US-VT"] || [];
P["US-MA"] = P["US-MA"] || [];
P["US-RI"] = P["US-RI"] || [];
P["US-CT"] = P["US-CT"] || [];
P["US-NY"] = P["US-NY"] || [];
P["US-NJ"] = P["US-NJ"] || [];
P["US-PA"] = P["US-PA"] || [];
P["US-DE"] = P["US-DE"] || [];
P["US-MD"] = P["US-MD"] || [];
P["US-DC"] = P["US-DC"] || [];
P["US-WV"] = P["US-WV"] || [];
P["US-KY"] = P["US-KY"] || [];
P["US-OH"] = P["US-OH"] || [];
P["US-IN"] = P["US-IN"] || [];
P["US-MI"] = P["US-MI"] || [];
P["US-IL"] = P["US-IL"] || [];
P["US-WI"] = P["US-WI"] || [];
P["US-MO"] = P["US-MO"] || [];
P["US-IA"] = P["US-IA"] || [];
P["US-MN"] = P["US-MN"] || [];
P["US-ND"] = P["US-ND"] || [];
P["US-SD"] = P["US-SD"] || [];
P["US-NE"] = P["US-NE"] || [];
P["US-KS"] = P["US-KS"] || [];
P["US-CO"] = P["US-CO"] || [];
P["US-NM"] = P["US-NM"] || [];
P["US-AZ"] = P["US-AZ"] || [];
P["US-UT"] = P["US-UT"] || [];
P["US-WY"] = P["US-WY"] || [];
P["US-MT"] = P["US-MT"] || [];
P["US-ID"] = P["US-ID"] || [];
P["US-NV"] = P["US-NV"] || [];
P["US-CA"] = P["US-CA"] || [];
P["US-OR"] = P["US-OR"] || [];
P["US-WA"] = P["US-WA"] || [];
P["US-AK"] = P["US-AK"] || [];
P["US-HI"] = P["US-HI"] || [];
P["US-VA"] = P["US-VA"] || [];
P["US-NC"] = P["US-NC"] || [];
P["US-SC"] = P["US-SC"] || [];
P["US-GA"] = P["US-GA"] || [];
P["US-FL"] = P["US-FL"] || [];
P["VI"] = P["VI"] || [];
P["US-AL"] = P["US-AL"] || [];
P["US-TN"] = P["US-TN"] || [];
P["US-MS"] = P["US-MS"] || [];
P["US-LA"] = P["US-LA"] || [];
P["US-AR"] = P["US-AR"] || [];
P["US-OK"] = P["US-OK"] || [];
P["US-TX"] = P["US-TX"] || [];
add("US", [
  ["dem", "Democratic Party", "DEM", "Democratic Party (United States)", null, "#003EB8"]
]);
add("US-ME", [
  ["medem", "Maine Democratic Party", "ME Dems", "Maine Democratic Party", null, "#00AEF3"]
]);
add("US-NH", [
  ["nhdem", "New Hampshire Democratic Party", "NH Dems", "New Hampshire Democratic Party", null, "#0044C9"]
]);
add("US-VT", [
  ["vtdem", "Vermont Democratic Party", "VT Dems", "Vermont Democratic Party", null, "#0044C9"]
]);
add("US-MA", [
  ["madem", "Massachusetts Democratic Party", "MassDems", "Massachusetts Democratic Party", null, "#4197CD"]
]);
add("US-RI", [
  ["ridem", "Rhode Island Democratic Party", "RI Dems", "Rhode Island Democratic Party", null, "#134DB1"]
]);
add("US-CT", [
  ["ctdem", "Democratic Party of Connecticut", "CT Dems", "Connecticut Democratic Party", null, "#3B8CCA"]
]);
add("US-NY", [
  ["nydem", "New York State Democratic Party", "NY Dems", "New York State Democratic Party", null, "#142279"]
]);
add("US-NJ", [
  ["njdem", "New Jersey Democratic State Committee", "NJ Dems", "New Jersey Democratic State Committee", null, "#1C419D"]
]);
add("US-PA", [
  ["padem", "Pennsylvania Democratic Party", "PA Dems", "Pennsylvania Democratic Party", null, "#2A48DA"]
]);
add("US-DE", [
  ["dedem", "Delaware Democratic Party", "DE Dems", "Delaware Democratic Party", null, "#3577B1"]
]);
add("US-MD", [
  ["mddem", "Maryland Democratic Party", "MD Dems", "Maryland Democratic Party", null, "#0014B0"]
]);
add("US-DC", [
  ["dcdem", "District of Columbia Democratic State Committee", "DC Dems", "District of Columbia Democratic State Committee", null, "#0078CF"]
]);
add("US-WV", [
  ["wvdem", "West Virginia Democratic Party", "WVDP", "West Virginia Democratic Party", null, "#191051"]
]);
add("US-KY", [
  ["kydem", "Kentucky Democratic Party", "KY Dems", "Kentucky Democratic Party", null, "#2952A5"]
]);
add("US-OH", [
  ["ohdem", "Ohio Democratic Party", "ODP", "Ohio Democratic Party", null, "#0A293B"]
]);
add("US-IN", [
  ["indem", "Indiana Democratic Party", "IN Dems", "Indiana Democratic Party", null, "#002956"]
]);
add("US-MI", [
  ["midem", "Michigan Democratic Party", "MI Dems", "Michigan Democratic Party", null, "#0257B5"]
]);
add("US-IL", [
  ["ildem", "Democratic Party of Illinois", "DPI", "Democratic Party of Illinois", null, "#2972FF"]
]);
add("US-WI", [
  ["widem", "Democratic Party of Wisconsin", "WisDems", "Democratic Party of Wisconsin", null, "#131C30"]
]);
add("US-MO", [
  ["modem", "Missouri Democratic Party", "MO Dems", "Missouri Democratic Party", null, "#00A8E6"]
]);
add("US-IA", [
  ["iadem", "Iowa Democratic Party", "IDP", "Iowa Democratic Party", null, "#45B7E9"]
]);
add("US-MN", [
  ["dfl", "Minnesota Democratic–Farmer–Labor Party", "DFL", "Minnesota Democratic–Farmer–Labor Party", null, "#3584C2"]
]);
add("US-ND", [
  ["nddnpl", "North Dakota Democratic–Nonpartisan League Party", "Dem-NPL", "North Dakota Democratic–Nonpartisan League Party", null, "#004479"]
]);
add("US-SD", [
  ["sddem", "South Dakota Democratic Party", "SD Dems", "South Dakota Democratic Party", null, "#00AEF3"]
]);
add("US-NE", [
  ["nedem", "Nebraska Democratic Party", "NE Dems", "Nebraska Democratic Party", null, "#002956"]
]);
add("US-KS", [
  ["ksdem", "Kansas Democratic Party", "KS Dems", "Kansas Democratic Party", null, "#003399"]
]);
add("US-CO", [
  ["codem", "Colorado Democratic Party", "CO Dems", "Colorado Democratic Party", null, "#43ADDE"]
]);
add("US-NM", [
  ["nmdem", "Democratic Party of New Mexico", "NM Dems", "Democratic Party of New Mexico", null, "#34ABE1"]
]);
add("US-AZ", [
  ["azdem", "Arizona Democratic Party", "AZ Dems", "Arizona Democratic Party", null, "#161A53"]
]);
add("US-UT", [
  ["utdem", "Utah Democratic Party", "UT Dems", "Utah Democratic Party", null, "#31ACE2"]
]);
add("US-WY", [
  ["wydem", "Wyoming Democratic Party", "WY Dems", "Wyoming Democratic Party", null, "#4291C3"]
]);
add("US-MT", [
  ["mtdem", "Montana Democratic Party", "MT Dems", "Montana Democratic Party", null, "#0B81A1"]
]);
add("US-ID", [
  ["iddem", "Idaho Democratic Party", "ID Dems", "Idaho Democratic Party", null, "#106899"]
]);
add("US-NV", [
  ["nvdem", "Nevada Democratic Party", "NV Dems", "Nevada Democratic Party", null, "#1E5180"]
]);
add("US-CA", [
  ["cadem", "California Democratic Party", "CADEM", "California Democratic Party", null, "#00416C"]
]);
add("US-OR", [
  ["ordem", "Democratic Party of Oregon", "OR Dems", "Democratic Party of Oregon", null, "#07372E"]
]);
add("US-WA", [
  ["wadem", "Washington State Democratic Party", "WA Dems", "Washington State Democratic Party", null, "#1E55D7"]
]);
add("US-AK", [
  ["akdem", "Alaska Democratic Party", "AK Dems", "Alaska Democratic Party", null, "#78CBC9"]
]);
add("US-HI", [
  ["hidem", "Democratic Party of Hawaiʻi", "HI Dems", "Democratic Party of Hawaii", null, "#2175BB"]
]);
add("US-VA", [
  ["vadem", "Democratic Party of Virginia", "VA Dems", "Democratic Party of Virginia", null, "#00A7E0"]
]);
add("US-NC", [
  ["ncdem", "North Carolina Democratic Party", "NC Dems", "North Carolina Democratic Party", null, "#38AAE1"]
]);
add("US-SC", [
  ["scdem", "South Carolina Democratic Party", "SCDP", "South Carolina Democratic Party", null, "#172A54"]
]);
add("US-GA", [
  ["gadem", "Democratic Party of Georgia", "GA Dems", "Democratic Party of Georgia", null, "#34ABE1"]
]);
add("US-FL", [
  ["fldem", "Florida Democratic Party", "FL Dems", "Florida Democratic Party", null, "#1B3360"]
]);
add("VI", [
  ["videm", "Democratic Party of the Virgin Islands", "VI Dems", "Democratic Party of the Virgin Islands", null, "#243963"]
]);
add("US-AL", [
  ["aldem", "Alabama Democratic Party", "AL Dems", "Alabama Democratic Party", null, "#00AEF3"]
]);
add("US-TN", [
  ["tndem", "Tennessee Democratic Party", "TNDP", "Tennessee Democratic Party", null, "#4A4C60"]
]);
add("US-MS", [
  ["msdem", "Mississippi Democratic Party", "MS Dems", "Mississippi Democratic Party", null, "#3A54A3"]
]);
add("US-LA", [
  ["ladem", "Louisiana Democratic Party", "LA Dems", "Louisiana Democratic Party", null, "#00AFF2"]
]);
add("US-AR", [
  ["ardem", "Democratic Party of Arkansas", "AR Dems", "Democratic Party of Arkansas", null, "#004ABB"]
]);
add("US-OK", [
  ["okdem", "Oklahoma Democratic Party", "OK Dems", "Oklahoma Democratic Party", null, "#20B4E8"]
]);
add("US-TX", [
  ["txdem", "Texas Democratic Party", "TX Dems", "Texas Democratic Party", null, "#0099B7"]
]);

// ---- North America: US Republican parties + Alberta (22 Oct) ----
add("US", [
  ["gop", "Republican Party", "GOP", "Republican Party (United States)", null, "#E81B23"]
]);
add("US-ME", [
  ["megop", "Maine Republican Party", "MEGOP", "Maine Republican Party", null, "#D70201"]
]);
add("US-NH", [
  ["nhgop", "New Hampshire Republican State Committee", "NHGOP", "New Hampshire Republican State Committee", null, "#E3192D"]
]);
add("US-VT", [
  ["vtgop", "Vermont Republican Party", "VTGOP", "Vermont Republican Party", null, "#BE1E2D"]
]);
add("US-MA", [
  ["magop", "Massachusetts Republican Party", "MassGOP", "Massachusetts Republican Party", null, "#D71F2D"]
]);
add("US-RI", [
  ["rigop", "Rhode Island Republican Party", "RIGOP", "Rhode Island Republican Party", null, "#ED1C24"]
]);
add("US-CT", [
  ["ctgop", "Connecticut Republican Party", "CTGOP", "Connecticut Republican Party", null, "#BA2024"]
]);
add("US-NY", [
  ["nygop", "New York Republican State Committee", "NYGOP", "New York Republican State Committee", null, "#E60012"]
]);
add("US-NJ", [
  ["njgop", "New Jersey Republican Party", "NJGOP", "New Jersey Republican Party", null, "#BC2025"]
]);
add("US-PA", [
  ["pagop", "Pennsylvania Republican Party", "PAGOP", "Pennsylvania Republican Party", null, "#E33E51"]
]);
add("US-DE", [
  ["degop", "Republican State Committee of Delaware", "DEGOP", "Republican State Committee of Delaware", null, "#DB3739"]
]);
add("US-MD", [
  ["mdgop", "Maryland Republican Party", "MDGOP", "Maryland Republican Party", null, "#F10007"]
]);
add("US-DC", [
  ["dcgop", "District of Columbia Republican Party", "DCGOP", "District of Columbia Republican Party", null, "#BF0514"]
]);
add("US-WV", [
  ["wvgop", "West Virginia Republican Party", "WVGOP", "West Virginia Republican Party", null, "#D54834"]
]);
add("US-KY", [
  ["kygop", "Republican Party of Kentucky", "RPK", "Republican Party of Kentucky", null, "#D74044"]
]);
add("US-OH", [
  ["ohgop", "Ohio Republican Party", "ORP", "Ohio Republican Party", null, "#D51C28"]
]);
add("US-IN", [
  ["ingop", "Indiana Republican Party", "IN GOP", "Indiana Republican Party", null, "#FAAE41"]
]);
add("US-MI", [
  ["migop", "Michigan Republican Party", "MIGOP", "Michigan Republican Party", null, "#C8272C"]
]);
add("US-IL", [
  ["ilgop", "Illinois Republican Party", "ILGOP", "Illinois Republican Party", null, "#FF0000"]
]);
add("US-WI", [
  ["wigop", "Republican Party of Wisconsin", "RPW", "Republican Party of Wisconsin", null, "#C43037"]
]);
add("US-MO", [
  ["mogop", "Missouri Republican Party", "MOGOP", "Missouri Republican Party", null, "#A31F36"]
]);
add("US-IA", [
  ["iagop", "Republican Party of Iowa", "IAGOP", "Republican Party of Iowa", null, "#FC0D1F"]
]);
add("US-MN", [
  ["mngop", "Republican Party of Minnesota", "MNGOP", "Republican Party of Minnesota", null, "#AC1F23"]
]);
add("US-ND", [
  ["ndgop", "North Dakota Republican Party", "NDGOP", "North Dakota Republican Party", null, "#E10021"]
]);
add("US-SD", [
  ["sdgop", "South Dakota Republican Party", "SDGOP", "South Dakota Republican Party", null, "#B12025"]
]);
add("US-NE", [
  ["negop", "Nebraska Republican Party", "NEGOP", "Nebraska Republican Party", null, "#692831"]
]);
add("US-KS", [
  ["ksgop", "Kansas Republican Party", "KSGOP", "Kansas Republican Party", null, "#AC162B"]
]);
add("US-CO", [
  ["cogop", "Colorado Republican Party", "COGOP", "Colorado Republican Party", null, "#AB3E3F"]
]);
add("US-NM", [
  ["nmgop", "Republican Party of New Mexico", "RPNM", "Republican Party of New Mexico", null, "#A81130"]
]);
add("US-AZ", [
  ["azgop", "Arizona Republican Party", "AZGOP", "Arizona Republican Party", null, "#EB2227"]
]);
add("US-UT", [
  ["utgop", "Utah Republican Party", "UTGOP", "Utah Republican Party", null, "#AA2E2C"]
]);
add("US-WY", [
  ["wygop", "Wyoming Republican Party", "WYGOP", "Wyoming Republican Party", null, "#E00334"]
]);
add("US-MT", [
  ["mtgop", "Montana Republican Party", "MTGOP", "Montana Republican Party", null, "#A52423"]
]);
add("US-ID", [
  ["idgop", "Idaho Republican Party", "IDGOP", "Idaho Republican Party", null, "#C41230"]
]);
add("US-NV", [
  ["nvgop", "Nevada Republican Party", "NVGOP", "Nevada Republican Party", null, "#B52527"]
]);
add("US-CA", [
  ["cagop", "California Republican Party", "CAGOP", "California Republican Party", null, "#C1133C"]
]);
add("US-OR", [
  ["orgop", "Oregon Republican Party", "ORGOP", "Oregon Republican Party", null, "#D13732"]
]);
add("US-WA", [
  ["wagop", "Washington State Republican Party", "WSRP", "Washington State Republican Party", null, "#D20027"]
]);
add("US-AK", [
  ["akgop", "Alaska Republican Party", "AKGOP", "Alaska Republican Party", null, "#A91E22"]
]);
add("US-HI", [
  ["higop", "Hawaii Republican Party", "HIGOP", "Hawaii Republican Party", null, "#B31F23"]
]);
add("US-VA", [
  ["vagop", "Republican Party of Virginia", "RPV", "Republican Party of Virginia", null, "#A23739"]
]);
add("US-NC", [
  ["ncgop", "North Carolina Republican Party", "NCGOP", "North Carolina Republican Party", null, "#A81505"]
]);
add("US-SC", [
  ["scgop", "South Carolina Republican Party", "SCGOP", "South Carolina Republican Party", null, "#E81B23"]
]);
add("US-GA", [
  ["gagop", "Georgia Republican Party", "GAGOP", "Georgia Republican Party", null, "#EA0B2A"]
]);
add("US-FL", [
  ["flgop", "Republican Party of Florida", "RPOF", "Republican Party of Florida", null, "#CC2A28"]
]);
add("VI", [
  ["vigop", "Republican Party of the Virgin Islands", "VIGOP", "Republican Party of the Virgin Islands", null, "#C4230F"]
]);
add("US-AL", [
  ["algop", "Alabama Republican Party", "ALGOP", "Alabama Republican Party", null, "#A61E23"]
]);
add("US-TN", [
  ["tngop", "Tennessee Republican Party", "TNGOP", "Tennessee Republican Party", null, "#AA334F"]
]);
add("US-MS", [
  ["msgop", "Mississippi Republican Party", "MSGOP", "Mississippi Republican Party", null, "#BD2E45"]
]);
add("US-LA", [
  ["lagop", "Republican Party of Louisiana", "LAGOP", "Republican Party of Louisiana", null, "#D52C11"]
]);
add("US-AR", [
  ["argop", "Republican Party of Arkansas", "RPA", "Republican Party of Arkansas", null, "#EB2130"]
]);
add("US-OK", [
  ["okgop", "Oklahoma Republican Party", "OKGOP", "Oklahoma Republican Party", null, "#C8102E"]
]);
add("US-TX", [
  ["txgop", "Republican Party of Texas", "RPT", "Republican Party of Texas", null, "#E23740"]
]);
add("CA-AB", [
  ["abrep", "Republican Party of Alberta", "RPA", "Republican Party of Alberta", null, "#E40002"]
]);

// ---- North America: US minor parties, first batch (22 Oct) ----
add("US-ME", [
  ["melp", "Libertarian Party of Maine", "LPME", "Libertarian Party of Maine", null, "#FED105"],
  ["megreen", "Maine Green Independent Party", "MGIP", "Maine Green Independent Party", null, "#01A95C"]
]);
add("US-VT", [
  ["vtprog", "Vermont Progressive Party", "VPP", "Vermont Progressive Party", null, "#D54B4B"],
  ["vtlp", "Libertarian Party of Vermont", "VTLP", "Libertarian Party of Vermont", null, "#FED000"],
  ["gmpj", "Green Mountain Peace and Justice Party", "GMPJ", "Green Mountain Peace and Justice Party", null, "#D6FF33"]
]);
add("US-CT", [
  ["ipct", "Independent Party of Connecticut", "IPCT", "Independent Party of Connecticut", null, "#EF1011"],
  ["ctwfp", "Connecticut Working Families Party", "CT WFP", "Connecticut Working Families Party", null, "#F3563C"],
  ["ctlp", "Libertarian Party of Connecticut", "LPCT", "Libertarian Party of Connecticut", null, "#F3C816"],
  ["ctgreen", "Green Party of Connecticut", "CTGP", "Connecticut Green Party", null, "#136D5F"]
]);
add("US-NY", [
  ["cpnys", "Conservative Party of New York State", "CPNYS", "Conservative Party of New York State", null, "#FF8C00"],
  ["nywfp", "New York Working Families Party", "NY WFP", "Working Families Party", null, "#F3563C"]
]);
add("US-PA", [
  ["palp", "Libertarian Party of Pennsylvania", "LPPA", "Libertarian Party of Pennsylvania", null, "#F3C719"],
  ["pagreen", "Green Party of Pennsylvania", "GPPA", "Green Party of Pennsylvania", null, "#4EAC5B"]
]);
add("US-DE", [
  ["decp", "Conservative Party of Delaware", "CPD", "Conservative Party of Delaware", null, "#3399BB"],
  ["denolabels", "No Labels Party", "No Labels", "No Labels", null, "#000000"],
  ["ipod", "Independent Party of Delaware", "IPoD", "Independent Party of Delaware", null, "#00195E"],
  ["delp", "Libertarian Party of Delaware", "LPDE", "Libertarian Party of Delaware", null, "#FFD101"],
  ["denpp", "Nonpartisan Party of Delaware", "NPD", null, null, "#F0DC82"]
]);
add("US-DC", [
  ["dcsg", "D.C. Statehood Green Party", "DCSGP", "D.C. Statehood Green Party", null, "#005500"]
]);
add("US-MD", [
  ["mdlp", "Libertarian Party of Maryland", "LPMD", "Libertarian Party of Maryland", null, "#DAB529"],
  ["mdgreen", "Maryland Green Party", "MDGP", "Maryland Green Party", null, "#00A95C"]
]);
add("US-WV", [
  ["wvlp", "Libertarian Party of West Virginia", "LPWV", "Libertarian Party of West Virginia", null, "#FFCC00"],
  ["wvmtn", "Mountain Party", "MP", "Mountain Party", null, "#00A85C"],
  ["wvcp", "Constitution Party of West Virginia", "CPWV", "Constitution Party (United States)", null, "#820103"]
]);
add("US-OH", [
  ["ohlp", "Libertarian Party of Ohio", "LPO", "Libertarian Party of Ohio", null, "#E6C601"]
]);
add("US-IN", [
  ["inlp", "Libertarian Party of Indiana", "LPIN", "Libertarian Party of Indiana", null, "#F2C715"],
  ["incp", "Constitution Party of Indiana", "CPIN", "Constitution Party (United States)", null, "#000F5D"]
]);
add("US-MI", [
  ["milp", "Libertarian Party of Michigan", "LPM", "Libertarian Party of Michigan", null, "#FED000"],
  ["minlp", "Natural Law Party", "NLP", "Natural Law Party (United States)", null, "#FFDEAD"],
  ["miustp", "US Taxpayers Party of Michigan", "USTP", "U.S. Taxpayers Party of Michigan", null, "#810000"],
  ["miwcp", "Working Class Party", "WCP", "Working Class Party", null, "#E72C2D"]
]);
add("US-WI", [
  ["wicp", "Constitution Party of Wisconsin", "CPWI", "Constitution Party (United States)", null, "#EABE1C"],
  ["wigreen", "Wisconsin Green Party", "WIGP", "Wisconsin Green Party", null, "#009859"],
  ["wilp", "Libertarian Party of Wisconsin", "LPWI", "Libertarian Party of Wisconsin", null, "#FECF10"]
]);
add("US-MO", [
  ["molp", "Libertarian Party of Missouri", "LPMO", "Libertarian Party of Missouri", null, "#D5AF1E"]
]);
add("US-MN", [
  ["mnglc", "Grassroots–Legalize Cannabis Party", "G–LC", "Grassroots–Legalize Cannabis Party", null, "#50C878"],
  ["mnfip", "Forward Independence Party", "FIP", "Forward Independence Party", null, "#3D135F"],
  ["mnlmn", "Minnesota Legal Marijuana Now! Party", "LMN", "Legal Marijuana Now Party", null, "#007A5E"],
  ["mnlp", "Libertarian Party of Minnesota", "LPMN", "Libertarian Party of Minnesota", null, "#EFCB03"]
]);
add("US-SD", [
  ["sdlp", "Libertarian Party of South Dakota", "LPSD", "Libertarian Party of South Dakota", null, "#F3C719"]
]);
add("US-NE", [
  ["neafp", "America First Party", "AFP", "America First Party (2026)", null, "#001A4D"],
  ["nelmn", "Nebraska Legal Marijuana NOW Party", "LMN", "Legal Marijuana Now Party", null, "#2E6B30"],
  ["nelp", "Libertarian Party of Nebraska", "LPNE", "Libertarian Party of Nebraska", null, "#F3C816"],
  ["newpp", "Nebraska Working People Party", "NWPP", "Nebraska Working People Party", null, "#0C263F"]
]);
add("US-KS", [
  ["kslp", "Libertarian Party of Kansas", "LPKS", "Libertarian Party of Kansas", null, "#A88F3D"],
  ["ksunited", "United Kansas: The Free State Party", "UK", "United Kansas", null, "#E0A022"]
]);
add("US-CO", [
  ["coacp", "American Constitution Party", "ACP", "American Constitution Party (Colorado)", null, "#A356DE"],
  ["coavp", "Approval Voting Party", "AVP", "Approval Voting Party", null, "#191970"],
  ["cocenter", "Colorado Center Party", "CCP", "Colorado Center Party", null, "#7031A0"],
  ["cogreen", "Green Party of Colorado", "GPCO", "Green Party of Colorado", null, "#39B767"],
  ["colp", "Libertarian Party of Colorado", "LPCO", "Libertarian Party of Colorado", null, "#F2C508"],
  ["counity", "Unity Party of Colorado", "Unity", "Unity Party of America", null, "#00008B"],
  ["conolabels", "No Labels Party of Colorado", "No Labels", "No Labels", null, "#000000"],
  ["cofwd", "Colorado Forward Party", "Forward", "Forward Party (United States)", null, "#25204D"]
]);
add("US-NM", [
  ["nmlp", "Libertarian Party of New Mexico", "LPNM", "Libertarian Party of New Mexico", null, "#FCD600"],
  ["nmgreen", "Green Party of New Mexico", "GPNM", "Green Party of New Mexico", null, "#17AA5C"],
  ["nmfwd", "New Mexico Forward Party", "Forward", "Forward Party (United States)", null, "#490D67"]
]);

// ---- North America: US minor parties, second batch (23 Oct) ----
add("US-AZ", [
  ["azlp", "Arizona Libertarian Party", "AZLP", "Arizona Libertarian Party", null, "#FFC309"],
  ["azgreen", "Arizona Green Party", "AZGP", "Arizona Green Party", null, "#058741"],
  ["aznolabels", "No Labels Party of Arizona", "No Labels", "No Labels", null, "#152B40"]
]);
add("US-UT", [
  ["utcp", "Constitution Party of Utah", "CPU", "Constitution Party (United States)", null, "#810102"],
  ["utlp", "Libertarian Party of Utah", "UTLP", "Libertarian Party of Utah", null, "#F3C719"],
  ["utfwd", "Forward Party of Utah", "Forward", "Forward Party (United States)", null, "#3A145F"]
]);
add("US-WY", [
  ["wycp", "Constitution Party of Wyoming", "CPWY", "Constitution Party (United States)", null, "#E7312F"],
  ["wylp", "Libertarian Party of Wyoming", "LPWY", "Libertarian Party of Wyoming", null, "#F3C719"]
]);
add("US-MT", [
  ["mtlp", "Montana Libertarian Party", "MTLP", "Montana Libertarian Party", null, "#F3C718"]
]);
add("US-ID", [
  ["idlp", "Libertarian Party of Idaho", "LPID", "Libertarian Party of Idaho", null, "#FED105"],
  ["idcp", "Constitution Party of Idaho", "CPID", "Constitution Party (United States)", null, "#BB141B"]
]);
add("US-NV", [
  ["nviap", "Independent American Party of Nevada", "IAP", "Independent American Party of Nevada", null, "#A356DE"],
  ["nvlp", "Libertarian Party of Nevada", "LPNV", "Libertarian Party of Nevada", null, "#F2C719"],
  ["nvnolabels", "No Labels Party of Nevada", "No Labels", "No Labels", null, "#000000"]
]);
add("US-CA", [
  ["caaip", "American Independent Party", "AIP", "American Independent Party", null, "#061D5A"],
  ["cagreen", "Green Party of California", "GPCA", "Green Party of California", null, "#16A95A"],
  ["calp", "Libertarian Party of California", "LPC", "Libertarian Party of California", null, "#F3C816"],
  ["capfp", "Peace and Freedom Party", "PFP", "Peace and Freedom Party", null, "#00FF00"]
]);
add("US-OR", [
  ["orcp", "Constitution Party of Oregon", "CPO", "Constitution Party of Oregon", null, "#33671F"],
  ["orip", "Independent Party of Oregon", "IPO", "Independent Party of Oregon", null, "#0A4599"],
  ["orlp", "Libertarian Party of Oregon", "LPO", "Libertarian Party of Oregon", null, "#F3C719"],
  ["orpgp", "Pacific Green Party of Oregon", "PGP", "Pacific Green Party", null, "#008400"],
  ["orprog", "Progressive Party of Oregon", "PPO", "Oregon Progressive Party", null, "#5FD170"],
  ["orwfp", "Oregon Working Families Party", "OR WFP", "Working Families Party", null, "#F5573E"]
]);
add("US-AK", [
  ["aklp", "Alaska Libertarian Party", "ALP", "Alaska Libertarian Party", null, "#E3C957"]
]);
add("US-HI", [
  ["higreen", "Green Party of Hawaii", "GPH", "Green Party of Hawaii", null, "#00A85B"],
  ["hilp", "Libertarian Party of Hawaiʻi", "LPH", "Libertarian Party of Hawaii", null, "#FFC80E"]
]);
add("US-NC", [
  ["ncgreen", "North Carolina Green Party", "NCGP", "North Carolina Green Party", null, "#00A95B"],
  ["nclp", "Libertarian Party of North Carolina", "LPNC", "Libertarian Party of North Carolina", null, "#F8D000"]
]);
add("US-SC", [
  ["scalliance", "Alliance Party of South Carolina", "APSC", "Alliance Party of South Carolina", null, "#0D8BA2"],
  ["sccp", "South Carolina Constitution Party", "SCCP", "Constitution Party (United States)", null, "#1D5AA8"],
  ["scgreen", "South Carolina Green Party", "SCGP", "South Carolina Green Party", null, "#1E7857"],
  ["scfwd", "Forward Party of South Carolina", "Forward", "Forward Party (United States)", null, "#182742"],
  ["sclp", "Libertarian Party of South Carolina", "LPSC", "Libertarian Party of South Carolina", null, "#FFC600"],
  ["scwp", "South Carolina Workers' Party", "SCWP", "South Carolina Workers Party", null, "#041A2F"],
  ["scucp", "United Citizens Party", "UCP", "United Citizens Party", null, "#000000"]
]);
add("US-FL", [
  ["flafp", "America First Party of Florida", "AFP", "List of political parties in Florida", null, "#02193B"],
  ["flasp", "American Solidarity Party of Florida", "ASP", "American Solidarity Party", null, "#F27121"],
  ["flboricua", "Boricua Party", "Boricua", "List of political parties in Florida", null, "#29BCEF"],
  ["flcwp", "Coalition With Purpose", "CWP", "List of political parties in Florida", null, "#001B4A"],
  ["flcons", "Conservative Party of Florida", "CPF", "List of political parties in Florida", null, "#E41D36"],
  ["flcp", "Constitution Party of Florida", "CPFL", "Constitution Party (United States)", null, "#810000"],
  ["fleco", "Ecology Party of Florida", "EPF", "Ecology Party of Florida", null, "#66CFF5"],
  ["flfwd", "Florida Forward Party", "Forward", "Forward Party (United States)", null, "#F11D09"],
  ["flgreen", "Green Party of Florida", "GPF", "Green Party of Florida", null, "#01A95C"],
  ["flip", "Independent Party of Florida", "IPF", "Independent Party of Florida", null, "#A23A37"],
  ["fljeff", "Jeffersonian Party of Florida", "JPF", "List of political parties in Florida", null, "#081BE0"],
  ["fllp", "Libertarian Party of Florida", "LPF", "Libertarian Party of Florida", null, "#FCD20A"],
  ["flmgtow", "Men Going Their Own Way", "MGTOW", "List of political parties in Florida", null, "#FCE92A"],
  ["flpsl", "Party for Socialism and Liberation – Florida", "PSL", "Party for Socialism and Liberation", null, "#ED1C22"],
  ["flwtp", "We the People", "WTP", "List of political parties in Florida", null, "#17568B"]
]);
add("VI", [
  ["icm", "Independent Citizens Movement", "ICM", "Independent Citizens Movement", null, "#00026F"]
]);
add("US-MS", [
  ["mslp", "Libertarian Party of Mississippi", "LPMS", "Libertarian Party of Mississippi", null, "#F2C81A"],
  ["msnolabels", "No Labels Party of Mississippi", "No Labels", "No Labels", null, "#000000"]
]);
add("US-LA", [
  ["lagreen", "Green Party of Louisiana", "GPLA", "Green Party of Louisiana", null, "#9AC760"],
  ["lalp", "Libertarian Party of Louisiana", "LPLA", "Libertarian Party of Louisiana", null, "#C19E37"]
]);
add("US-AR", [
  ["arlp", "Libertarian Party of Arkansas", "LPAR", "Libertarian Party of Arkansas", null, "#FFD504"]
]);
add("US-OK", [
  ["oklp", "Libertarian Party of Oklahoma", "OKLP", "Libertarian Party of Oklahoma", null, "#FED105"]
]);
add("US-TX", [
  ["txlp", "Libertarian Party of Texas", "LPTX", "Libertarian Party of Texas", null, "#FFDE00"],
  ["txgreen", "Green Party of Texas", "GPTX", "Green Party of Texas", null, "#01A85A"]
]);
add("US", [
  ["wfp", "Working Families Party", "WFP", "Working Families Party", null, "#F5563C"],
  ["fwd", "Forward Party", "Forward", "Forward Party (United States)", null, "#301A55"],
  ["nolabels", "No Labels", "No Labels", "No Labels", null, "#000000"],
  ["gpus", "Green Party of the United States", "GPUS", "Green Party of the United States", null, "#03A85C"],
  ["lp", "Libertarian Party", "LP", "Libertarian Party (United States)", null, "#FFD100"],
  ["cp", "Constitution Party", "CP", "Constitution Party (United States)", null, "#A356DE"],
  ["asp", "American Solidarity Party", "ASP", "American Solidarity Party", null, "#EF7222"],
  ["cpusa", "Communist Party USA", "CPUSA", "Communist Party USA", null, "#C83737"],
  ["alliance", "Alliance Party", "AP", "Alliance Party (United States)", null, "#45A0B2"],
  ["liberal", "Liberal Party USA", "LPUSA", "Liberal Party USA", null, "#0B106B"],
  ["reform", "Reform Party of the United States of America", "RPUSA", "Reform Party of the United States of America", null, "#5E1C55"],
  ["swp", "Socialist Workers Party", "SWP", "Socialist Workers Party (United States)", null, "#AA0000"],
  ["prohib", "Prohibition Party", "PRO", "Prohibition Party", null, "#FF00FF"],
  ["sep", "Socialist Equality Party", "SEP", "Socialist Equality Party (United States)", null, "#BA141A"],
  ["spusa", "Socialist Party of the United States of America", "SPUSA", "Socialist Party USA", null, "#ED1F24"],
  ["pirate", "United States Pirate Party", "USPP", "United States Pirate Party", null, "#572B85"],
  ["acp", "American Communist Party", "ACP", "American Communist Party (2024)", null, "#C11616"]
]);

// ---- North America: Caribbean, Bermuda and Saint Pierre and Miquelon (24 Oct) ----
P["PM"] = P["PM"] || [];
P["BM"] = P["BM"] || [];
P["BS"] = P["BS"] || [];
P["TC"] = P["TC"] || [];
P["CU"] = P["CU"] || [];
P["KY"] = P["KY"] || [];
P["JM"] = P["JM"] || [];
P["HT"] = P["HT"] || [];
P["DO"] = P["DO"] || [];
P["PR"] = P["PR"] || [];
P["VG"] = P["VG"] || [];
P["AI"] = P["AI"] || [];
P["MF"] = P["MF"] || [];
P["SX"] = P["SX"] || [];
P["BQ-SA"] = P["BQ-SA"] || [];
P["BQ-SE"] = P["BQ-SE"] || [];
P["BL"] = P["BL"] || [];
P["KN"] = P["KN"] || [];
P["KN-N"] = P["KN-N"] || [];
P["AG"] = P["AG"] || [];
P["MS"] = P["MS"] || [];
P["GP"] = P["GP"] || [];
P["DM"] = P["DM"] || [];
P["MQ"] = P["MQ"] || [];
P["LC"] = P["LC"] || [];
P["BB"] = P["BB"] || [];
P["VC"] = P["VC"] || [];
P["GD"] = P["GD"] || [];
P["TT-TOB"] = P["TT-TOB"] || [];
P["TT"] = P["TT"] || [];
P["AW"] = P["AW"] || [];
P["CW"] = P["CW"] || [];
P["BQ-BO"] = P["BQ-BO"] || [];
add("PM", [
  ["ad", "Archipelago Tomorrow", "AD", "Archipelago Tomorrow", null, "#ED7F10"],
  ["csla", "Focus on the Future", "CSLA", "fr:Cap sur l'avenir", null, "#F8E92E"],
  ["epc", "Together to Build", "EPC", "fr:Ensemble pour construire", null, "#E30040"]
]);
add("BM", [
  ["plp", "Progressive Labour Party", "PLP", "Progressive Labour Party (Bermuda)", null, "#048543"],
  ["oba", "One Bermuda Alliance", "OBA", "One Bermuda Alliance", null, "#D70025"],
  ["fdm", "Free Democratic Movement", "FDM", "Free Democratic Movement", null, "#E4C061"]
]);
add("BS", [
  ["plp", "Progressive Liberal Party", "PLP", "Progressive Liberal Party", null, "#FFD700"],
  ["fnm", "Free National Movement", "FNM", "Free National Movement", null, "#ED2425"],
  ["coi", "Coalition of Independents", "COI", "Coalition of Independents", null, "#5CE1E6"]
]);
add("TC", [
  ["pnp", "Progressive National Party", "PNP", "Progressive National Party (Turks and Caicos Islands)", null, "#FDED02"],
  ["pdm", "People's Democratic Movement", "PDM", "People's Democratic Movement (Turks and Caicos Islands)", null, "#124D87"]
]);
add("CU", [
  ["pcc", "Communist Party of Cuba", "PCC", "Communist Party of Cuba", null, "#FF0000"],
  ["mcl", "Christian Liberation Movement", "MCL", "Christian Liberation Movement", null, "#0A26EB"],
  ["unpacu", "Patriotic Union of Cuba", "UNPACU", "Patriotic Union of Cuba", null, "#000000"]
]);
add("KY", [
  ["ppm", "People's Progressive Movement", "PPM", "People's Progressive Movement (Cayman Islands)", null, "#EB2326"],
  ["ccp", "Caymanian Community Party", "CCP", "Caymanian Community Party", null, "#05DDD7"],
  ["cinp", "Cayman Islands National Party", "CINP", "Cayman Islands National Party", null, "#400A5E"]
]);
add("JM", [
  ["jlp", "Jamaica Labour Party", "JLP", "Jamaica Labour Party", null, "#2C9939"],
  ["pnp", "People's National Party", "PNP", "People's National Party", null, "#F69927"]
]);
add("HT", [
  ["opl", "Struggling People's Organization", "OPL", "Struggling People's Organization", null, "#07CB06"],
  ["fl", "Fanmi Lavalas", "FL", "Fanmi Lavalas", null, "#002DA4"],
  ["aaa", "Haiti in Action", "AAA", "Haiti in Action", null, "#009535"],
  ["inite", "Patriotic Unity", "Inite", "Inite", null, "#288F34"],
  ["lapeh", "Alternative League for Haitian Progress and Emancipation", "LAPEH", "Alternative League for Haitian Progress and Emancipation", null, "#F3E601"],
  ["fusion", "Fusion of Haitian Social Democrats", "Fusion", "Fusion of Haitian Social Democrats", null, "#FFF001"],
  ["renmen", "Renmen Ayiti", "RA", "Renmen Ayiti", null, "#F6050E"],
  ["ppd", "Platfòm Pitit Desalin", "PPD", "Platfòm Pitit Desalin", null, "#FF0000"]
]);
add("DO", [
  ["prm", "Modern Revolutionary Party", "PRM", "Modern Revolutionary Party", null, "#175DA3"],
  ["fp", "People's Force", "FP", "People's Force", null, "#00AC5B"],
  ["pld", "Dominican Liberation Party", "PLD", "Dominican Liberation Party", null, "#812991"],
  ["prsc", "Social Christian Reformist Party", "PRSC", "Social Christian Reformist Party", null, "#FF0000"],
  ["prsd", "Revolutionary Social Democratic Party", "PRSD", "Revolutionary Social Democratic Party", null, "#5293EF"],
  ["dxc", "Dominicans for Change", "DxC", "Dominicans for Change", null, "#00AEEF"],
  ["prl", "Liberal Reformist Party", "PRL", "Liberal Reformist Party (Dominican Republic)", null, "#145E2B"],
  ["pnvc", "National Citizen Will Party", "PNVC", "National Citizen Will Party", null, "#0060AF"],
  ["pais", "Country Alliance", "ALPAÍS", "Country Alliance (Dominican Republic)", null, "#00ACA1"],
  ["prd", "Dominican Revolutionary Party", "PRD", "Dominican Revolutionary Party", null, "#009EFF"],
  ["pqdc", "Quisqueyano Christian Democratic Party", "PQDC", "Quisqueyano Christian Democratic Party", null, "#FEDB1D"],
  ["od", "Democratic Choice", "OD", "Democratic Choice (Dominican Republic)", null, "#46281E"]
]);
add("PR", [
  ["pnp", "New Progressive Party", "PNP", "New Progressive Party (Puerto Rico)", null, "#161686"],
  ["ppd", "Popular Democratic Party", "PPD", "Popular Democratic Party (Puerto Rico)", null, "#ED1D24"],
  ["pip", "Puerto Rican Independence Party", "PIP", "Puerto Rican Independence Party", null, "#24823D"],
  ["pd", "Project Dignity", "PD", "Proyecto Dignidad", null, "#00ADC6"],
  ["mvc", "Citizens' Victory Movement", "MVC", "Movimiento Victoria Ciudadana", null, "#E0A230"],
  ["alianza", "Alianza", "Alianza", "Alianza de País", null, "#CFB731"]
]);
add("VG", [
  ["vip", "Virgin Islands Party", "VIP", "Virgin Islands Party", null, "#00B455"],
  ["pvim", "Progressive Virgin Islands Movement", "PVIM", "Progressive Virgin Islands Movement", null, "#238ACD"],
  ["ndp", "National Democratic Party", "NDP", "National Democratic Party (British Virgin Islands)", null, "#E21E26"]
]);
add("AI", [
  ["auf", "Anguilla United Front", "AUF", "Anguilla United Front", null, "#FFFF1E"],
  ["apm", "Anguilla Progressive Movement", "APM", "Anguilla Progressive Movement", null, "#97CCEF"],
  ["art", "Anguilla Reliable Team", "ART", "2025 Anguillian general election", null, "#217D28"]
]);
add("MF", [
  ["rrr", "Saint-Martinois Rally", "RRR", "Saint-Martinois Rally", null, "#03693A"],
  ["ud", "Union for Democracy", "UD", "Union for Democracy (Saint Martin)", null, "#0066CC"],
  ["hope", "Hope Party", "Hope", "2022 Saint Martin Territorial Council election", null, "#01AEF2"]
]);
add("SX", [
  ["ursm", "Unified Resilient St. Maarten Movement", "URSM", "Unified Resilient St. Maarten Movement", null, "#13586F"],
  ["dp", "Democratic Party Sint Maarten", "DP", "Democratic Party Sint Maarten", null, "#E31D1A"],
  ["na", "National Alliance", "NA", "National Alliance (Sint Maarten)", null, "#352D7D"],
  ["upp", "United People's Party", "UPP", "United People's Party (Sint Maarten)", null, "#40B54C"]
]);
add("BQ-SA", [
  ["wipm", "Windward Islands People's Movement", "WIPM", "Windward Islands People's Movement", null, "#F69239"],
  ["pep", "Party for Progress, Equality and Prosperity", "PEP", "List of political parties in Saba", null, "#2F5F73"]
]);
add("BQ-SE", [
  ["plp", "Progressive Labour Party", "PLP", "Progressive Labour Party (Sint Eustatius)", null, "#FE9601"],
  ["sedp", "St. Eustatius Democratic Party", "DP", "Democratic Party (Sint Eustatius)", null, "#CF2D28"]
]);
add("BL", [
  ["sbae", "Saint-Barth Action Équilibre", "SBAE", "Action Balance and Transparence", null, "#3AA838"],
  ["sbf", "Saint Barth First!", "SBF", "Saint Barth First!", null, "#0066CC"]
]);
add("KN", [
  ["sknlp", "Saint Kitts and Nevis Labour Party", "SKNLP", "Saint Kitts and Nevis Labour Party", null, "#ED1B24"],
  ["peoplp", "People's Labour Party", "PLP", "People's Labour Party (Saint Kitts and Nevis)", null, "#FE9800"],
  ["pam", "People's Action Movement", "PAM", "People's Action Movement", null, "#FDF902"]
]);
add("KN-N", [
  ["ccm", "Concerned Citizens' Movement", "CCM", "Concerned Citizens' Movement", null, "#0086E5"],
  ["nrp", "Nevis Reformation Party", "NRP", "Nevis Reformation Party", null, "#4AAB2A"]
]);
add("AG", [
  ["ablp", "Antigua and Barbuda Labour Party", "ABLP", "Antigua and Barbuda Labour Party", null, "#CE3728"],
  ["upp", "United Progressive Party", "UPP", "United Progressive Party", null, "#2B2E73"],
  ["bpm", "Barbuda People's Movement", "BPM", "Barbuda People's Movement", null, "#FCFD01"]
]);
add("MS", [
  ["ua", "United Alliance", "UA", "United Alliance (Montserrat)", null, "#0C1C5F"],
  ["pdm", "People's Democratic Movement", "PDM", "People's Democratic Movement (Montserrat)", null, "#C01F2F"],
  ["mcap", "Movement for Change and Prosperity", "MCAP", "Movement for Change and Prosperity", null, "#FFEA01"]
]);
add("GP", [
  ["gusr", "United Guadeloupe, Solidary and Responsible", "GUSR", "United Guadeloupe, Solidary and Responsible", null, "#344F95"],
  ["ps", "Socialist Party", "PS", "Socialist Party (France)", "S&D", "#E3265B"],
  ["ppdg", "Progressive Democratic Party of Guadeloupe", "PPDG", "Progressive Democratic Party of Guadeloupe", null, "#09AD56"],
  ["eco", "The Ecologists", "LE", "The Ecologists", "Greens/EFA", "#00A85A"],
  ["lr", "The Republicans", "LR", "The Republicans (France)", "EPP", "#0043B0"],
  ["rn", "National Rally", "RN", "National Rally", "PfE", "#1B4677"]
]);
add("DM", [
  ["dlp", "Dominica Labour Party", "DLP", "Dominica Labour Party", null, "#ED1C24"]
]);
add("MQ", [
  ["ppm", "Martinican Progressive Party", "PPM", "Martinican Progressive Party", null, "#FFB6C1"],
  ["mim", "Martinican Independence Movement", "MIM", "Martinican Independence Movement", null, "#000000"],
  ["rdm", "Martinican Democratic Rally", "RDM", "Martinican Democratic Rally", null, "#DB2323"],
  ["peyia", "Péyi-A", "Péyi-A", "Péyi-A", null, "#01A358"],
  ["eco", "The Ecologists", "LE", "The Ecologists", "Greens/EFA", "#00A85A"],
  ["lr", "The Republicans", "LR", "The Republicans (France)", "EPP", "#0043B0"],
  ["ps", "Socialist Party", "PS", "Socialist Party (France)", "S&D", "#E3265B"]
]);
add("LC", [
  ["slp", "Saint Lucia Labour Party", "SLP", "Saint Lucia Labour Party", null, "#ED1D25"],
  ["uwp", "United Workers Party", "UWP", "United Workers Party (Saint Lucia)", null, "#EFCC1F"]
]);
add("BB", [
  ["blp", "Barbados Labour Party", "BLP", "Barbados Labour Party", null, "#EC2027"],
  ["dlp", "Democratic Labour Party", "DLP", "Democratic Labour Party (Barbados)", null, "#FFFF00"],
  ["fod", "Friends of Democracy", "FOD", "Friends of Democracy", null, "#03A144"]
]);
add("VC", [
  ["ndp", "New Democratic Party", "NDP", "New Democratic Party (Saint Vincent and the Grenadines)", null, "#FFDE15"],
  ["ulp", "Unity Labour Party", "ULP", "Unity Labour Party", null, "#F30423"]
]);
add("GD", [
  ["ndc", "National Democratic Congress", "NDC", "National Democratic Congress (Grenada)", null, "#FECA09"],
  ["nnp", "New National Party", "NNP", "New National Party (Grenada)", null, "#026701"],
  ["dpm", "Democratic People's Movement", "DPM", "Democratic People's Movement (Grenada)", null, "#F37020"]
]);
add("TT-TOB", [
  ["tpp", "Tobago People's Party", "TPP", "Tobago People's Party", null, "#008BE4"],
  ["pnmtob", "Tobago Council of the People's National Movement", "PNM", "Tobago Council of the People's National Movement", null, "#E62934"],
  ["pf", "Patriotic Front", "PF", "Patriotic Front (Trinidad and Tobago)", null, "#9F6560"]
]);
add("TT", [
  ["unc", "United National Congress", "UNC", "United National Congress", null, "#FFD400"],
  ["pf", "Patriotic Front", "PF", "Patriotic Front (Trinidad and Tobago)", null, "#9F6560"],
  ["cop", "Congress of the People", "COP", "Congress of the People (Trinidad and Tobago)", null, "#E9372D"]
]);
add("AW", [
  ["avp", "Aruban People's Party", "AVP", "Aruban People's Party", null, "#047F36"],
  ["mep", "People's Electoral Movement", "MEP", "People's Electoral Movement (Aruba)", null, "#F4C515"],
  ["futuro", "FUTURO", "FUTURO", "FUTURO", null, "#C42565"],
  ["ppa", "Aruban Patriotic Party", "PPA", "Aruban Patriotic Party", null, "#FFA500"],
  ["raiz", "RAIZ", "RAIZ", "RAIZ", null, "#2D3E50"],
  ["a21", "Accion 21", "A21", "Accion 21", null, "#0093D5"],
  ["mas", "Aruban Sovereignty Movement", "MAS", "Aruban Sovereignty Movement", null, "#54C2E3"]
]);
add("CW", [
  ["mfk", "Movement for the Future of Curaçao", "MFK", "Movement for the Future of Curaçao", null, "#5292DA"],
  ["pnp", "National People's Party", "PNP", "National People's Party (Curaçao)", null, "#03733B"],
  ["par", "Real Alternative Party", "PAR", "Real Alternative Party", null, "#FFC70A"],
  ["man", "Partido MAN", "MAN", "Partido MAN", null, "#00237D"]
]);
add("BQ-BO", [
  ["udb", "Bonaire Democratic Party", "PDB", "Bonaire Democratic Party", null, "#A31E22"],
  ["upb", "Bonaire Patriotic Union", "UPB", "Bonaire Patriotic Union", null, "#00AC00"],
  ["mpb", "Bonaire People's Movement", "MPB", "Bonaire People's Movement", null, "#36BCEE"],
  ["m21", "Movement 21", "M21", "Movement 21 (Bonaire)", null, "#FF808B"]
]);

// ---- North America: Mexico and Central America, plus the Civic Renovation Party (25 Oct) ----
P["DO"] = P["DO"] || [];
P["MX"] = P["MX"] || [];
P["GT"] = P["GT"] || [];
P["BZ"] = P["BZ"] || [];
P["SV"] = P["SV"] || [];
P["HN"] = P["HN"] || [];
P["NI"] = P["NI"] || [];
P["CR"] = P["CR"] || [];
P["PA"] = P["PA"] || [];
add("DO", [
  ["prc", "Civic Renovation Party", "PRC", "Civic Renovation Party", null, "#4B9E34"]
]);
add("MX", [
  ["morena", "National Regeneration Movement", "MORENA", "Morena (political party)", null, "#AA0000"],
  ["pan", "National Action Party", "PAN", "National Action Party (Mexico)", null, "#18327D"],
  ["pvem", "Ecologist Green Party of Mexico", "PVEM", "Ecologist Green Party of Mexico", null, "#50B747"],
  ["pt", "Labor Party", "PT", "Labor Party (Mexico)", null, "#DA251D"],
  ["pri", "Institutional Revolutionary Party", "PRI", "Institutional Revolutionary Party", null, "#00923F"],
  ["mc", "Citizens' Movement", "MC", "Citizens' Movement (Mexico)", null, "#FF8300"],
  ["prd", "Party of the Democratic Revolution", "PRD", "Party of the Democratic Revolution", null, "#FFCB01"],
  ["fxm", "Force for Mexico", "FXM", "Force for Mexico", null, "#EC62A0"],
  ["pes", "Solidarity Encounter Party", "PES", "Solidarity Encounter Party", null, "#5A2A7C"],
  ["panal", "New Alliance Party", "PANAL", "New Alliance Party (Mexico)", null, "#00A4AC"],
  ["rsp", "Progressive Social Networks", "RSP", "Progressive Social Networks", null, "#C82039"],
  ["hagamos", "Hagamos", "Hagamos", "es:Hagamos", null, "#8A2E91"],
  ["futuro", "Futuro", "Futuro", "es:Futuro (partido político)", null, "#F69995"],
  ["mlpn", "Movimiento Levántate para Nayarit", "MLPN", "es:Movimiento Levántate para Nayarit", null, "#E66FA7"],
  ["pas", "Sinaloan Party", "PAS", "es:Partido Sinaloense", null, "#340874"]
]);
add("GT", [
  ["vamos", "Let's Go for a Different Guatemala", "VAMOS", "Vamos (Guatemala)", null, "#1B55A0"],
  ["une", "National Unity of Hope", "UNE", "National Unity of Hope", null, "#50A700"],
  ["semilla", "Seed Movement", "Semilla", "Movimiento Semilla", null, "#00A79E"],
  ["cabal", "Cabal", "Cabal", "Cabal (political party)", null, "#2147F0"],
  ["valor", "Valor", "Valor", "Valor (political party)", null, "#1E9DA6"],
  ["viva", "Vision with Values", "VIVA", "Vision with Values", null, "#00A3E6"],
  ["todos", "Todos", "Todos", "Todos (Guatemala)", null, "#662D91"],
  ["nosotros", "Nosotros", "Nosotros", "Nosotros (political party)", null, "#CF152D"],
  ["vos", "Will, Opportunity and Solidarity", "VOS", "Will, Opportunity and Solidarity", null, "#D00D80"],
  ["bien", "Bienestar Nacional", "BIEN", "Bienestar Nacional", null, "#00518D"],
  ["creo", "Commitment, Renewal and Order", "CREO", "Commitment, Renewal and Order", null, "#FCC906"],
  ["victoria", "Victory", "Victoria", "Victory (political party)", null, "#ED1C24"],
  ["pu", "Unionist Party", "PU", "Unionist Party (Guatemala)", null, "#2D2D79"],
  ["elefante", "Elephant Community", "CE", "Elephant Community", null, "#FFEF00"],
  ["winaq", "Winaq", "Winaq", "Winaq", null, "#ED1C24"],
  ["cambio", "Change", "Cambio", "Cambio (political party)", null, "#153679"],
  ["azul", "Blue Party", "PA", "Blue Party (Guatemala)", null, "#1F21AA"],
  ["urng", "Guatemalan National Revolutionary Unity", "URNG", "Guatemalan National Revolutionary Unity", null, "#FF1B25"],
  ["podemos", "Podemos", "Podemos", "Podemos (Guatemala)", null, "#1B305B"],
  ["mlp", "Movement for the Liberation of Peoples", "MLP", "Movement for the Liberation of Peoples", null, "#E42223"],
  ["phg", "Humanist Party of Guatemala", "PHG", "Humanist Party of Guatemala", null, "#242C57"]
]);
add("BZ", [
  ["pup", "People's United Party", "PUP", "People's United Party", null, "#004A81"],
  ["udp", "United Democratic Party", "UDP", "United Democratic Party (Belize)", null, "#ED1D24"]
]);
add("SV", [
  ["ni", "Nuevas Ideas", "NI", "Nuevas Ideas", null, "#00ADEF"],
  ["pcn", "National Coalition Party", "PCN", "National Coalition Party (El Salvador)", null, "#1837B4"],
  ["arena", "Nationalist Republican Alliance", "ARENA", "Nationalist Republican Alliance", null, "#005AAB"],
  ["pdc", "Christian Democratic Party", "PDC", "Christian Democratic Party (El Salvador)", null, "#00732E"],
  ["vamos", "Let's Go", "Vamos", "Vamos (El Salvador)", null, "#104C90"],
  ["fmln", "Farabundo Martí National Liberation Front", "FMLN", "Farabundo Martí National Liberation Front", null, "#D3252F"],
  ["gana", "Grand Alliance for National Unity", "GANA", "Grand Alliance for National Unity", null, "#E67306"],
  ["fs", "Solidary Force", "FS", "Solidary Force", null, "#E2E415"],
  ["nt", "Our Time", "NT", "Nuestro Tiempo (El Salvador)", null, "#9ECE67"]
]);
add("HN", [
  ["pnh", "National Party of Honduras", "PNH", "National Party of Honduras", null, "#007DBC"],
  ["plh", "Liberal Party of Honduras", "PLH", "Liberal Party of Honduras", null, "#EA453F"],
  ["libre", "Liberty and Refoundation", "LIBRE", "Liberty and Refoundation", null, "#D4001F"],
  ["pinu", "Innovation and Unity Party", "PINU", "Innovation and Unity Party", null, "#FF7911"],
  ["dch", "Christian Democratic Party of Honduras", "DCH", "Christian Democratic Party of Honduras", null, "#00923A"]
]);
add("NI", [
  ["fsln", "Sandinista National Liberation Front", "FSLN", "Sandinista National Liberation Front", null, "#8B0000"],
  ["plc", "Constitutionalist Liberal Party", "PLC", "Constitutionalist Liberal Party", null, "#FF0000"],
  ["aln", "Nicaraguan Liberal Alliance", "ALN", "Nicaraguan Liberal Alliance", null, "#ED1B24"],
  ["yatama", "Yapti Tasba Masraka Nanih Asla Takanka", "YATAMA", "YATAMA", null, "#7C1C2A"],
  ["pli", "Independent Liberal Party", "PLI", "Independent Liberal Party (Nicaragua)", null, "#FF0000"],
  ["pccn", "Nicaraguan Party of the Christian Path", "PCCN", "Nicaraguan Party of the Christian Path", null, "#00B2EC"],
  ["apre", "Alliance for the Republic", "APRE", "Alliance for the Republic (Nicaragua)", null, "#800080"]
]);
add("CR", [
  ["pps", "Sovereign People's Party", "PPSO", "Sovereign People's Party (Costa Rica)", null, "#0CA3B5"],
  ["pln", "National Liberation Party", "PLN", "National Liberation Party (Costa Rica)", null, "#4C8B3D"],
  ["fa", "Broad Front", "FA", "Broad Front (Costa Rica)", null, "#F7DF00"],
  ["pusc", "Social Christian Unity Party", "PUSC", "Social Christian Unity Party", null, "#034582"],
  ["pac", "Citizens' Action Party", "PAC", "Citizens' Action Party (Costa Rica)", null, "#E0003E"],
  ["pnr", "New Republic Party", "PNR", "New Republic Party (Costa Rica)", null, "#14375D"],
  ["up", "United We Can", "UP", "United We Can", null, "#813F8C"],
  ["png", "New Generation Party", "PNG", "New Generation Party (Costa Rica)", null, "#006EAA"],
  ["plp", "Progressive Liberal Party", "PLP", "Progressive Liberal Party (Costa Rica)", null, "#FF6B00"],
  ["ppsd", "Social Democratic Progress Party", "PPSD", "Social Democratic Progress Party", null, "#44D62C"]
]);
add("PA", [
  ["vamos", "Let's Go", "Vamos", "Coalición Vamos", null, "#BF8200"],
  ["rm", "Realizing Goals", "RM", "Realizing Goals", null, "#4A8AFE"],
  ["prd", "Democratic Revolutionary Party", "PRD", "Democratic Revolutionary Party", null, "#003F87"],
  ["cd", "Democratic Change", "CD", "Democratic Change (Panama)", null, "#00A499"],
  ["pp", "Panameñista Party", "Panameñista", "Panameñista Party", null, "#572987"],
  ["moca", "Another Way Movement", "MOCA", "Another Way Movement", null, "#F27321"],
  ["alianza", "Alliance Party", "Alianza", "Alliance Party (Panama)", null, "#FF0000"],
  ["molirena", "Nationalist Republican Liberal Movement", "MOLIRENA", "Nationalist Republican Liberal Movement", null, "#FDD900"],
  ["popular", "People's Party", "PP", "People's Party (Panama)", null, "#7AC043"],
  ["pais", "Independent Social Alternative Party", "PAIS", "Independent Social Alternative Party", null, "#ED6D19"],
  ["fad", "Broad Front for Democracy", "FAD", "Broad Front for Democracy", null, "#FF0000"]
]);

// ---- 25 Oct: Somos (Mexico), New Brunswick NDP and Libertarians ----
add("MX", [ ["somos", "Somos", "Somos", "We Are (Mexico)", null, "#E4007C"] ]);
add("CA-NB", [
  ["nbndp", "New Brunswick New Democratic Party", "NDP", "New Brunswick New Democratic Party", null, "#F6951D"],
  ["nblpnb", "Libertarian Party of New Brunswick", "LPNB", "Libertarian Party of New Brunswick", null, "#FEE35E"]
]);

// ---- 26 Oct: Latvia (Gobzems' List, Latvian Russian Union, New Conservative Party) and the Green Party of Alberta ----
add("LV", [
  ["gobzems", "Gobzems' List", "GS", "Gobzems' List", null, "#00A18E"],
  ["lks", "Latvian Russian Union", "LKS", "Latvian Russian Union", null, "#3560A9"],
  ["jkp", "New Conservative Party", "JKP", "New Conservative Party (Latvia)", null, "#1A3469"]
]);
add("CA-AB", [ ["abgreen", "Green Party of Alberta", "Green", "Green Party of Alberta", null, "#3D9B35"] ]);

// ---- 27 Oct: UK nations, Crown Dependencies, Gibraltar, Spain, Andorra, Monaco, Iceland and France ----
add("GB-NIR", [
  ["irsp", "Irish Republican Socialist Party", "IRSP", "Irish Republican Socialist Party", null, "#F32727"],
  ["ccla", "Cross-Community Labour Alternative", "CCLA", "Cross-Community Labour Alternative", null, "#E71F29"],
  ["solidarity", "Solidarity", "Solidarity", "Solidarity (Ireland)", "Left", "#FF0031"],
  ["nicon", "Northern Ireland Conservatives", "Con", "Northern Ireland Conservatives", null, "#0095DA"]
]);
add("IM", [
  ["change", "Change Isle of Man", "Change", null, null, "#000E21"],
  ["imgreen", "Isle of Man Green Party", "Green", "Isle of Man Green Party", null, "#0B9444"],
  ["imfirst", "Isle of Man First", "IoMF", "Isle of Man First", null, "#EBDACC"],
  ["mv", "Mec Vannin", "MV", "Mec Vannin", null, "#007D18"]
]);
add("GB-ENG", [
  ["tusc", "Trade Unionist and Socialist Coalition", "TUSC", "Trade Unionist and Socialist Coalition", null, "#A50063"],
  ["advuk", "Advance UK", "Advance", "Advance UK", null, "#2B3478"]
]);
add("GG", [
  ["apg", "Alliance Party Guernsey", "APG", "Alliance Party Guernsey", null, "#E90E2A"],
  ["gp", "Guernsey Party", "GP", "Guernsey Party", null, "#548235"]
]);
add("JE", [
  ["aj", "Advance Jersey", "AJ", "Advance Jersey", null, "#3741F0"]
]);
add("IS", [
  ["l", "Democratic Party", "L", "Democratic Party (Iceland)", null, "#02427D"]
]);
add("GI", [
  ["tg", "Together Gibraltar", "TG", "Together Gibraltar", null, "#ED8555"]
]);
add("ES-GA", [
  ["ecg", "Galicia Common Space", "ECG", "gl:Espazo Común Galeguista", null, "#49B24E"]
]);
add("ES-CN", [
  ["amf", "Municipal Assemblies of Fuerteventura", "AMF", "Municipal Assemblies of Fuerteventura", null, "#1E2073"]
]);
add("ES-CT", [
  ["alhora", "Alhora", "Alhora", "Alhora", null, "#E6283E"],
  ["fnc", "National Front of Catalonia", "FNC", "National Front of Catalonia", null, "#49A6F6"]
]);
add("AD", [
  ["ul", "Lauredian Union", "UL", "Lauredian Union", null, "#191920"],
  ["tv", "Third Way", "TV", "Third Way (Andorra)", null, "#282560"],
  ["unp", "National Union of Progress", "UNP", "ca:Unió Nacional de Progrés", null, "#FFA500"]
]);
add("MC", [
  ["gen", "Génération Monaco", "GM", null, null, "#D71B3D"]
]);
add("FR", [
  ["volt", "Volt France", "Volt", "Volt France", "Greens/EFA", "#502379"],
  ["dp", "Democrats & Progressives", "D&P", "fr:Démocrates et progressistes", "Renew", "#FD3968"],
  ["rad", "Radical Party", "PR", "Radical Party (France)", "Renew", "#3362A3"],
  ["centristes", "The Centrists", "LC", "The Centrists", "EPP", "#2B446F"],
  ["ac", "Centrist Alliance", "AC", "Centrist Alliance", null, "#2D006C"],
  ["ccb", "Bonapartist Central Committee", "CCB", "Bonapartist Central Committee", null, "#7F65A2"],
  ["af", "French Future", "AF", "French Future", null, "#144778"],
  ["idl", "Identity-Liberties", "IDL", "Identity-Liberties", "ECR", "#00A269"],
  ["pg", "Left Party", "PG", "Left Party (France)", "Left", "#B3081B"],
  ["npa", "New Anticapitalist Party", "NPA", "New Anticapitalist Party", "Left", "#E42625"],
  ["rev", "Ecological Revolution for the Living", "REV", "Ecological Revolution for the Living", null, "#0EADB2"],
  ["pp", "Place Publique", "PP", "Place Publique", "S&D", "#FFF100"],
  ["ehbai", "Euskal Herria Bai", "EHBai", "Euskal Herria Bai", null, "#2FB29C"],
  ["gs", "Génération.s", "G.s", "Génération.s", null, "#CC1E55"],
  ["lapres", "L'Après", "L'Après", "L'Après", null, "#7F4FD9"],
  ["ge", "Ecology Generation", "GE", "Ecology Generation", null, "#5ABB48"],
  ["t44", "Territories44", "T44", "Territories44", null, "#00737A"],
  ["debout", "Debout!", "Debout!", "Debout!", null, "#FE4E57"],
  ["conv", "La Convention", "Conv.", "fr:La Convention", null, "#AF355C"],
  ["grs", "Republican and Socialist Left", "GRS", "Republican and Socialist Left", "Left", "#D1304F"],
  ["encommun", "En Commun", "EC", "En Commun", null, "#105099"],
  ["utiles", "Utiles", "Utiles", "fr:Utiles (parti)", null, "#008C69"],
  ["agir", "Act, the Constructive Right", "Agir", "Agir (France)", "Renew", "#3D4992"],
  ["libres", "Soyons Libres", "Libres!", "Soyons libres", null, "#092962"],
  ["olf", "Dare France", "OLF", null, null, "#062456"],
  ["nf", "We France", "NF", null, null, "#61B0DE"],
  ["ges", "Ecosocialist Left", "GES", "Ecosocialist Left", null, "#C5007A"],
  ["pl", "Freedom Party", "PL", null, null, "#0050BA"],
  ["batisseurs", "The Builders", "LB", null, null, "#091E5D"],
  ["poi", "Independent Workers' Party", "POI", "Independent Workers' Party", null, "#FF0000"],
  ["peps", "For a Popular and Social Ecology", "PEPS", "fr:Pour une écologie populaire et sociale", null, "#53AB32"],
  ["dlf", "Debout la France", "DLF", "Debout la France", null, "#0265AC"],
  ["prg", "Radical Party of the Left", "PRG", "Radical Party of the Left", null, "#F1C40E"],
  ["fed", "Democratic European Force", "FED", "Democratic European Force", "Renew", "#562E77"],
  ["fp", "Progressive Federation", "FP", "Progressive Federation", null, "#FB0358"],
  ["cnip", "National Centre of Independents and Peasants", "CNIP", "National Centre of Independents and Peasants", null, "#005CA9"],
  ["cap21", "Cap21", "Cap21", "Cap21", null, "#88C242"],
  ["mr", "Rurality Movement", "MR", "Rurality Movement", null, "#117B3E"],
  ["mrc", "Citizen and Republican Movement", "MRC", "Citizen and Republican Movement", null, "#DC371E"],
  ["via", "VIA, the Way of the People", "VIA", "VIA, the Way of the People", "ECR", "#003B5C"],
  ["uce", "Union of Centrists and Ecologists", "UCE", null, null, "#088A43"],
  ["mei", "Independent Ecological Movement", "MEI", "Independent Ecological Movement", null, "#6FBD42"],
  ["ecosol", "Les Écolos Solidaires", "LES", null, null, "#0E7C71"],
  ["ideal", "Ideal Citizens", "IC", null, null, "#120050"],
  ["lfh", "Humanist France", "LFH", "La France Humaniste", null, "#2828EA"],
  ["ecopos", "Écologie Positive", "EP", null, null, "#16B00F"],
  ["nd", "New Deal", "ND", "New Deal (France)", "S&D", "#C13388"],
  ["ads", "Alternative Democracy Socialism", "ADS", "fr:Alternative démocratie socialisme", null, "#EC1C24"],
  ["mdc", "Citizens Movement", "MDC", "fr:Mouvement des citoyens (France)", null, "#192241"],
  ["rdg", "The Radicals of the Left", "LRDG", "The Radicals of the Left", null, "#FEAE53"],
  ["ldm", "League of the South", "LdM", "fr:Ligue du Midi (mouvement politique)", null, "#C10D0E"],
  ["lvp", "The Popular Greens", "LVP", null, null, "#7C4FD1"],
  ["tem", "Territories in Movement", "TeM", "Territories in Movement", null, "#336087"],
  ["gc", "Citizens' Left", "GC", null, null, "#70A512"],
  ["rs", "Sovereign Republic", "RS", "fr:République souveraine", null, "#B20817"],
  ["pdf", "Party of France", "PdF", "Party of France", null, "#0069D3"],
  ["cj", "Comités Jeanne", "CJ", "Comités Jeanne", null, "#192B57"],
  ["mnr", "National Republican Movement", "MNR", "National Republican Movement", null, "#404040"],
  ["ar", "Royal Alliance", "AR", "Royal Alliance", null, "#EEC400"],
  ["nat", "The Nationalists", "LN", "The Nationalists (France)", null, "#0E244A"],
  ["sp", "Solidarity and Progress", "S&P", "fr:Solidarité et progrès", null, "#ED8676"],
  ["resistons", "Résistons!", "Résistons", "Résistons!", null, "#164194"],
  ["plib", "Libertarian Party", "PLIB", null, null, "#FFCC00"],
  ["unser", "Our Land", "UL", "Unser Land", "Greens/EFA", "#C20E19"],
  ["pb", "Breton Party", "PB", "Breton Party", null, "#20ADAB"],
  ["equinoxe", "Équinoxe", "Équinoxe", "Équinoxe (political party)", null, "#FFD412"],
  ["mdp", "Movement of Progressives", "MdP", "Movement of Progressives", null, "#9D005E"],
  ["pirate", "Pirate Party", "Pirate", "Pirate Party (France)", "Greens/EFA", "#8348B5"],
  ["pt", "Workers' Party", "PT", "fr:Parti des travailleurs (France, 2015)", null, "#C03A21"],
  ["revperm", "Révolution Permanente", "RP", "Révolution Permanente", null, "#C12627"],
  ["pcrf", "Communist Revolutionary Party of France", "PCRF", "Communist Revolutionary Party of France", null, "#D40000"],
  ["prc", "Communist Revolutionary Party", "PRC", "Communist Revolutionary Party (France)", null, "#FD0005"],
  ["prcf", "Pole of Communist Revival in France", "PRCF", "Pole of Communist Revival in France", null, "#FF0000"]
]);
{ const p = P["GB-WLS"].find(x => x.id === "heritage"); P["GB-SCT"].push(p); P["GB-ENG"].push(p); P["GB-NIR"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "wpb"); P["GB-SCT"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "tusc"); P["GB-SCT"].push(p); P["GB-WLS"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "advuk"); P["GB-SCT"].push(p); }

// ---- 28 Oct: Portugal, Ireland, UK, San Marino, Switzerland, Austria, Germany, Netherlands, Nordics, Baltics, Belarus, Ukraine, Moldova, Poland, Czechia, Slovakia, Hungary ----
add("PT", [
  ["pls", "Social Liberal Party", "PLS", "Partido Liberal Social (Portugal)", null, "#FCCA47"],
  ["ppm", "People's Monarchist Party", "PPM", "People's Monarchist Party (Portugal)", "ECR", "#2A5392"],
  ["nc", "We, the Citizens!", "NC", "We, the Citizens!", null, "#E6AD3F"],
  ["mpt", "Earth Party", "MPT", "Earth Party", null, "#19452A"],
  ["ptp", "Portuguese Labour Party", "PTP", "Portuguese Labour Party", null, "#CC0001"]
]);
add("IE", [
  ["il", "Independent Left", "IL", "Independent Left (Ireland)", null, "#FA3332"],
  ["rsf", "Republican Sinn Féin", "RSF", "Republican Sinn Féin", null, "#008800"],
  ["hda", "Human Dignity Alliance", "HDA", "Human Dignity Alliance", null, "#3333CC"],
  ["r2c", "Right to Change", "R2C", "Right to Change", null, "#EE4036"],
  ["wua", "Workers and Unemployed Action", "WUA", "Workers and Unemployed Action", null, "#FA8072"],
  ["lr", "Liberty Republic", "LR", "Liberty Republic", null, "#20254F"],
  ["wp", "Workers' Party", "WP", "Workers' Party (Ireland)", null, "#D4232B"]
]);
add("GB-NIR", [
  ["lpni", "Labour Party in Northern Ireland", "LPNI", "Labour Party in Northern Ireland", "S&D", "#E6324B"],
  ["nild", "Northern Ireland Liberal Democrats", "NI Lib Dems", "Northern Ireland Liberal Democrats", "Renew", "#FB8909"]
]);
add("GB-SCT", [
  ["adf", "Alliance for Democracy and Freedom", "ADF", "Alliance for Democracy and Freedom", null, "#01237C"],
  ["slp", "Socialist Labour Party", "SLP", "Socialist Labour Party (UK)", null, "#CE0000"],
  ["awp", "Animal Welfare Party", "AWP", "Animal Welfare Party", "Left", "#EE3263"],
  ["aspp", "Abolish the Scottish Parliament Party", "Abolish", "Abolish the Scottish Parliament Party", null, "#F8F9FA"]
]);
add("GB-ENG", [
  ["pow", "Party of Women", "PoW", "Party of Women", null, "#FF0F7B"],
  ["bdp", "British Democratic Party", "BDP", "British Democratic Party (2013)", null, "#354672"]
]);
add("SM", [
  ["ad", "Democratic Area", "AD", null, null, "#A81A18"]
]);
add("CH", [
  ["cspow", "Christian Social Party of Obwalden", "CSP OW", "Christian Social Party of Obwalden", null, "#D92D09"],
  ["sol", "Solidarity", "solidaritéS", "Solidarity (Switzerland)", null, "#FF0000"],
  ["csp", "Christian Social Party", "CSP", "Christian Social Party (Switzerland)", null, "#009BA8"],
  ["al", "Alternative List", "AL", "Alternative List", null, "#EC018C"],
  ["alinke", "Alternative Left", "AL", "Alternative Left", null, "#EE1D23"],
  ["sd", "Swiss Democrats", "SD", "Swiss Democrats", null, "#CD5B45"]
]);
add("AT", [
  ["wandel", "Der Wandel", "Wandel", "Der Wandel", null, "#E1271D"]
]);
add("DE", [
  ["mera", "MERA25", "MERA25", "MERA25", null, "#E81916"],
  ["lg", "Voice of the Last Generation", "LG", "Shaking up Parliament – Voice of the Last Generation", null, "#F04D22"],
  ["pdh", "Party of Humanists", "PdH", "Party of Humanists", null, "#6D6AB1"],
  ["bc", "Alliance C – Christians for Germany", "Bündnis C", "Alliance C – Christians for Germany", "ECR", "#1171B9"],
  ["v3", "V-Partei3", "V3", "V-Partei3", null, "#A3C02A"],
  ["mw", "Human World", "MW", "de:Menschliche Welt", null, "#EE6600"],
  ["heimat", "Die Heimat", "Heimat", "Die Heimat", null, "#8B4726"],
  ["pdv", "Party of Reason", "PdV", "Party of Reason", null, "#FFED00"],
  ["abg", "Action Citizens for Justice", "ABG", "de:Aktion Bürger für Gerechtigkeit", null, "#772982"]
]);
add("NL", [
  ["co", "Code Orange", "CO", "Code Orange (political party)", null, "#EE7500"],
  ["splinter", "Splinter", "Splinter", "Splinter (political party)", null, "#4500AB"],
  ["lp", "Libertarian Party", "LP", "Libertarian Party (Netherlands)", null, "#0071CE"]
]);
add("IS", [
  ["grn", "The Greens", "Greens", "The Greens (Iceland)", null, "#467C58"],
  ["vin", "Left Party", "Left", null, null, "#014038"],
  ["ab", "Responsible Future", "RF", "Responsible Future (Iceland)", null, "#332757"]
]);
add("DK", [
  ["nb", "New Right", "D", "New Right (Denmark)", null, "#00434F"],
  ["kd", "Christian Democrats", "KD", "Christian Democrats (Denmark)", "EPP", "#53619B"],
  ["q", "Independent Greens", "Q", "Independent Greens (Denmark)", null, "#66BA92"],
  ["n", "People's Movement against the EU", "N", "People's Movement against the EU", "Left", "#EF3F56"],
  ["sp", "Schleswig Party", "SP", "Schleswig Party", "Greens/EFA", "#F4D031"]
]);
add("NO", [
  ["ps", "Party of the Centre", "PS", "Partiet Sentrum", null, "#C93960"],
  ["kyst", "Coastal Party", "KYST", "Coastal Party", null, "#00AD8E"],
  ["kap", "Capitalist Party", "KAP", "Liberalistene", null, "#49154A"]
]);
add("SE", [
  ["k", "Communist Party", "K", "Communist Party (Sweden)", null, "#ED4C24"],
  ["li", "Liberal Initiative", "LI", "Liberal Initiative (Sweden)", null, "#704886"],
  ["fi", "Feminist Initiative", "F!", "Feminist Initiative (Sweden)", "S&D", "#CD1B68"]
]);
add("AX", [
  ["ad", "Ålandic Democracy", "ÅD", "Ålandic Democracy", null, "#46005C"]
]);
add("FI", [
  ["kp", "Crystal Party", "KP", "Crystal Party", null, "#6A217C"],
  ["eop", "Animal Justice Party of Finland", "EOP", "Animal Justice Party of Finland", "Left", "#FBBA00"],
  ["pp", "Pirate Party", "PP", "Pirate Party (Finland)", "Greens/EFA", "#660099"],
  ["skp", "Communist Party of Finland", "SKP", "Communist Party of Finland (1994)", "Left", "#BC3234"],
  ["sml", "Blue-and-Black Movement", "SML", "Blue-and-Black Movement", null, "#001EB9"],
  ["sul", "Finnish Reform Movement", "Reform", "Blue Reform", null, "#FF5500"],
  ["ske", "Finnish People First", "SKE", "Finnish People First", null, "#133381"]
]);
add("EE", [
  ["enl", "Estonian National Liberals – Free Party", "ENL", "Estonian National Liberals - Free Party", null, "#0083E2"]
]);
add("LV", [
  ["tzv", "People. Land. Statehood.", "TZV", "lv:Tauta. Zeme. Valstiskums.", null, "#00ACB4"],
  ["lsp", "Socialist Party of Latvia", "LSP", "Socialist Party of Latvia", null, "#9E0000"]
]);
add("BY", [
  ["razam", "Razam", "Razam", "Razam (Belarusian political party)", null, "#EB1B2A"],
  ["bcd", "Belarusian Christian Democracy", "BCD", "Belarusian Christian Democracy", "EPP", "#2877A3"]
]);
add("UA", [
  ["justice", "Justice", "Justice", "Justice (parliamentary group)", null, "#243571"],
  ["kernes", "Kernes Bloc — Successful Kharkiv", "Kernes Bloc", "Kernes Bloc — Successful Kharkiv", null, "#009640"],
  ["apu", "Agrarian Party of Ukraine", "APU", "Agrarian Party of Ukraine", null, "#80AC4E"],
  ["rukh", "People's Movement of Ukraine", "Rukh", "People's Movement of Ukraine", null, "#0382BE"]
]);
add("MD", [
  ["pmm", "Greater Moldova Party", "PMM", "Greater Moldova Party", null, "#E64028"],
  ["prim", "Heart of Moldova Republican Party", "PRIM", "Heart of Moldova Party", null, "#F06825"],
  ["renastere", "Revival Party", "Revival", "Revival Party (Moldova)", "ESN", "#DA0712"],
  ["pldm", "Liberal Democratic Party of Moldova", "PLDM", "Liberal Democratic Party of Moldova", "EPP", "#0E8A4A"],
  ["pl", "Liberal Party", "PL", "Liberal Party (Moldova)", "Renew", "#76C5F0"],
  ["alde", "Alliance of Liberals and Democrats for Europe", "ALDE", "Alliance of Liberals and Democrats for Europe (Moldova)", null, "#EC008D"]
]);
add("PL", [
  ["tak", "Yes! For Poland", "TAK!", "Yes! For Poland", null, "#A42B3A"],
  ["agro", "AGROunia", "AGROunia", "AGROunia", null, "#AECD3D"],
  ["pps", "Polish Socialist Party", "PPS", "Polish Socialist Party", null, "#CA1717"],
  ["up", "Labour Union", "UP", "Labour Union (Poland)", "S&D", "#DD0203"],
  ["ued", "Union of European Democrats", "UED", "Union of European Democrats", "EPP", "#164193"],
  ["np", "New Poland", "NP", "New Poland", null, "#003494"],
  ["mjn", "The City Is Ours", "MJN", "The City Is Ours", null, "#FFE603"],
  ["ndt", "New Democracy – Yes", "ND-T", "New Democracy – Yes", null, "#376FB6"],
  ["mn", "German Minority Electoral Committee", "MN", "German Minority Electoral Committee", "EPP", "#355CB3"],
  ["por", "Agreement", "Porozumienie", "Agreement (political party)", null, "#230971"],
  ["lepsza", "Better Poland", "LP", "Better Poland", null, "#7BB661"],
  ["knp", "Congress of the New Right", "KNP", "Congress of the New Right", null, "#263238"],
  ["sld", "Democratic Left Alliance", "SLD", "Democratic Left Alliance (Poland)", null, "#E20A15"],
  ["zmiana", "Change", "Zmiana", "Change (party)", null, "#ED1B24"],
  ["korwin", "Confederation for the Renewal of the Republic – Liberty and Independence", "KORWiN", "KORWiN (2024)", null, "#322B6A"],
  ["wir", "Freedom and Equality", "WiR", "Freedom and Equality", null, "#FECC2F"],
  ["front", "Front", "Front", "Front (Polish party)", null, "#000000"],
  ["lpsp", "Liberal Poland – Entrepreneurs' Strike", "LPSP", "Liberal Poland – Entrepreneurs' Strike", null, "#FFD900"],
  ["nf", "New Wave", "NF", "New Wave (Polish political party)", null, "#FF036B"],
  ["rdip", "Prosperity and Peace Movement", "RDiP", "Prosperity and Peace Movement", null, "#C32328"]
]);
add("CZ", [
  ["trikolora", "Tricolour", "Trikolora", "Tricolour (political party)", null, "#212D99"],
  ["tabor", "Tábor 2020", "Tábor", "Tábor 2020", null, "#FFBF00"],
  ["promost", "ProMOST", "ProMOST", "cs:ProMost", null, "#0077C3"],
  ["nez", "The Independents", "NEZ", "Independents (political party)", null, "#3073A6"],
  ["sdsn", "United Democrats – Association of Independents", "SD-SN", "United Democrats – Association of Independents", "ECR", "#033A7C"],
  ["hg", "Generation Movement", "HG", "Generation Movement", null, "#10B1C2"],
  ["cnpm", "Czech Republic in First Place!", "ČR na 1. místě", "Czech Republic in First Place!", null, "#E23841"],
  ["sd", "Swiss Democracy", "SD", "Swiss Democracy (Czech Republic)", null, "#D8232A"],
  ["csns", "Czech Sovereignty of Social Democracy", "ČSSD", "Czech Sovereignty of Social Democracy", null, "#F58B21"],
  ["nsd", "New Social Democracy", "NSD", "New Social Democracy (Czech Republic)", null, "#E3000F"],
  ["voluntia", "Voluntia", "Voluntia", "cs:Libertariánská strana Voluntia", null, "#FED801"],
  ["kc", "Czech Crown", "KČ", "Koruna Česká (party)", null, "#382C6D"],
  ["volt", "Volt Czechia", "Volt", "Volt Czechia", "Greens/EFA", "#502379"]
]);
add("SK", [
  ["zzd", "Change from Below", "ZZD", "Change from Below", null, "#024D9E"],
  ["mf", "Hungarian Forum", "MF", "Hungarian Forum", null, "#2E7D32"]
]);
add("HU", [
  ["memo", "Solution Movement", "MEMO", "Solution Movement", null, "#AA0A0D"]
]);
{ const p = P["IE"].find(x => x.id === "wp"); p._folder = "ie"; P["GB-NIR"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "pow"); p._folder = "gb"; P["GB-SCT"].push(p); P["GB-WLS"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "bdp"); p._folder = "gb"; P["GB-WLS"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "reclaim"); p._folder = "gb"; P["GB-SCT"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "ukip"); p._folder = "gb"; P["GB-SCT"].push(p); P["GB-WLS"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "sdp"); p._folder = "gb"; P["GB-WLS"].push(p); P["GB-SCT"].push(p); }
{ const p = P["GB-ENG"].find(x => x.id === "wpb"); p._folder = "gb"; P["GB-WLS"].push(p); }
{ const p = P["RO"].find(x => x.id === "aur"); p._folder = "ro"; P["MD"].push(p); }
P["GB-NIR"].find(x => x.id === "nicon").ep = "ECR";

// ---- 29 Oct: Progressive Bulgaria first in Bulgaria ----
{ const b = P["BG"], i = b.findIndex(x => x.id === "pb"); b.unshift(b.splice(i, 1)[0]); }

// ---- 29 Oct: Slovenia and Croatia ----
add("SI", [
  ["zzd", "For a Healthy Society", "ZZD", "For a Healthy Society", null, "#F27207"],
  ["not", "None of This", "Nič od tega", "None of This", null, "#902B8E"],
  ["zaupanje", "Trust", "Zaupanje", "Karl Erjavec - Trust Party", "Renew", "#862493"],
  ["sg", "Party of Generations", "SG", "Party of Generations", null, "#7ED956"],
  ["resitev", "Solution – Party of Pensioners Velenje", "Rešitev", null, null, "#0095D9"]
]);
add("HR", [
  ["hds", "Croatian Demochristian Party", "HDS", "Croatian Demochristian Party", "EPP", "#0F75BC"],
  ["blok", "Bloc for Croatia", "Blok", "Bloc for Croatia", null, "#141433"],
  ["demokrati", "Democrats", "Demokrati", "Democrats (Croatia)", null, "#B00F1F"],
  ["hl", "Croatian Labourists – Labour Party", "HL–SR", "Croatian Labourists – Labour Party", null, "#F39404"],
  ["orah", "Green Alternative – Sustainable Development of Croatia", "ZA–ORaH", "Green Alternative – Sustainable Development of Croatia", "Greens/EFA", "#95C11E"],
  ["nl", "New Left", "NL", "New Left (Croatia)", null, "#DF2027"],
  ["nsr", "People's Party – Reformists", "NS–R", "People's Party – Reformists", "Renew", "#692B82"],
  ["sd", "Social Democrats", "SD", "Social Democrats (Croatia)", null, "#E31A22"]
]);
P["SI"].find(x => x.id === "pirati").wiki = "Pirate Party (Slovenia)";

// ---- 29 Oct: Romania, Ukraine, Hungary, Lithuania, Czechia, Bosnia, Serbia, Malta, Montenegro, Kosovo, Bulgaria ----
add("RO", [
  ["unit", "National Union for Innovation and Tradition", "UNIT", null, null, "#49CEB4"],
  ["gpmn", "Parliamentary Group of National Minorities", "GPMN", "Romanian ethnic minority parties", null, "#0D06B6"],
  ["pntcd", "Christian Democratic National Peasants' Party", "PNȚCD", "Christian Democratic National Peasants' Party", "ECR", "#00853F"],
  ["demos", "Democracy and Solidarity Party", "Demos", "Democracy and Solidarity Party", null, "#8F0046"],
  ["ad", "The Right Alternative", "AD", "The Right Alternative", "ECR", "#100450"],
  ["pnrr", "Romania's Reformation Nationalist Party", "PNRR", "Romania's Reformation Nationalist Party", "S&D", "#575757"]
]);
add("UA", [
  ["sr", "Social Movement", "SR", "Social Movement (Ukraine)", null, "#E3302A"]
]);
add("HU", [
  ["szikra", "Spark Movement", "Szikra", "Spark Movement", null, "#FF313E"]
]);
add("LT", [
  ["kartu", "KArtu. Left Alliance", "KArtu", "KArtu", null, "#EF9004"]
]);
add("CZ", [
  ["budoucnost", "Budoucnost", "Budoucnost", "Budoucnost", null, "#6E1645"]
]);
add("BA", [
  ["pokretda", "Movement of Democratic Action", "PDA", "Movement of Democratic Action", null, "#00B191"],
  ["hrs", "Croatian Republican Party", "HRS", "Croatian Republican Party", null, "#0471BB"],
  ["pomak", "Movement for a Modern and Active Krajina", "POMAK", "Movement for a Modern and Active Krajina", null, "#09B0B0"],
  ["sn", "People's Power", "SN", "People's Power (Bosnia and Herzegovina)", null, "#0D5B8C"],
  ["hss", "Croatian Peasant Party", "HSS", "Croatian Peasant Party of Bosnia and Herzegovina", null, "#028559"],
  ["pzp", "Platform for Progress", "PzP", "Platform for Progress", null, "#FDC716"],
  ["sbb", "Union for a Better Future of Bosnia and Herzegovina", "SBB", "Union for a Better Future of Bosnia and Herzegovina", null, "#223281"]
]);
add("RS", [
  ["snp", "Serbian People's Party", "SNP", "Serbian People's Party (2014)", null, "#104C76"],
  ["spo", "Serbian Renewal Movement", "SPO", "Serbian Renewal Movement", null, "#4B9CD3"],
  ["nova", "New Party – Experts Should Have a Say", "Nova", "New Party (Serbia)", null, "#FFDF00"],
  ["nss", "People's Peasant Party", "NSS", "People's Peasant Party", null, "#2E3192"],
  ["sloga", "United Trade Unions of Serbia", "Sloga", "United Trade Unions of Serbia \"Sloga\"", null, "#ED1B24"],
  ["narodna", "People's Party", "Narodna", "People's Party (Serbia, 2017)", null, "#008DCF"],
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (Serbia)", null, "#6B16A0"],
  ["djb", "Enough is Enough", "DJB", "Enough is Enough (party)", null, "#F4811E"],
  ["ssz", "Serbian Party Oathkeepers", "SSZ", "Serbian Party Oathkeepers", null, "#144982"],
  ["dveri", "Serbian Movement Dveri", "Dveri", "Dveri", null, "#EB1F24"],
  ["sds", "Social Democratic Party", "SDS", "Social Democratic Party (Serbia)", "S&D", "#D61920"],
  ["pss", "Strength of Serbia Movement", "PSS", "Strength of Serbia Movement", null, "#004593"],
  ["srs", "Serbian Radical Party", "SRS", "Serbian Radical Party", null, "#08457B"]
]);
add("MT", [
  ["gharb", "Għarb First", "Għarb First", "Għarb First", null, "#000000"],
  ["floriana", "Floriana First", "Floriana First", "Floriana l-Ewwel", null, "#3F8000"],
  ["volt", "Volt Malta", "Volt", "Volt Malta", null, "#502379"]
]);
add("ME", [
  ["pd", "Democratic Party", "PD", "Democratic Party (Montenegro)", null, "#0AA9EA"],
  ["dp", "Christian Democratic Movement", "DP", "Christian Democratic Movement (Montenegro)", null, "#0172BB"],
  ["pcg", "True Montenegro", "PCG", "True Montenegro", null, "#BE141B"],
  ["dss", "Democratic Serb Party", "DSS", "Democratic Serb Party (Montenegro)", null, "#2D3394"],
  ["demos", "DEMOS", "DEMOS", "DEMOS (Montenegro)", null, "#EBBE31"],
  ["lp", "Liberal Party of Montenegro", "LP", "Liberal Party of Montenegro", "Renew", "#0089E1"],
  ["cpj", "Center Party of Unity", "CPJ", null, null, "#475DA8"],
  ["nl", "New Left", "NL", "New Left (Montenegro)", null, "#CB1619"],
  ["sep", "Party of European Progress", "SEP", "Party of European Progress", null, "#0982CC"],
  ["preokret", "Turnaround", "Preokret", null, null, "#1CAF77"]
]);
add("XK", [
  ["guxo", "Guxo", "Guxo", "Guxo", null, "#16B1A9"],
  ["kdtp", "Turkish Democratic Party of Kosovo", "KDTP", "Turkish Democratic Party of Kosovo", null, "#EB2C3B"],
  ["alternativa", "Alternativa", "Alternativa", "Alternativa (Kosovo)", null, "#203056"],
  ["zspo", "For Freedom, Justice and Survival", "ZSPO", "For Freedom, Justice and Survival", null, "#185064"]
]);
add("AL", [
  ["d1912", "Right 1912", "1912", null, null, "#1B345D"],
  ["pks", "Conservative Party of Albania", "PK", "sq:Partia Konservatore e Shqipërisë", null, "#000000"]
]);
add("BG", [
  ["da", "Yes, Bulgaria!", "DaB", "Yes, Bulgaria!", "EPP", "#A0C518"],
  ["dsb", "Democrats for a Strong Bulgaria", "DSB", "Democrats for a Strong Bulgaria", "EPP", "#245094"],
  ["ataka", "Attack", "Ataka", "Attack (political party)", null, "#015F3D"]
]);
{ const r = P["RO"], g = r.splice(r.findIndex(x => x.id === "gpmn"), 1)[0]; r.splice(r.findIndex(x => x.id === "pace") + 1, 0, g); }
P["BA"].push(P["BA-SRP"].find(x => x.id === "bhz"));

// ---- 30 Oct: Bulgaria, North Macedonia, Greece, Cyprus, Turkey, Caucasus, Russia, Kazakhstan ----
add("BG", [
  ["rusofili", "Russophiles for the Revival of the Fatherland", "Rusofili", "Russophiles for the Revival of the Fatherland", null, "#3EB149"],
  ["bv", "Bulgarian Rise", "BV", "Bulgarian Rise", null, "#197032"],
  ["zd", "Green Movement", "ZD", "Green Movement (Bulgaria)", "Greens/EFA", "#62A83D"],
  ["vmro", "IMRO – Bulgarian National Movement", "VMRO", "IMRO – Bulgarian National Movement", null, "#350505"],
  ["ndsv", "Movement for National Stability and Progress", "NDSV", "National Movement for Stability and Progress", "Renew", "#F4CD42"],
  ["volt", "Volt Bulgaria", "Volt", "Volt Bulgaria", "Greens/EFA", "#582C83"]
]);
add("MK", [
  ["dpsm", "Democratic Party of Serbs in Macedonia", "DPSM", "Democratic Party of Serbs in Macedonia", null, "#1101E0"],
  ["vmronp", "VMRO – People's Party", "VMRO-NP", "VMRO – People's Party", null, "#E63B30"],
  ["dom", "Democratic Renewal of Macedonia", "DOM", "Democratic Renewal of Macedonia", "Greens/EFA", "#8CC73F"],
  ["om", "United for Macedonia", "OM", "United for Macedonia", "ECR", "#FFCC00"],
  ["grom", "Citizen Option for Macedonia", "GROM", "Citizen Option for Macedonia", null, "#21B7CE"],
  ["zhg", "Green Humane City", "ZHG", "Green Humane City", null, "#3BB54B"]
]);
add("GR", [
  ["palmos", "Greek Pulse", "Palmos", "el:Ελληνικός Παλμός", null, "#022147"],
  ["alpg", "Agricultural Livestock Party of Greece", "ALPG", "Agricultural Livestock Party of Greece", "ESN", "#4441DA"],
  ["antarsya", "Antarsya", "ANTARSYA", "Antarsya", null, "#DD242A"],
  ["esy", "Assembly of Greeks", "ESY", "Assembly of Greeks", null, "#5091AF"],
  ["kkeml", "Communist Party of Greece (Marxist–Leninist)", "KKE (m-l)", "Communist Party of Greece (Marxist–Leninist)", null, "#DD242A"],
  ["dimiourgia", "Creation", "Dimiourgia", "Creation (political party)", null, "#EE8B28"],
  ["dnra", "Democratic National Reform Association", "DNRA", null, null, "#F37832"],
  ["mlkke", "Marxist–Leninist Communist Party of Greece", "M-L KKE", "Marxist–Leninist Communist Party of Greece", null, "#D71920"],
  ["em", "National Front", "EM", "National Front (Greece)", null, "#0060A6"],
  ["laos", "Popular Orthodox Rally", "LAOS", "Popular Orthodox Rally", null, "#283A91"],
  ["ek", "Union of Centrists", "EK", "Union of Centrists", null, "#EF711E"]
]);
add("CY", [
  ["dnm", "Democratic National Movement", "DNM", "Democratic National Movement", null, "#0B3E91"],
  ["animal", "Animal Party Cyprus", "Animal Party", "Animal Party Cyprus", "Left", "#EB7203"]
]);
add("TR", [
  ["abp", "Justice Unity Party", "ABP", "tr:Adalet Birlik Partisi", null, "#F6E30B"],
  ["adalet", "Justice Party", "AP", "Justice Party (Turkey, 2015)", null, "#D360BC"],
  ["btp", "Independent Turkey Party", "BTP", "Independent Turkey Party", null, "#C80008"],
  ["hakpar", "Rights and Freedoms Party", "HAK-PAR", "Rights and Freedoms Party", null, "#FFF001"],
  ["hkp", "People's Liberation Party", "HKP", "People's Liberation Party (Turkey)", null, "#ED1C24"],
  ["anahtar", "Key Party", "Anahtar", "Key Party (Turkey)", null, "#192B4F"],
  ["ysp", "Green Left Party", "YSP", "Green Left Party", "Greens/EFA", "#2A7A3D"]
]);
add("AM", [
  ["heritage", "Heritage", "Zharangutyun", "Heritage (Armenia)", "EPP", "#0A628C"],
  ["oek", "Orinats Yerkir", "OEK", "Orinats Yerkir", null, "#1E3970"],
  ["apricot", "Apricot Country Party", "Tsirani Yerkir", "Apricot Country Party", null, "#F8940A"],
  ["ramgavar", "Ramgavar", "ADLP", "Ramgavar", null, "#2554C7"],
  ["sdhp", "Social Democrat Hunchakian Party", "SDHP", "Social Democrat Hunchakian Party", null, "#CC0000"]
]);
add("AZ-NK", [
  ["gip", "Generation of Independence Party", "GIP", "Generation of Independence Party", null, "#FFCB00"]
]);
add("AZ", [
  ["mmp", "Modern Musavat Party", "MMP", "Modern Musavat Party", null, "#26263E"]
]);
add("GE", [
  ["ftp", "For the People", "For the People", "For the People (Georgia)", null, "#F47214"],
  ["fsq", "Freedom Square", "Freedom Square", "Freedom Square (political party)", null, "#118DC0"],
  ["edg", "European Democrats", "EDG", "European Democrats (Georgia)", null, "#2B0F73"],
  ["chven", "Chven", "Chven", "Chven", null, "#3E5D31"]
]);
add("GE-AB", [
  ["ua", "United Abkhazia", "UA", "United Abkhazia", null, "#E32817"],
  ["peda", "Party for the Economic Development of Abkhazia", "PEDA", "Party for the Economic Development of Abkhazia", null, "#054101"],
  ["ainar", "Ainar", "Ainar", "Ainar", null, "#E90101"],
  ["ppa", "People's Party of Abkhazia", "PPA", "People's Party of Abkhazia", null, "#E61C1C"],
  ["sdpa", "Social-Democratic Party of Abkhazia", "SDPA", "Social-Democratic Party of Abkhazia", null, "#FFC0CB"],
  ["armcom", "The Armenian community of Abkhazia", "Armenian Community", "The Armenian community of Abkhazia", null, "#F68E4B"]
]);
add("GE-SO", [
  ["irafarn", "Ira Farn", "Ira Farn", "Ira Farn", null, "#FFCC00"],
  ["unityp", "Unity", "Unity", "Unity Party (South Ossetia)", null, "#1C408A"],
  ["fsp", "Fatherland Socialist Party", "FSP", "Fatherland Socialist Party", null, "#00FF00"]
]);
add("RU", [
  ["gp", "Civic Platform", "GP", "Civic Platform (Russia)", null, "#471678"]
]);
add("KZ", [
  ["baytaq", "Baytaq Green Party", "Baytaq", "Baytaq", null, "#446F3C"],
  ["dck", "Democratic Choice of Kazakhstan", "DCK", "Democratic Choice of Kazakhstan", null, "#101770"]
]);
P["MT"].find(x => x.id === "volt").ep = "Greens/EFA";

// ---- 30 Oct: Hungary ----
add("HU", [
  ["munkaspart", "Hungarian Workers' Party", "Munkáspárt", "Hungarian Workers' Party", null, "#CB0101"],
  ["szolidaritas", "Hungarian Solidarity Movement", "Szolidaritás", "Hungarian Solidarity Movement", null, "#ED2027"]
]);

// ---- 31 Oct: Italy, Wallonia, Galicia, Latvia, Georgia, Azerbaijan; Sen 21 and Junts to Renew ----
add("IT", [
  ["spazio", "Public Space", "SP", "Public Space (Italian political party)", "Renew", "#FC4700"],
  ["tempinuovi", "New Times – United Populars", "TN-PU", "New Times – United Populars", "Renew", "#1B5C8B"]
]);
add("BE-WAL", [
  ["mcc", "Citizens' Movement for Change", "MCC", "Mouvement des Citoyens pour le Changement", null, "#0491A5"]
]);
add("ES-GA", [
  ["verdesequo", "Greens Equo", "Verdes Equo", "Greens Equo", "Greens/EFA", "#409A3C"],
  ["cxg", "Commitment to Galicia", "CxG", "Commitment to Galicia", "Renew", "#4CAA46"]
]);
add("LV", [
  ["kpar", "Movement For!", "Par!", "Movement For!", "Renew", "#FFF200"]
]);
add("GE", [
  ["gpg", "Greens Party of Georgia", "Greens", "Greens Party of Georgia", "Greens/EFA", "#029834"]
]);
add("AZ", [
  ["ayp", "Azerbaijan Green Party", "AYP", null, "Greens/EFA", "#4E9024"]
]);
(Array.isArray(P["CZ"]) ? P["CZ"] : P["CZ"].parties).find(x => x.id === "sen21").ep = "Renew";
(Array.isArray(P["ES-CT"]) ? P["ES-CT"] : P["ES-CT"].parties).find(x => x.id === "junts").ep = "Renew";

// ---- 31 Oct: Bulgarian Left, Frisian National Party ----
add("BG", [ ["levica", "Bulgarian Left", "BL", "Bulgarian Left", "Left", "#ED1B24"] ]);
add("NL", [ ["fnp", "Frisian National Party", "FNP", "Frisian National Party", "Greens/EFA", "#21366B"] ]);

// ---- 1 Nov: Jamaica, Dominica ----
add("JM", [ ["jpp", "Jamaica Progressive Party", "JPP", null, null, "#822E8E"] ]);
add("JM", [ ["uic", "United Independents' Congress of Jamaica", "UIC", null, null, "#29166E"] ]);
add("DM", [ ["tud", "Team Unity Dominica", "TUD", null, null, "#F6D703"] ]);
add("DM", [ ["uwp", "United Workers' Party", "UWP", "United Workers' Party (Dominica)", null, "#0231FC"] ]);

// ---- 3 Nov: Green Movement colour; The Left (CZ), PNȚ-MM (RO) ----
add("CZ", [ ["levice", "The Left", "Levice", "The Left (Czech Republic)", "Left", "#D50D43"] ]);
add("RO", [ ["pntmm", "Maniu-Mihalache National Peasant Party", "PNȚ-MM", "ro:Partidul Național Țărănesc Maniu-Mihalache", null, "#D7AF45"] ]);

// ---- 3 Nov: UK, Flanders, Canada, US, Mexico, Belize, El Salvador ----
(() => {
  const coop = { id: "coop", name: "Co-operative Party", abbr: "Co-op", color: "#3F1D70", ep: null, wiki: "Co-operative Party" };
  for (const [k, after] of [["GB-ENG", "lab"], ["GB-SCT", "slab"], ["GB-WLS", "wlab"]]) P[k].splice(P[k].findIndex(x => x.id === after) + 1, 0, coop);
})();
add("GB-ENG", [
  ["liberal", "Liberal Party", "Lib", "Liberal Party (UK, 1989)", null, "#F2920A"]
]);
add("GB-SCT", [
  ["liberal", "Liberal Party", "Lib", "Liberal Party (UK, 1989)", null, "#F2920A"]
]);
add("BE-VLG", [
  ["volksliga", "VolksLiga Mechelen", "VLM", null, null, "#530053"]
]);
add("CA-AB", [
  ["abadv", "Advantage Party of Alberta", "APA", "Advantage Party of Alberta", null, "#058344"],
  ["abcomm", "Communist Party of Alberta", "CPC-A", "Communist Party – Alberta", null, "#C80301"],
  ["absolid", "Solidarity Movement of Alberta", "SMA", null, null, "#FD0000"]
]);
add("CA-BC", [
  ["bccomm", "Communist Party of British Columbia", "CPBC", "Communist Party of British Columbia", null, "#CB0000"],
  ["bcchp", "Christian Heritage Party of British Columbia", "CHP BC", "Christian Heritage Party of British Columbia", null, "#7F2348"],
  ["canwest", "CanWest", "CanWest", null, null, "#DC130C"]
]);
add("CA-ON", [
  ["onpop", "Populist Party of Ontario", "PPO", "Populist Party Ontario", null, "#582C89"],
  ["oncomm", "Communist Party of Canada (Ontario)", "CPC-O", "Communist Party of Canada (Ontario)", null, "#EC1C24"],
  ["onmod", "Ontario Moderate Party", "OMP", "Ontario Moderate Party", null, "#00AEEF"],
  ["oncent", "Ontario Centrist Party", "OCP", null, null, "#0586FD"],
  ["onfp", "Freedom Party of Ontario", "FP", "Freedom Party of Ontario", null, "#3333CC"],
  ["snsea", "Stop the New Sex-Ed Agenda", "SNSEA", "Stop the New Sex-Ed Agenda", null, "#D0453E"],
  ["nop", "Northern Ontario Party", "NOP", "Northern Ontario Party", null, "#A10021"]
]);
add("CA-QC", [
  ["blocpot", "Bloc Pot", "BP", "Bloc pot", null, "#89B242"],
  ["equipe", "Équipe Autonomiste", "EA", "Équipe Autonomiste", null, "#00AE00"],
  ["pmlq", "Marxist-Leninist Party of Quebec", "PMLQ", "Marxist–Leninist Party of Quebec", null, "#EB1A23"],
  ["culinaire", "Parti culinaire du Québec", "Culinaire", "Parti culinaire du Québec", null, "#FFE030"],
  ["qccomm", "Communist Party of Quebec", "PCQ", "Communist Party of Quebec", null, "#CD0000"],
  ["ppq", "Parti populaire du Québec", "PPQ", null, null, "#6F5D9A"]
]);
add("CA", [
  ["cfp", "Canadian Future Party", "CFP", "Canadian Future Party", null, "#DFB03C"],
  ["appc", "Animal Protection Party of Canada", "APPC", "Animal Protection Party of Canada", null, "#336033"],
  ["marijuana", "Marijuana Party", "Marijuana", "Marijuana Party (Canada)", null, "#907430"],
  ["centrist", "Centrist Party of Canada", "Centrist", null, null, "#E1111E"]
]);
add("US", [
  ["plabor", "Progressive Labor Party", "PLP", "Progressive Labor Party (United States)", null, "#EA1B23"],
  ["salt", "Socialist Alternative", "SAlt", "Socialist Alternative (United States)", null, "#E40000"],
  ["wwp", "Workers World Party", "WWP", "Workers World Party", null, "#C01028"],
  ["fsp", "Freedom Socialist Party", "FSP", "Freedom Socialist Party", null, "#E21C39"],
  ["afp", "American Freedom Party", "AFP", "American Freedom Party", null, "#F33841"],
  ["sact", "Socialist Action", "SA", "Socialist Action (United States)", null, "#FF0000"],
  ["ustp", "Transhumanist Party", "USTP", "Transhumanist Party", null, "#F46322"]
]);
add("MX", [
  ["paz", "Building Societies of Peace", "PAZ", "Building Societies of Peace", null, "#682475"]
]);
add("BZ", [
  ["bpf", "Belize People's Front", "BPF", "Belize People's Front", null, "#D81768"],
  ["bpp", "Belize Progressive Party", "BPP", "Belize Progressive Party", null, "#047D04"]
]);
add("SV", [
  ["ds", "Salvadoran Democracy Party", "DS", "es:Democracia Salvadoreña (partido político)", null, "#4FBE37"],
  ["pais", "Salvadoran Independent Party", "PAIS", "Salvadoran Independent Party", null, "#01355D"],
  ["fps", "Salvadoran Patriotic Fraternity", "FPS", "Salvadoran Patriotic Fraternity", null, "#0083D0"],
  ["cd", "Democratic Change", "CD", "Democratic Change (El Salvador)", null, "#FFFF00"],
  ["ct", "Total Change", "CT", null, null, "#3D7E4E"]
]);

// ---- 30 Nov: the new map regions (South Tyrol, Trentino, Aosta Valley, Andalusia, Corsica) ----
// A party moved from a country to one of its regions is taken out of the country's list, so it
// shows only there (and, with Regions off, still in the whole country's list).
(() => {
  const list = k => (Array.isArray(P[k]) ? P[k] : P[k].parties);
  const take = (k, id) => { const l = list(k), i = l.findIndex(p => p.id === id); return l.splice(i, 1)[0]; };

  // South Tyrol: the SVP moves here from Italy; Lega runs as Lega Alto Adige Südtirol.
  const svp = take("IT", "svp");
  svp.ep = "EPP";
  P["IT-BZ"] = { inherit: true, exclude: ["lega"], parties: [svp] };
  add("IT-BZ", [
  ["teamk", "Team K", "Team K", "Team K", "Renew", "#FFED00"],
  ["stf", "South Tyrolean Freedom", "STF", "South Tyrolean Freedom", null, "#C00D1E"],
  ["greensst", "Greens", "Greens", "Greens (South Tyrol)", "Greens/EFA", "#7BC242"],
  ["freiheitl", "Die Freiheitlichen", "dF", "Die Freiheitlichen", null, "#1C5CA6"],
  ["civicast", "The Civic List", "Civica", "The Civic List (South Tyrol)", null, "#6295C8"],
  ["jwa", "JWA List", "JWA", "JWA List", null, "#E84617"],
  ["widmann", "For South Tyrol with Widmann", "Widmann", "For South Tyrol with Widmann", null, "#353840"],
  ["vita", "Life", "Vita", null, null, "#0058C8"],
  ["freefr", "Free Group", "FF", null, null, "#0B6E82"],
  ["wirbuerger", "Us Citizens", "WB-NC", null, null, "#B54229"],
  ["legaaa", "Lega Alto Adige Südtirol", "Lega", "Lega Alto Adige Südtirol", "PfE", "#008000"]
  ]);
  const st = id => P["IT-BZ"].parties.find(p => p.id === id);

  // Trentino: shares several parties with South Tyrol (the same entries); Green Europe comes from Italy.
  P["IT-TN"] = { inherit: true, parties: [svp] };
  add("IT-TN", [
  ["campobase", "Campobase", "Campobase", "Campobase", null, "#96BF0D"],
  ["patt", "Trentino Tyrolean Autonomist Party", "PATT", "Trentino Tyrolean Autonomist Party", "EPP", "#1A171E"],
  ["fassa", "Fassa Association", "Fassa", "Fassa Association", null, "#39B5BD"]
  ]);
  list("IT-TN").push(st("teamk"), st("stf"), st("greensst"));
  add("IT-TN", [ ["civicatn", "The Civic List", "La Civica", "The Civic List (Trentino)", null, "#A11542"] ]);
  list("IT-TN").push(st("vita"), st("wirbuerger"), st("civicast"));
  add("IT-TN", [
  ["ual", "Ladin Autonomist Union", "UAL", "Ladin Autonomist Union", null, "#2BA9DC"],
  ["casaaut", "Autonomy House", "CA.eu", "Autonomy House", null, "#FFFF01"]
  ]);

  add("IT", [
  ["dsp", "Sovereign Popular Democracy", "DSP", "Sovereign Popular Democracy", null, "#48061C"],
  ["alternativa", "Alternativa", "Alt", "Alternativa (Italian political party)", null, "#EE7622"],
  ["unpop", "People's Union", "UP", "People's Union (Italy)", null, "#71256A"]
  ]);

  P["IT-23"] = { inherit: true, parties: [] };
  add("IT-23", [
  ["uv", "Valdostan Union", "UV", "Valdostan Union", null, "#4A9FD5"],
  ["rv", "Valdostan Renaissance", "RV", "The Valdostan Renaissance", null, "#54A5D9"],
  ["adc", "Autonomists of the Centre", "AdC", "Autonomists of the Centre", null, "#113160"],
  ["plauto", "For Autonomy", "PlA", "For Autonomy", null, "#9DD4F3"],
  ["retecivica", "Civic Network", "RC", "Civic Network", null, "#F77321"],
  ["vdaaperta", "Open Aosta Valley", "VdAA", "Open Aosta Valley", null, "#4DA130"],
  ["vdafutura", "Future Aosta Valley", "VdAF", "Future Aosta Valley", null, "#5A99C1"]
  ]);

  // Greens Equo: all of Spain, not just Galicia.
  list("ES").push(take("ES-GA", "verdesequo"));
  P["ES-AN"] = { inherit: true, parties: [] };
  add("ES-AN", [
  ["adelante", "Forward Andalusia", "AA", "Adelante Andalucía (2021)", null, "#24C87F"],
  ["porand", "For Andalusia", "PorA", "Por Andalucía", null, "#009B7D"],
  ["cienxcien", "100x100 United", "100x100", null, null, "#E96211"],
  ["ipa", "Andalusian People's Initiative", "IPA", "Andalusian People's Initiative", null, "#004B22"],
  ["andporsi", "Andalusia by Itself", "AxSí", "Andalucía por Sí", null, "#73B000"],
  ["jaenmas", "Jaén Merece Más", "JM+", "Jaén Merece Más", null, "#6D6B3B"]
  ]);

  // Corsica: the Bonapartist Central Committee moves here from France, second on the list.
  P["FR-20R"] = { inherit: true, parties: [] };
  add("FR-20R", [ ["femu", "Femu a Corsica", "Femu", "Femu a Corsica", null, "#E7511E"] ]);
  list("FR-20R").push(take("FR", "ccb"));
  add("FR-20R", [
  ["pnc", "Party of the Corsican Nation", "PNC", "Party of the Corsican Nation", null, "#ED7403"],
  ["corslib", "Corsica Libera", "CL", "Corsica Libera", null, "#E50001"],
  ["rinnovu", "Rinnovu", "Rinnovu", "Rinnovu", null, "#500F0B"]
  ]);
})();

// ---- 30 Nov: People's National Movement (Trinidad) ----
add("TT", [ ["pnm", "People's National Movement", "PNM", "People's National Movement", null, "#EB1E26"] ]);

// ---- 2 Dec: first Asian party lists ----
P["UZ"] = P["UZ"] || [];
add("UZ", [
  ["ldp", "Uzbekistan Liberal Democratic Party", "UzLiDeP", "Uzbekistan Liberal Democratic Party", null, "#08678E"],
  ["milliy", "Milliy Tiklanish", "MT", "Milliy Tiklanish", null, "#3291CF"],
  ["adolat", "Justice Social Democratic Party", "Adolat", "Justice Social Democratic Party", null, "#E31E24"],
  ["xdp", "People's Democratic Party of Uzbekistan", "XDP", "People's Democratic Party of Uzbekistan", null, "#8D3589"],
  ["eco", "Ecological Party of Uzbekistan", "O'EP", "Ecological Party of Uzbekistan", null, "#318153"]
]);
P["KG"] = P["KG"] || [];
add("KG", [
  ["mekenchil", "Mekenchil", "Mekenchil", "Mekenchil", null, "#1F4B99"],
  ["atazhurt", "Ata-Zhurt", "Ata-Zhurt", "Ata-Zhurt", null, "#1F4B99"],
  ["eldik", "Eldik", "Eldik", "Eldik", null, "#0F1746"],
  ["alatoo", "Ala-Too", "Ala-Too", null, null, "#203B66"],
  ["adilet", "Adilet Kyrgyzstan", "Adilet", null, null, "#05908D"],
  ["yntymak", "Yntymak", "Yntymak", "Yntymak (political party)", null, "#0092AA"],
  ["veterans", "Party of Veterans of the Afghan War", "PVAW", "Party of Veterans of the Afghan War", null, "#644226"],
  ["alliance", "Alliance", "Alliance", "Alliance (Kyrgyz political party)", null, "#181E6C"],
  ["atajurt", "Ata-Jurt Kyrgyzstan", "Ata-Jurt", "Ata-Jurt Kyrgyzstan", null, "#09036B"],
  ["iyman", "Light of Faith", "Iyman Nuru", "Light of Faith (political party)", null, "#0A00BD"],
  ["sd", "Social Democrats", "SD", "Social Democrats (Kyrgyzstan)", null, "#01509F"]
]);
P["TM"] = P["TM"] || [];
add("TM", [
  ["tdp", "Democratic Party of Turkmenistan", "TDP", "Democratic Party of Turkmenistan", null, "#1CC858"],
  ["agrarian", "Agrarian Party of Turkmenistan", "APT", "Agrarian Party of Turkmenistan", null, "#FADE08"],
  ["tstp", "Party of Industrialists and Entrepreneurs of Turkmenistan", "TSTP", "Party of Industrialists and Entrepreneurs of Turkmenistan", null, "#006E61"],
  ["rpt", "Republican Party of Turkmenistan", "RPT", "Republican Party of Turkmenistan", null, "#DB2428"]
]);
P["TJ"] = P["TJ"] || [];
add("TJ", [
  ["pdpt", "People's Democratic Party of Tajikistan", "PDPT", "People's Democratic Party of Tajikistan", null, "#EE973E"],
  ["agrarian", "Agrarian Party of Tajikistan", "APT", "Agrarian Party of Tajikistan", null, "#FFEC16"],
  ["pert", "Party of Economic Reforms of Tajikistan", "PERT", "Party of Economic Reforms of Tajikistan", null, "#4BC0BA"],
  ["dpt", "Democratic Party of Tajikistan", "DPT", "Democratic Party of Tajikistan", null, "#1E7B08"],
  ["spt", "Socialist Party of Tajikistan", "SPT", "Socialist Party of Tajikistan", null, "#CC0000"],
  ["cpt", "Communist Party of Tajikistan", "CPT", "Communist Party of Tajikistan", null, "#DB2C2C"],
  ["sdpt", "Social Democratic Party", "SDPT", "Social Democratic Party (Tajikistan)", null, "#213481"]
]);
P["AF"] = P["AF"] || [];
add("AF", [
  ["taliban", "Taliban", "Taliban", "Taliban", null, "#FFFFFF"],
  ["watan", "Watan Party of Afghanistan", "Watan", "Watan Party of Afghanistan", null, "#03AEF5"],
  ["nupa", "National United Party of Afghanistan", "NUPA", "National United Party of Afghanistan", null, "#4B92DB"],
  ["spa", "Solidarity Party of Afghanistan", "SPA", "Solidarity Party of Afghanistan", null, "#74C5FA"],
  ["apm", "Afghan Peace Movement", "APM", null, null, "#B2FFFF"],
  ["hig", "Hezb-e Islami Gulbuddin", "HIG", "Hizb-i-Islami Afghanistan", null, "#017F3A"],
  ["hik", "Hezb-i Islami Khalis", "HIK", "Hezb-i Islami Khalis", null, "#12B447"],
  ["rpa", "Republican Party of Afghanistan", "RPA", "Republican Party of Afghanistan", null, "#1321FB"],
  ["jamiat", "Jamiat-i Islami Afghanistan", "JIA", "Jamiat-i Islami Afghanistan", null, "#02923E"],
  ["junbish", "National Islamic Movement of Afghanistan", "Junbish", "National Islamic Movement of Afghanistan", null, "#0886F4"],
  ["alo", "Afghanistan Liberation Organization", "ALO", "Afghanistan Liberation Organization", null, "#FF0707"],
  ["green", "Afghanistan Green Trend", "AGT", "Basej-e Milli", null, "#027F3D"],
  ["nspa", "National Solidarity Party of Afghanistan", "NSPA", "National Solidarity Party of Afghanistan", null, "#498BC9"],
  ["haqadalat", "Truth and Justice", "Haq wa Edalat", "Truth and Justice (Afghanistan)", null, "#8D0D6C"],
  ["hezbollah", "Hezbollah Afghanistan", "HA", "Hezbollah Afghanistan", null, "#FBFC01"]
]);
P["PK"] = P["PK"] || [];
add("PK", [
  ["pmln", "Pakistan Muslim League – Nawaz", "PML(N)", "Pakistan Muslim League – Nawaz", null, "#228B22"],
  ["pti", "Pakistan Tehreek-e-Insaf", "PTI", "Pakistan Tehreek-e-Insaf", null, "#E70A0A"],
  ["ppp", "Pakistan People's Party", "PPP", "Pakistan People's Party", null, "#000000"],
  ["juif", "Jamiat Ulema-e-Islam – F", "JUI(F)", "Jamiat Ulema-e-Islam – F", null, "#00562F"],
  ["pmlq", "Pakistan Muslim League – Quaid", "PML(Q)", "Pakistan Muslim League – Quaid", null, "#00FF00"],
  ["ipp", "Istehkam-e-Pakistan Party", "IPP", "Istehkam-e-Pakistan Party", null, "#0C6936"],
  ["pmlz", "Pakistan Muslim League – Zia", "PML(Z)", "Pakistan Muslim League – Zia", null, "#036637"],
  ["sic", "Sunni Ittihad Council", "SIC", "Sunni Ittihad Council", null, "#2F4F4F"],
  ["mwm", "Majlis Wahdat-e-Muslimeen", "MWM", "Majlis Wahdat-e-Muslimeen", null, "#0B9A51"],
  ["tlp", "Tehreek-e-Labbaik Pakistan", "TLP", "Tehreek-e-Labbaik Pakistan", null, "#118642"],
  ["ji", "Jamaat-e-Islami Pakistan", "JI", "Jamaat-e-Islami Pakistan", null, "#078EDF"],
  ["anp", "Awami National Party", "ANP", "Awami National Party", null, "#D92919"],
  ["pmml", "Pakistan Markazi Muslim League", "PMML", "Pakistan Markazi Muslim League", null, "#086642"],
  ["rahehaq", "Pakistan Rah-e-Haq Party", "PRHP", "Pakistan Rah-e-Haq Party", null, "#00913F"],
  ["ptip", "Pakistan Tehreek-e-Insaf – Parliamentarians", "PTI-P", "Pakistan Tehreek-e-Insaf – Parliamentarians", null, "#E57373"],
  ["awaam", "Awaam Pakistan", "AP", "Awaam Pakistan", null, "#0054A6"],
  ["aml", "Awami Muslim League Pakistan", "AML", "Awami Muslim League Pakistan", null, "#9ACD32"],
  ["awp", "Awami Workers' Party", "AWP", "Awami Workers Party", null, "#DA251C"],
  ["hkp", "Haqooq-e-Khalq Party", "HKP", "Haqooq-e-Khalq Party", null, "#D70F1C"],
  ["mjah", "Markazi Jamiat Ahle Hadith", "MJAH", "Markazi Jamiat Ahle Hadith", null, "#008000"]
]);
P["MN"] = P["MN"] || [];
add("MN", [
  ["mpp", "Mongolian People's Party", "MPP", "Mongolian People's Party", null, "#FF0000"],
  ["dp", "Democratic Party", "DP", "Democratic Party (Mongolia)", null, "#1053A1"],
  ["hun", "HUN Party", "HUN", "HUN Party", null, "#552971"],
  ["natco", "National Coalition", "NC", "National Coalition (Mongolia)", null, "#2E6956"],
  ["cwgp", "Civil Will–Green Party", "CWGP", "Civil Will–Green Party", null, "#008F4D"],
  ["cmp", "Civil Movement Party", "CMP", null, null, "#5C2D91"],
  ["cup", "Civic Unity Party", "CUP", null, null, "#0A63B5"],
  ["tr", "Truth and Right", "TR", null, null, "#001A52"],
  ["mtup", "Mongolian Traditional United Party", "MTUP", "Mongolian Traditional United Party", null, "#085CB6"],
  ["new", "NEW Party", "NEW", "NEW Party (Mongolia)", null, "#FF8C00"],
  ["rp", "Republican Party", "RP", "Republican Party (Mongolia)", null, "#31347B"]
]);
P["CN"] = P["CN"] || [];
add("CN", [
  ["ccp", "Chinese Communist Party", "CCP", "Chinese Communist Party", null, "#ED2C25"],
  ["rcck", "Revolutionary Committee of the Chinese Kuomintang", "RCCK", "Revolutionary Committee of the Chinese Kuomintang", null, "#1B65AF"],
  ["cdl", "China Democratic League", "CDL", "China Democratic League", null, "#CB7E1F"],
  ["cndca", "China National Democratic Construction Association", "CNDCA", "China National Democratic Construction Association", null, "#FF4500"],
  ["capd", "China Association for Promoting Democracy", "CAPD", "China Association for Promoting Democracy", null, "#FFF500"],
  ["cpwdp", "Chinese Peasants' and Workers' Democratic Party", "CPWDP", "Chinese Peasants' and Workers' Democratic Party", null, "#189DF0"],
  ["zhigong", "China Zhi Gong Party", "CZGP", "China Zhi Gong Party", null, "#DD0029"],
  ["jiusan", "Jiusan Society", "Jiusan", "Jiusan Society", null, "#E2261D"],
  ["tdsl", "Taiwan Democratic Self-Government League", "TDSL", "Taiwan Democratic Self-Government League", null, "#005995"],
  ["dpc", "Democracy Party of China", "DPC", "Democracy Party of China", null, "#000094"],
  ["mcpc", "Maoist Communist Party of China", "MCPC", "Maoist Communist Party of China", null, "#CD0001"],
  ["snp", "Shanghai National Party", "SNP", "Shanghai National Party", null, "#003298"]
]);
P["KP"] = P["KP"] || [];
add("KP", [
  ["wpk", "Workers' Party of Korea", "WPK", "Workers' Party of Korea", null, "#CE1126"],
  ["ksdp", "Korean Social Democratic Party", "KSDP", "Korean Social Democratic Party", null, "#EC759E"],
  ["chongu", "Chondoist Chongu Party", "CCP", "Chondoist Chongu Party", null, "#FF0000"],
  ["chongryon", "Chongryon", "Chongryon", "Chongryon", null, "#C0C0C0"],
  ["freejoseon", "Free Joseon", "FJ", "Free Joseon", null, "#223D7C"],
  ["nkfc", "North Korea Freedom Coalition", "NKFC", "North Korea Freedom Coalition", null, "#962F1C"],
  ["ffnk", "Fighters for a Free North Korea", "FFNK", "Fighters for a Free North Korea", null, "#F6F5F1"],
  ["nkplf", "North Korean People's Liberation Front", "NKPLF", "North Korean People's Liberation Front", null, "#46902F"]
]);
P["KR"] = P["KR"] || [];
add("KR", [
  ["dpk", "Democratic Party of Korea", "DPK", "Democratic Party of Korea", null, "#152484"],
  ["ppp", "People Power Party", "PPP", "People Power Party", null, "#E60024"],
  ["rkp", "Rebuilding Korea Party", "RKP", "Rebuilding Korea Party", null, "#2267A3"],
  ["progressive", "Progressive Party", "PP", "Progressive Party (South Korea, 2017)", null, "#D6001C"],
  ["reform", "Reform Party", "Reform", "Reform Party (South Korea)", null, "#ED6C00"],
  ["bip", "Basic Income Party", "BIP", "Basic Income Party", null, "#00D2C3"],
  ["sdp", "Social Democratic Party", "SDP", "Social Democratic Party (South Korea)", null, "#F58400"],
  ["justice", "Justice Party", "Justice", "Justice Party (South Korea)", null, "#FFCA05"],
  ["odp", "Open Democratic Party", "ODP", "Open Democratic Party (2020)", null, "#164194"],
  ["lup", "Liberal Unification Party", "LUP", "Liberal Unification Party", null, "#060A72"],
  ["green", "Green Party Korea", "GPK", "Green Party Korea", null, "#4EB233"]
]);

// ---- 3 Dec: East Asian party lists ----
P["KR"] = P["KR"] || [];
add("KR", [
  ["nfdp", "New Future Democratic Party", "NFDP", "New Future Democratic Party", null, "#3DBABD"],
  ["pinetree", "Pine Tree Party", "Pine Tree", "Pine Tree Party (South Korea)", null, "#1A246B"],
  ["nrp", "National Revolutionary Party", "NRP", "National Revolutionary Party (South Korea, 2020)", null, "#E7312E"],
  ["gnp", "Grand National Party", "GNP", "Liberty Korea Party", null, "#E32B34"],
  ["saenuri", "Saenuri Party", "Saenuri", "Saenuri Party (2017)", null, "#9E1737"],
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (South Korea)", null, "#054EA0"],
  ["christian", "Christian Party", "CPK", "ko:기독당 (대한민국)", null, "#0167B7"],
  ["gnup", "Grand National Unity Party", "GNUP", "ko:국민대통합당 (2017년)", null, "#002C5B"],
  ["orp", "Our Republican Party", "ORP", "Our Republican Party (2020)", null, "#009942"],
  ["gkp", "Great Korea Party", "GKP", "Great Korea Party", null, "#005FB1"],
  ["women", "Women's Party", "WP", "Women's Party (South Korea)", null, "#6400AA"],
  ["cip", "Centre Innovation Party", "CIP", "Centre Innovation Party", null, "#553F76"],
  ["labor", "Labor Party", "Labor", "Labor Party (South Korea)", null, "#FF0000"]
]);
P["JP"] = P["JP"] || [];
add("JP", [
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (Japan)", null, "#D7003A"],
  ["drp", "Democratic Reform Party", "DRP", "Democratic Reform Party (Japan, 2026)", null, "#1446B4"],
  ["cdp", "Constitutional Democratic Party", "CDP", "Constitutional Democratic Party of Japan", null, "#004098"],
  ["komeito", "Komeito", "Komeito", "Komeito", null, "#F55881"],
  ["dpfp", "Democratic Party For the People", "DPFP", "Democratic Party For the People", null, "#FFBA00"],
  ["ishin", "Japan Innovation Party", "Ishin", "Japan Innovation Party", null, "#B8CE43"],
  ["sanseito", "Sanseitō", "Sanseitō", "Sanseitō", null, "#EB6800"],
  ["mirai", "Team Mirai", "Mirai", "Team Mirai", null, "#88E0CB"],
  ["jcp", "Japanese Communist Party", "JCP", "Japanese Communist Party", null, "#CC0099"],
  ["life", "Party of Life", "PoL", "Party of Life (Japan)", null, "#E3007E"],
  ["cpj", "Conservative Party of Japan", "CPJ", "Conservative Party of Japan", null, "#0A82DC"],
  ["genzei", "Tax Cuts Japan and Yukoku Alliance", "Genzei", "Tax Cuts Japan and Yukoku Alliance", null, "#18378A"],
  ["sdp", "Social Democratic Party", "SDP", "Social Democratic Party (Japan)", null, "#01A8EC"],
  ["nsp", "New Socialist Party", "NSP", "New Socialist Party of Japan", null, "#6EB92B"],
  ["greens", "Greens Japan", "Greens", "Greens Japan", null, "#59C134"],
  ["hrp", "Happiness Realization Party", "HRP", "Happiness Realization Party", null, "#00ACDF"]
]);
P["JP-13"] = P["JP-13"] || { inherit: true, parties: [] };
add("JP-13", [
  ["tomin", "Tomin First no Kai", "Tomin First", "Tomin First no Kai", null, "#007647"],
  ["net", "Tokyo Seikatsusha Network", "NET", "Tokyo Seikatsusha Network", null, "#189C7D"]
]);
P["JP-27"] = P["JP-27"] || { inherit: true, parties: [] };
add("JP-27", [
  ["oishin", "Osaka Restoration Association", "Osaka Ishin", "Osaka Restoration Association", null, "#7AC743"]
]);
P["JP-47"] = P["JP-47"] || { inherit: true, parties: [] };
add("JP-47", [
  ["osmp", "Okinawa Social Mass Party", "OSMP", "Okinawa Social Mass Party", null, "#009140"]
]);
P["TW"] = P["TW"] || [];
add("TW", [
  ["dpp", "Democratic Progressive Party", "DPP", "Democratic Progressive Party", null, "#009A00"],
  ["kmt", "Kuomintang", "KMT", "Kuomintang", null, "#0000AA"],
  ["tpp", "Taiwan People's Party", "TPP", "Taiwan People's Party", null, "#28C8C8"],
  ["npp", "New Power Party", "NPP", "New Power Party", null, "#FFE221"],
  ["obasang", "Taiwan Obasang Political Equality Party", "TOPEP", "Taiwan Obasang Political Equality Party", null, "#F2E7D3"],
  ["green", "Green Party Taiwan", "GPT", "Green Party Taiwan", null, "#67B37E"],
  ["tsp", "Taiwan Statebuilding Party", "TSP", "Taiwan Statebuilding Party", null, "#A63F24"],
  ["sdp", "Social Democratic Party", "SDP", "Social Democratic Party (Taiwan)", null, "#FF3366"],
  ["pfp", "People First Party", "PFP", "People First Party (Taiwan)", null, "#FE6407"],
  ["sor", "FoRmosan SoR Party", "SoR", "FoRmosan SoR Party", null, "#CEBAC6"],
  ["tsu", "Taiwan Solidarity Party", "TSU", "Taiwan Solidarity Party", null, "#AB6300"],
  ["newparty", "New Party", "NP", "New Party (Taiwan)", null, "#FFDB00"],
  ["jrp", "Judicial Revolution Party", "JRP", "zh:司法改革黨", null, "#549DC0"],
  ["iisw", "Institutional Island of Saving the World", "IISW", "zh:永久和平自然法", null, "#5E843B"],
  ["cupp", "Chinese Unification Promotion Party", "CUPP", "Chinese Unification Promotion Party", null, "#313370"],
  ["formosa", "Formosa Alliance", "FA", "Formosa Alliance", null, "#009E96"],
  ["npsu", "Non-Partisan Solidarity Union", "NPSU", "Non-Partisan Solidarity Union", null, "#C20F51"],
  ["labor", "Labor Party", "Labor", "Labor Party (Taiwan)", null, "#FF0000"],
  ["zsm", "Zheng Shen Min Party", "ZSM", "Zheng Shen Min Party", null, "#2EA3DD"],
  ["pdp", "People's Democratic Party", "PDP", "People's Democratic Party (Taiwan)", null, "#FE0000"]
]);
P["CN-NM"] = P["CN-NM"] || { inherit: true, parties: [] };
add("CN-NM", [
  ["impp", "Inner Mongolian People's Party", "IMPP", "Inner Mongolian People's Party", null, "#1546C8"],
  ["smc", "South Mongolia Congress", "SMC", null, null, "#1B294F"]
]);
P["CN-XJ"] = P["CN-XJ"] || { inherit: true, parties: [] };
add("CN-XJ", [
  ["etge", "East Turkistan Government in Exile", "ETGE", "East Turkistan Government in Exile", null, "#2B99FC"],
  ["tip", "Turkistan Islamic Party", "TIP", "Turkistan Islamic Party", null, "#00AFDE"]
]);
P["CN-XZ"] = P["CN-XZ"] || { inherit: true, parties: [] };
add("CN-XZ", [
  ["ndpt", "National Democratic Party of Tibet", "NDPT", "National Democratic Party of Tibet", null, "#FF0000"],
  ["ppt", "People's Party of Tibet", "PPT", "People's Party of Tibet", null, "#3E4095"]
]);
P["HK"] = P["HK"] || [];
add("HK", [
  ["dab", "Democratic Alliance for the Betterment and Progress of Hong Kong", "DAB", "Democratic Alliance for the Betterment and Progress of Hong Kong", null, "#0068B7"],
  ["bpa", "Business and Professionals Alliance for Hong Kong", "BPA", "Business and Professionals Alliance for Hong Kong", null, "#27BBEB"],
  ["ftu", "Hong Kong Federation of Trade Unions", "FTU", "Hong Kong Federation of Trade Unions", null, "#EB222D"],
  ["liberal", "Liberal Party", "LP", "Liberal Party (Hong Kong)", null, "#008CD2"],
  ["hkfew", "Hong Kong Federation of Education Workers", "HKFEW", "Hong Kong Federation of Education Workers", null, "#296329"],
  ["npp", "New People's Party", "NPP", "New People's Party", null, "#208CCD"],
  ["kwnd", "Kowloon West New Dynamic", "KWND", "Kowloon West New Dynamic", null, "#8DC35A"],
  ["flu", "Federation of Hong Kong and Kowloon Labour Unions", "FLU", "Federation of Hong Kong and Kowloon Labour Unions", null, "#156836"],
  ["roundtable", "Roundtable", "RT", "Roundtable (Hong Kong)", null, "#03AEF9"],
  ["pp", "Professional Power", "PP", "Professional Power", null, "#1375BC"],
  ["ps", "Positive Synergy", "PS", "Positive Synergy", null, "#EB0081"],
  ["ntas", "New Territories Association of Societies", "NTAS", "New Territories Association of Societies", null, "#0095D8"],
  ["tuc", "Hong Kong and Kowloon Trades Union Council", "TUC", "Hong Kong and Kowloon Trades Union Council", null, "#0000AA"],
  ["adpl", "Hong Kong Association for Democracy and People's Livelihood", "ADPL", "Hong Kong Association for Democracy and People's Livelihood", null, "#FBF503"],
  ["cra", "Hong Kong Chinese Reform Association", "CRA", "Hong Kong Chinese Reform Association", null, "#EA0001"],
  ["civic", "Hong Kong Civic Association", "HKCA", "Hong Kong Civic Association", null, "#679866"],
  ["labour", "Labour Party", "Labour", "Labour Party (Hong Kong)", null, "#F7941E"],
  ["nwsc", "Neighbourhood and Worker's Service Centre", "NWSC", "Neighbourhood and Worker's Service Centre", null, "#FFC500"],
  ["ncf", "New Century Forum", "NCF", "New Century Forum", null, "#005F6B"],
  ["nphk", "New Prospect for Hong Kong", "NPHK", "New Prospect for Hong Kong", null, "#30D5C8"],
  ["pod", "PoD Research Institute", "PoD", "PoD Research Institute", null, "#BF3673"],
  ["pc", "Professional Commons", "PC", "Professional Commons", null, "#01458E"],
  ["third", "Third Side", "TS", "Third Side", null, "#076662"]
]);
P["MO"] = P["MO"] || [];
add("MO", [
  ["ucam", "Macau United Citizens Association", "UCAM", "Macau United Citizens Association", null, "#E50012"],
  ["newhope", "New Hope", "NH", "New Hope (Macau)", null, "#94BE3E"],
  ["ugamm", "General Union of Neighbourhood Associations of Macau", "UGAMM", "General Union of Neighbourhood Associations of Macau", null, "#183B7D"],
  ["faom", "Macau Federation of Trade Unions", "FAOM", "Macau Federation of Trade Unions", null, "#E42721"],
  ["umg", "Macau-Guangdong Union", "UMG", "Macau-Guangdong Union", null, "#CE5B3A"],
  ["women", "Women's General Association of Macau", "WGAM", "Women's General Association of Macau", null, "#FA5A78"]
]);

// A party with no Wikipedia article links to its country's list of political parties.
window.PARTY_LISTS = {
  "FR": "List of political parties in France",
  "ES": "List of political parties in Spain",
  "IM": "List of political parties in the Isle of Man",
  "BE": "List of political parties in Belgium",
  "MC": "List of political parties in Monaco",
  "SM": "List of political parties in San Marino",
  "IS": "List of political parties in Iceland",
  "SI": "List of political parties in Slovenia",
  "GR": "List of political parties in Greece",
  "RO": "List of political parties in Romania",
  "BA": "List of political parties in Bosnia and Herzegovina",
  "ME": "List of political parties in Montenegro",
  "AL": "List of political parties in Albania",
  "AZ": "List of political parties in Azerbaijan",
  "CA": "List of political parties in Canada",
  "US": "List of political parties in the United States",
  "JM": "List of political parties in Jamaica",
  "DM": "List of political parties in Dominica",
  "SV": "List of political parties in El Salvador",
  "IT": "List of political parties in Italy",
  "KG": "List of political parties in Kyrgyzstan",
  "AF": "List of political parties in Afghanistan",
  "MN": "List of political parties in Mongolia",
  "JP": "List of political parties in Japan",
  "TW": "List of political parties in Taiwan",
  "KR": "List of political parties in South Korea",
  "HK": "List of political parties in Hong Kong",
  "MO": "List of political parties in Macau",
  "CN": "List of political parties in China"
};

// ---- 3 Dec: Southeast Asian party lists ----
P["VN"] = P["VN"] || [];
add("VN", [
  ["cpv", "Communist Party of Vietnam", "CPV", "Communist Party of Vietnam", null, "#DA251D"],
  ["viettan", "Vietnam Reform Revolutionary Party", "Việt Tân", "Việt Tân", null, "#0198F1"],
  ["vnqdd", "Vietnamese Nationalist Party", "VNQDĐ", "Việt Nam Quốc Dân Đảng", null, "#EF4135"],
  ["daiviet", "Great Viet Nationalist Party", "ĐVQDĐ", "Đại Việt Nationalist Party", null, "#EF4135"]
]);
P["LA"] = P["LA"] || [];
add("LA", [
  ["lprp", "Lao People's Revolutionary Party", "LPRP", "Lao People's Revolutionary Party", null, "#CE1126"]
]);
P["KH"] = P["KH"] || [];
add("KH", [
  ["cpp", "Cambodian People's Party", "CPP", "Cambodian People's Party", null, "#1E90FF"],
  ["funcinpec", "National United Front for an Independent, Neutral, Peaceful and Cooperative Cambodia", "FUNCINPEC", "FUNCINPEC", null, "#FDD017"],
  ["kwp", "Khmer Will Party", "KWP", "Khmer Will Party", null, "#EC3438"],
  ["cyp", "Cambodian Youth Party", "CYP", "Cambodian Youth Party", null, "#0045BC"],
  ["candlelight", "Candlelight Party", "CLP", "Candlelight Party", null, "#002A90"],
  ["knup", "Khmer National Unity Party", "KNUP", "Khmer National United Party", null, "#283584"],
  ["gdp", "Grassroots Democratic Party", "GDP", "Grassroots Democratic Party (Cambodia)", null, "#269721"],
  ["kampucheaniyum", "Kampucheaniyum Party", "KNP", "km:គណបក្សកម្ពុជានិយម", null, "#2C697C"],
  ["beehive", "Beehive Social Democratic Party", "BSDP", "Beehive Social Democratic Party", null, "#FFCD30"],
  ["dharmacracy", "Dharmacracy Party", "DP", "Dharmacracy Party", null, "#F46A26"],
  ["cipdp", "Cambodia Indigenous Peoples Democracy Party", "CIPDP", "Cambodia Indigenous Peoples Democracy Party", null, "#0E8009"],
  ["kapp", "Khmer Anti-Poverty Party", "KAPP", "Khmer Anti-Poverty Party", null, "#25A4EB"]
]);
P["TH"] = P["TH"] || [];
add("TH", [
  ["bjt", "Bhumjaithai Party", "BJT", "Bhumjaithai Party", null, "#082680"],
  ["pp", "People's Party", "PP", "People's Party (Thailand)", null, "#FF6413"],
  ["pt", "Pheu Thai Party", "PT", "Pheu Thai Party", null, "#D9000D"],
  ["klatham", "Kla Tham Party", "KT", "th:พรรคกล้าธรรม", null, "#4DC76F"],
  ["dem", "Democrat Party", "DP", "Democrat Party (Thailand)", null, "#0078B9"]
]);
Object.assign(window.PARTY_LISTS, {
  "VN": "List of political parties in Vietnam",
  "LA": "List of political parties in Laos",
  "KH": "List of political parties in Cambodia",
  "TH": "List of political parties in Thailand"
});

// ---- 4 Dec: South and Southeast Asian party lists ----
P["TH"] = P["TH"] || [];
add("TH", [
  ["trp", "Thai Ruam Palang Party", "TRP", "Thai Ruam Palang Party", null, "#260570"],
  ["pprp", "Palang Pracharath Party", "PPRP", "Palang Pracharath Party", null, "#12693E"],
  ["economic", "Economic Party", "EP", "Economic Party (Thailand)", null, "#FEBE2D"],
  ["tst", "Thai Sang Thai Party", "TST", "Thai Sang Thai Party", null, "#7C26DF"],
  ["utn", "United Thai Nation Party", "UTN", "United Thai Nation Party", null, "#2B307F"],
  ["newparty", "New Party", "NP", "New Party (Thailand)", null, "#011749"],
  ["nap", "New Alternative Party", "NAP", "New Alternative Party (Thailand)", null, "#28347C"],
  ["ndp", "New Democracy Party", "NDP", "New Democracy Party (Thailand)", null, "#ED5E18"],
  ["nop", "New Opportunity Party", "NOP", "New Opportunity Party", null, "#F1666A"],
  ["pct", "Pheu Chart Thai Party", "PCT", "th:พรรคเพื่อชาติไทย", null, "#5A2B0B"],
  ["mitimai", "New Dimension Party", "MM", null, null, "#2E3192"],
  ["rjt", "Ruam Jai Thai Party", "RJT", "th:พรรครวมใจไทย", null, "#E00314"],
  ["tsth", "Thai Sub Thawee Party", "TSTW", null, null, "#E61F26"],
  ["tlp", "Thai Liberal Party", "TLP", "Thai Liberal Party", null, "#D8B720"],
  ["thaipakdee", "Thai Pakdee Party", "TPD", "Thai Pakdee Party", null, "#31B446"],
  ["movement", "Movement Party", "MP", "Movement Party (Thailand)", null, "#5CB947"],
  ["tkm", "Thai Kao Mai Party", "TKM", "Thai Kao Mai Party", null, "#2D2A4A"],
  ["npd", "New Palangdharma Party", "NPD", "New Palangdharma Party", null, "#2E3891"]
]);
P["BN"] = P["BN"] || [];
add("BN", [
  ["ndp", "National Development Party", "NDP", "National Development Party (Brunei)", null, "#00A739"]
]);
P["NP"] = P["NP"] || [];
add("NP", [
  ["rsp", "Rastriya Swatantra Party", "RSP", "Rastriya Swatantra Party", null, "#0094DA"],
  ["nc", "Nepali Congress", "NC", "Nepali Congress", null, "#006837"],
  ["uml", "Communist Party of Nepal (Unified Marxist–Leninist)", "CPN (UML)", "Communist Party of Nepal (Unified Marxist–Leninist)", null, "#EE1C25"],
  ["ncp", "Nepali Communist Party", "NCP", "Nepali Communist Party", null, "#E01A22"],
  ["ssp", "Shram Sanskriti Party", "SSP", "Shram Sanskriti Party", null, "#754D26"],
  ["rpp", "Rastriya Prajatantra Party", "RPP", "Rastriya Prajatantra Party", null, "#FFD700"],
  ["rjm", "Rastriya Janamorcha", "RJM", "Rastriya Janamorcha", null, "#B22222"],
  ["psp", "People's Socialist Party", "PSP", "People's Socialist Party (Nepal, 2024)", null, "#DA251D"],
  ["nwpp", "Nepal Workers' and Peasants' Party", "NWPP", "Nepal Workers' and Peasants' Party", null, "#CC0000"],
  ["dbp", "Desh Bikash Party", "DBP", "Desh Bikash Party", null, "#003594"],
  ["plp", "Pragatisheel Loktantrik Party", "PLP", "Pragatisheel Loktantrik Party", null, "#2D369C"]
]);
P["BT"] = P["BT"] || [];
add("BT", [
  ["pdp", "People's Democratic Party", "PDP", "People's Democratic Party (Bhutan)", null, "#324D7A"],
  ["btp", "Bhutan Tendrel Party", "BTP", "Bhutan Tendrel Party", null, "#812A2E"],
  ["dpt", "Druk Phuensum Tshogpa", "DPT", "Druk Phuensum Tshogpa", null, "#E48400"],
  ["dnt", "Druk Nyamrup Tshogpa", "DNT", "Druk Nyamrup Tshogpa", null, "#F9C6D9"],
  ["dtt", "Druk Thuendrel Tshogpa", "DTT", "Druk Thuendrel Tshogpa", null, "#4A85C4"]
]);
P["MV"] = P["MV"] || [];
add("MV", [
  ["pnc", "People's National Congress", "PNC", "People's National Congress (Maldives)", null, "#42DFCB"],
  ["mdp", "Maldivian Democratic Party", "MDP", "Maldivian Democratic Party", null, "#F8C301"],
  ["mda", "Maldives Development Alliance", "MDA", "Maldives Development Alliance", null, "#DB3E01"],
  ["jp", "Republican Party", "JP", "Jumhooree Party", null, "#E81C28"],
  ["mnp", "Maldives National Party", "MNP", "Maldives National Party", null, "#1034A6"],
  ["democrats", "The Democrats", "TD", "The Democrats (Maldives)", null, "#89CFF0"],
  ["adhaalath", "Adhaalath Party", "AP", "Adhaalath Party", null, "#00A86A"],
  ["pnf", "People's National Front", "PNF", null, null, "#9B519E"]
]);
P["MM"] = P["MM"] || [];
add("MM", [
  ["usdp", "Union Solidarity and Development Party", "USDP", "Union Solidarity and Development Party", null, "#00623D"],
  ["tatmadaw", "Tatmadaw", "Military", "Tatmadaw", null, "#000000"],
  ["nup", "National Unity Party", "NUP", "National Unity Party (Myanmar)", null, "#2189C8"],
  ["pp", "People's Party", "PP", "People's Party (Myanmar)", null, "#FAFA0C"],
  ["ppp", "People's Pioneer Party", "PPP", "People's Pioneer Party", null, "#0E51A0"],
  ["mfdp", "Myanmar Farmers Development Party", "MFDP", "Myanmar Farmers Development Party", null, "#FE0002"],
  ["nld", "National League for Democracy", "NLD", "National League for Democracy", null, "#EC1B23"]
]);
P["SG"] = P["SG"] || [];
add("SG", [
  ["pap", "People's Action Party", "PAP", "People's Action Party", null, "#2C59AC"],
  ["wp", "Workers' Party", "WP", "Workers' Party (Singapore)", null, "#E71F05"],
  ["psp", "Progress Singapore Party", "PSP", "Progress Singapore Party", null, "#ED2838"],
  ["rdu", "Red Dot United", "RDU", "Red Dot United", null, "#D21615"],
  ["sdp", "Singapore Democratic Party", "SDP", "Singapore Democratic Party", null, "#FF0000"],
  ["par", "People's Alliance for Reform", "PAR", "People's Alliance for Reform", null, "#730826"],
  ["sda", "Singapore Democratic Alliance", "SDA", "Singapore Democratic Alliance", null, "#002060"],
  ["spp", "Singapore People's Party", "SPP", "Singapore People's Party", null, "#800080"],
  ["sup", "Singapore United Party", "SUP", "Singapore United Party", null, "#A57F4E"],
  ["ppp", "People's Power Party", "PPP", "People's Power Party (Singapore)", null, "#6C2D91"],
  ["nsp", "National Solidarity Party", "NSP", "National Solidarity Party (Singapore)", null, "#FE0000"],
  ["mvp", "Most Valuable Party", "MVP", "Most Valuable Party", null, "#1C7363"]
]);
P["TL"] = P["TL"] || [];
add("TL", [
  ["cnrt", "National Congress for Timorese Reconstruction", "CNRT", "National Congress for Timorese Reconstruction", null, "#1E90FF"],
  ["fretilin", "Revolutionary Front for an Independent East Timor", "FRETILIN", "Fretilin", null, "#F30113"],
  ["pd", "Democratic Party", "PD", "Democratic Party (Timor-Leste)", null, "#003FBD"],
  ["khunto", "Kmanek Haburas Unidade Nasional Timor Oan", "KHUNTO", "KHUNTO", null, "#007F20"],
  ["plp", "People's Liberation Party", "PLP", "People's Liberation Party (Timor-Leste)", null, "#00A85A"],
  ["pvt", "Green Party of Timor", "PVT", "Green Party of Timor", null, "#00A54F"],
  ["pudd", "Democratic Unity Development Party", "PUDD", null, null, "#FBD600"],
  ["apmt", "Timorese Monarchist People's Association", "APMT", null, null, "#000000"],
  ["plpa", "People's Freedom Party of the Aileba", "PLPA", null, null, "#7AB946"],
  ["casdt", "Timorese Social Democratic Action Center", "CASDT", "Timorese Social Democratic Action Center", null, "#0000FE"],
  ["pst", "Socialist Party of Timor", "PST", "Socialist Party of Timor", null, "#FB0000"],
  ["pr", "Republican Party", "PR", "Republican Party (Timor-Leste)", null, "#24A236"]
]);
P["ID"] = P["ID"] || [];
add("ID", [
  ["pdip", "Indonesian Democratic Party of Struggle", "PDI-P", "Indonesian Democratic Party of Struggle", null, "#D51F27"],
  ["golkar", "Party of Functional Groups", "Golkar", "Golkar", null, "#FFD83B"],
  ["gerindra", "Great Indonesia Movement Party", "Gerindra", "Gerindra Party", null, "#B79164"],
  ["nasdem", "NasDem Party", "NasDem", "NasDem Party", null, "#243881"],
  ["pkb", "National Awakening Party", "PKB", "National Awakening Party", null, "#007744"],
  ["pks", "Prosperous Justice Party", "PKS", "Prosperous Justice Party", null, "#FF5001"],
  ["pan", "National Mandate Party", "PAN", "National Mandate Party", null, "#0154A2"],
  ["demokrat", "Democratic Party", "PD", "Democratic Party (Indonesia)", null, "#004D99"],
  ["ppp", "United Development Party", "PPP", "United Development Party", null, "#096309"],
  ["psi", "Indonesian Solidarity Party", "PSI", "Indonesian Solidarity Party", null, "#FF0000"],
  ["perindo", "Indonesian Unity Party", "Perindo", "Perindo Party", null, "#3F537F"],
  ["gelora", "Gelora Party", "Gelora", "Gelora Party", null, "#06BCEC"],
  ["hanura", "People's Conscience Party", "Hanura", "People's Conscience Party", null, "#FF7F00"],
  ["buruh", "Labour Party", "Buruh", "Labour Party (Indonesia, 2021)", null, "#FF6800"],
  ["ummat", "Ummah Party", "Ummat", "Ummah Party", null, "#000000"],
  ["pbb", "Crescent Star Party", "PBB", "Crescent Star Party (Indonesia)", null, "#014224"],
  ["garuda", "Change Indonesia Guardian Party", "Garuda", "Garuda Party", null, "#B3282B"],
  ["pkn", "Nusantara Awakening Party", "PKN", "Nusantara Awakening Party", null, "#FE0000"]
]);
P["ID-AC"] = P["ID-AC"] || { inherit: true, parties: [] };
add("ID-AC", [
  ["aceh", "Aceh Party", "PA", "Aceh Party", null, "#DA2625"],
  ["pas", "Aceh Just and Prosperous Party", "PAS", "Aceh Just and Prosperous Party", null, "#046637"],
  ["pna", "Nanggroe Aceh Party", "PNA", "Nanggroe Aceh Party", null, "#F3631A"],
  ["pda", "Aceh Abode Party", "PDA", "Aceh Abode Party", null, "#6BBDF7"],
  ["sira", "Aceh People's Independent Solidarity Party", "SIRA", "SIRA Party", null, "#35A9E1"]
]);
Object.assign(window.PARTY_LISTS, {
  "BN": "List of political parties in Brunei",
  "NP": "List of political parties in Nepal",
  "BT": "List of political parties in Bhutan",
  "MV": "List of political parties in the Maldives",
  "MM": "List of political parties in Myanmar",
  "SG": "List of political parties in Singapore",
  "TL": "List of political parties in Timor-Leste",
  "ID": "List of political parties in Indonesia"
});

// ---- 8 Dec: Bangladesh and Sri Lanka party lists ----
P["BD"] = P["BD"] || [];
add("BD", [
  ["bnp", "Bangladesh Nationalist Party", "BNP", "Bangladesh Nationalist Party", null, "#0087DC"],
  ["jamaat", "Bangladesh Jamaat-e-Islami", "Jamaat", "Bangladesh Jamaat-e-Islami", null, "#32CD32"],
  ["ncp", "National Citizen Party", "NCP", "National Citizen Party", null, "#026B32"],
  ["bkm", "Bangladesh Khelafat Majlis", "BKM", "Bangladesh Khelafat Majlis", null, "#41B0A8"],
  ["bjp", "Bangladesh Jatiya Party", "BJP", "Bangladesh Jatiya Party", null, "#C1C100"],
  ["gsa", "Ganosanhati Andolan", "GSA", "Ganosanhati Andolan", null, "#ED1C24"],
  ["gop", "Gono Odhikar Parishad", "GOP", "Gono Odhikar Parishad", null, "#02694B"],
  ["jagpa", "Jatiya Ganotantrik Party", "JAGPA", "Jatiya Ganotantrik Party", null, "#298050"],
  ["iab", "Islami Andolan Bangladesh", "IAB", "Islami Andolan Bangladesh", null, "#FFDF00"],
  ["km", "Khelafat Majlis", "KM", "Khelafat Majlis", null, "#ABE1F9"],
  ["ndm", "Nationalist Democratic Movement", "NDM", "Nationalist Democratic Movement (Bangladesh)", null, "#10532A"],
  ["npp", "National People's Party", "NPP", "National People's Party (Bangladesh)", null, "#FED530"],
  ["rwpb", "Revolutionary Workers Party of Bangladesh", "RWPB", "Revolutionary Workers Party of Bangladesh", null, "#E91A20"],
  ["jui", "Jamiat Ulema-e-Islam Bangladesh", "JUI", "Jamiat Ulema-e-Islam Bangladesh", null, "#108743"],
  ["abp", "Amar Bangladesh Party", "AB Party", "Amar Bangladesh Party", null, "#C28F0E"],
  ["labour", "Bangladesh Labour Party", "BLP", null, null, "#0A3428"],
  ["bka", "Bangladesh Khilafat Andolan", "BKA", "Bangladesh Khilafat Andolan", null, "#F3DA3F"],
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (Bangladesh)", null, "#22396F"],
  ["nizam", "Bangladesh Nizam-e-Islam Party", "BNIP", "Nizam-e-Islam Party", null, "#097446"],
  ["bdp", "Bangladesh Development Party", "BDP", "Bangladesh Development Party", null, "#007B3A"],
  ["cpb", "Communist Party of Bangladesh", "CPB", "Communist Party of Bangladesh", null, "#ED020F"],
  ["spb", "Socialist Party of Bangladesh", "BASAD", "Socialist Party of Bangladesh", null, "#E00024"],
  ["spbm", "Socialist Party of Bangladesh (Marxist)", "BASAD (M)", "Socialist Party of Bangladesh (Marxist)", null, "#E00024"],
  ["bjsd", "Bangladesh Jatiya Samajtantrik Dal", "BJSD", "Bangladesh Jatiya Samajtantrik Dal", null, "#996EB6"],
  ["ganofront", "Gano Front", "GF", "Gano Front", null, "#64A470"],
  ["jpe", "Jatiya Party (Ershad)", "JP(E)", "Jatiya Party (Ershad)", null, "#FEF200"],
  ["bsm", "Bangladesh Sangskritik Muktijote", "BSM", "Bangladesh Sangskritik Muktijote", null, "#076739"],
  ["bml", "Bangladesh Muslim League", "BML", "Bangladesh Muslim League", null, "#037B43"],
  ["jpm", "Jatiya Party (Manju)", "JP(M)", "Jatiya Party (Manju)", null, "#FF9800"],
  ["bif", "Bangladesh Islami Front", "BIF", "Bangladesh Islami Front", null, "#14950B"],
  ["supreme", "Bangladesh Supreme Party", "BSP", "Bangladesh Supreme Party", null, "#EC1A23"],
  ["ifb", "Islamic Front Bangladesh", "IFB", "Islamic Front Bangladesh", null, "#8F674E"],
  ["zaker", "Zaker Party", "ZP", "Zaker Party", null, "#0F6536"],
  ["insaniyat", "Insaniyat Biplob Bangladesh", "IBB", null, null, "#41B749"],
  ["jsdrab", "Jatiya Samajtantrik Dal (Rab)", "JSD (Rab)", "Jatiya Samajtantrik Dal (Rab)", null, "#0F5D49"],
  ["ganoforum", "Gano Forum", "GF", "Gano Forum", null, "#47C187"],
  ["ksjl", "Krishak Sramik Janata League", "KSJL", "Krishak Sramik Janata League", null, "#AC8531"],
  ["ganatantri", "Ganatantri Party", "GP", "Ganatantri Party", null, "#6A9A62"],
  ["napm", "National Awami Party (Muzaffar)", "NAP (M)", "National Awami Party (Muzaffar)", null, "#EF1C26"],
  ["wpb", "Workers Party of Bangladesh", "WPB", "Workers Party of Bangladesh", null, "#FF2028"],
  ["bikalpa", "Bikalpa Dhara Bangladesh", "BDB", "Bikalpa Dhara Bangladesh", null, "#080466"],
  ["jsd", "Jatiya Samajtantrik Dal", "JSD", "Jatiya Samajtantrik Dal", null, "#E6403D"]
]);
P["BD-CHT"] = P["BD-CHT"] || { inherit: true, parties: [] };
add("BD-CHT", [
  ["pcjss", "Parbatya Chattagram Jana Samhati Samiti", "PCJSS", "Parbatya Chattagram Jana Samhati Samiti", null, "#FC2C04"],
  ["updf", "United People's Democratic Front", "UPDF", "United People's Democratic Front", null, "#175684"],
  ["pcjssml", "Parbatya Chattagram Jana Samhati Samiti (MN Larma)", "PCJSS (MNL)", "Parbatya Chattagram Jana Samhati Samiti (MN Larma)", null, "#FC2C04"],
  ["updfd", "United People's Democratic Front (Democratic)", "UPDF (D)", "United People's Democratic Front (Democratic)", null, "#175684"]
]);
P["LK"] = P["LK"] || [];
add("LK", [
  ["npp", "National People's Power", "NPP", "National People's Power", null, "#C4094A"],
  ["sjb", "Samagi Jana Balawegaya", "SJB", "Samagi Jana Balawegaya", null, "#01605C"],
  ["ndf", "New Democratic Front", "NDF", "New Democratic Front (Sri Lanka)", null, "#2C5A45"],
  ["slpp", "Sri Lanka People's Front", "SLPP", "Sri Lanka Podujana Peramuna", null, "#87171A"],
  ["sb", "Sarvajana Balaya", "SB", "Sarvajana Balaya", null, "#072E6E"],
  ["unp", "United National Party", "UNP", "United National Party", null, "#07AF14"],
  ["acmc", "All Ceylon Makkal Congress", "ACMC", "All Ceylon Makkal Congress", null, "#9ACD32"],
  ["sllp", "Sri Lanka Labour Party", "SLLP", "Sri Lanka Labour Party", null, "#0C9DD4"],
  ["slfp", "Sri Lanka Freedom Party", "SLFP", "Sri Lanka Freedom Party", null, "#00438C"],
  ["pufa", "People's United Freedom Alliance", "PUFA", null, null, "#7B0A24"],
  ["mjp", "Mawbima Janatha Pakshaya", "MJP", "Mawbima Janatha Pakshaya", null, "#072E6E"],
  ["urf", "United Republican Front", "URF", "United Republican Front", null, "#008080"],
  ["psa", "People's Struggle Alliance", "PSA", "People's Struggle Alliance", null, "#D43344"],
  ["nc", "National Congress", "NC", "National Congress (Sri Lanka)", null, "#9ACD32"],
  ["jnp", "Jathika Nidahas Peramuna", "JNP", "Jathika Nidahas Peramuna", null, "#D1B621"],
  ["pa", "People's Alliance", "PA", "People's Alliance (Sri Lanka)", null, "#0000FF"],
  ["cpsl", "Communist Party of Sri Lanka", "CPSL", "Communist Party of Sri Lanka", null, "#ED020F"]
]);
P["LK-4"] = P["LK-4"] || { inherit: true, parties: [] };
add("LK-4", [
  ["itak", "Ilankai Tamil Arasu Kachchi", "ITAK", "Ilankai Tamil Arasu Kachchi", null, "#FEC013"],
  ["dtna", "Democratic Tamil National Alliance", "DTNA", "Democratic Tamil National Alliance", null, "#FFFF00"],
  ["tnpf", "Tamil National People's Front", "TNPF", "Tamil National People's Front", null, "#FFFF00"],
  ["tpa", "Tamil Progressive Alliance", "TPA", "Tamil Progressive Alliance", null, "#FFA500"],
  ["cwc", "Ceylon Workers' Congress", "CWC", "Ceylon Workers' Congress", null, "#DA251D"],
  ["telo", "Tamil Eelam Liberation Organization", "TELO", "Tamil Eelam Liberation Organization", null, "#C30203"],
  ["actc", "All Ceylon Tamil Congress", "ACTC", "All Ceylon Tamil Congress", null, "#FFFF00"],
  ["epdp", "Eelam People's Democratic Party", "EPDP", "Eelam People's Democratic Party", null, "#FC2726"]
]);
P["LK-5"] = P["LK-5"] || { inherit: true, parties: [] };
add("LK-5", [
  ["itak", "Ilankai Tamil Arasu Kachchi", "ITAK", "Ilankai Tamil Arasu Kachchi", null, "#FEC013"],
  ["dtna", "Democratic Tamil National Alliance", "DTNA", "Democratic Tamil National Alliance", null, "#FFFF00"],
  ["tnpf", "Tamil National People's Front", "TNPF", "Tamil National People's Front", null, "#FFFF00"],
  ["tpa", "Tamil Progressive Alliance", "TPA", "Tamil Progressive Alliance", null, "#FFA500"],
  ["cwc", "Ceylon Workers' Congress", "CWC", "Ceylon Workers' Congress", null, "#DA251D"],
  ["telo", "Tamil Eelam Liberation Organization", "TELO", "Tamil Eelam Liberation Organization", null, "#C30203"],
  ["actc", "All Ceylon Tamil Congress", "ACTC", "All Ceylon Tamil Congress", null, "#FFFF00"],
  ["epdp", "Eelam People's Democratic Party", "EPDP", "Eelam People's Democratic Party", null, "#FC2726"],
  ["slmc", "Sri Lanka Muslim Congress", "SLMC", "Sri Lanka Muslim Congress", null, "#1D9148"],
  ["acmc", "All Ceylon Makkal Congress", "ACMC", "All Ceylon Makkal Congress", null, "#9ACD32"],
  ["tmvp", "Tamil Makkal Viduthalai Pulikal", "TMVP", "Tamil Makkal Viduthalai Pulikal", null, "#F13826"]
]);
Object.assign(window.PARTY_LISTS, {
  "BD": "List of political parties in Bangladesh",
  "LK": "List of political parties in Sri Lanka"
});

// ---- 13 Dec: India and its states' party lists ----
P["IN"] = P["IN"] || [];
add("IN", [
  ["bjp", "Bharatiya Janata Party", "BJP", "Bharatiya Janata Party", null, "#F47216"],
  ["inc", "Indian National Congress", "INC", "Indian National Congress", null, "#00BEFF"],
  ["cpim", "Communist Party of India (Marxist)", "CPI(M)", "Communist Party of India (Marxist)", null, "#FF0F09"],
  ["aap", "Aam Aadmi Party", "AAP", "Aam Aadmi Party", null, "#0071AE"],
  ["bsp", "Bahujan Samaj Party", "BSP", "Bahujan Samaj Party", null, "#22409A"],
  ["npp", "National People's Party", "NPP", "National People's Party (India)", null, "#F5AD00"]
]);
P["IN-JK"] = P["IN-JK"] || { inherit: true, parties: [] };
add("IN-JK", [
  ["jknc", "Jammu and Kashmir National Conference", "JKNC", "Jammu & Kashmir National Conference", null, "#FF0000"],
  ["jkpdp", "Jammu and Kashmir People's Democratic Party", "JKPDP", "Jammu and Kashmir People's Democratic Party", null, "#058532"],
  ["aip", "Jammu and Kashmir Awami Ittehad Party", "AIP", "Jammu and Kashmir Awami Ittehad Party", null, "#4AF336"],
  ["jkpc", "Jammu and Kashmir People's Conference", "JKPC", "Jammu and Kashmir People's Conference", null, "#009DF0"],
  ["apni", "Jammu and Kashmir Apni Party", "JKAP", "Jammu and Kashmir Apni Party", null, "#072A60"]
]);
P["IN-PB"] = P["IN-PB"] || { inherit: true, parties: [] };
add("IN-PB", [
  ["sad", "Shiromani Akali Dal", "SAD", "Shiromani Akali Dal", null, "#0F204A"],
  ["adwpd", "Akali Dal (Waris Punjab De)", "AD(WPD)", "Akali Dal (Waris Punjab De)", null, "#FFC300"],
  ["sada", "Shiromani Akali Dal (Amritsar)", "SAD(A)", "Shiromani Akali Dal (Amritsar)", null, "#FFD700"]
]);
P["IN-HR"] = P["IN-HR"] || { inherit: true, parties: [] };
add("IN-HR", [
  ["inld", "Indian National Lok Dal", "INLD", "Indian National Lok Dal", null, "#005747"],
  ["jjp", "Jannayak Janta Party", "JJP", "Jannayak Janta Party", null, "#12693C"]
]);
P["IN-UP"] = P["IN-UP"] || { inherit: true, parties: [] };
add("IN-UP", [
  ["ads", "Apna Dal (Soneylal)", "AD(S)", "Apna Dal (Soneylal)", null, "#26176D"],
  ["rld", "Rashtriya Lok Dal", "RLD", "Rashtriya Lok Dal", null, "#0C7C0C"],
  ["sbsp", "Suheldev Bharatiya Samaj Party", "SBSP", "Suheldev Bharatiya Samaj Party", null, "#F5D50A"],
  ["nishad", "Nishad Party", "NISHAD", "NISHAD", null, "#BA0005"],
  ["jdl", "Jansatta Dal (Loktantrik)", "JD(L)", "Jansatta Dal (Loktantrik)", null, "#FFFF00"],
  ["sp", "Samajwadi Party", "SP", "Samajwadi Party", null, "#FF0000"]
]);
P["IN-BR"] = P["IN-BR"] || { inherit: true, parties: [] };
add("IN-BR", [
  ["hams", "Hindustani Awam Morcha (Secular)", "HAM(S)", "Hindustani Awam Morcha (Secular)", null, "#F5D62A"],
  ["rlm", "Rashtriya Lok Morcha", "RLM", "Rashtriya Lok Morcha", null, "#3A3DA5"],
  ["iip", "Indian Inclusive Party", "IIP", "Indian Inclusive Party", null, "#1565C0"],
  ["jsp", "Jan Suraaj Party", "JSP", "Jan Suraaj Party", null, "#FFCB18"],
  ["vip", "Vikassheel Insaan Party", "VIP", "Vikassheel Insaan Party", null, "#1E74BF"],
  ["jdu", "Janata Dal (United)", "JD(U)", "Janata Dal (United)", null, "#228B22"],
  ["ljprv", "Lok Janshakti Party (Ram Vilas)", "LJP(RV)", "Lok Janshakti Party (Ram Vilas)", null, "#052E9A"],
  ["rjd", "Rashtriya Janata Dal", "RJD", "Rashtriya Janata Dal", null, "#008000"],
  ["cpimll", "Communist Party of India (Marxist–Leninist) Liberation", "CPI(ML)L", "Communist Party of India (Marxist–Leninist) Liberation", null, "#D20001"]
]);
P["IN-SK"] = P["IN-SK"] || { inherit: true, parties: [] };
add("IN-SK", [
  ["skm", "Sikkim Krantikari Morcha", "SKM", "Sikkim Krantikari Morcha", null, "#ED1E26"],
  ["sdf", "Sikkim Democratic Front", "SDF", "Sikkim Democratic Front", null, "#FBEC5D"],
  ["caps", "Citizen Action Party – Sikkim", "CAP–S", "Citizen Action Party – Sikkim", null, "#FCF800"]
]);
P["IN-AR"] = P["IN-AR"] || { inherit: true, parties: [] };
add("IN-AR", [
  ["ppa", "People's Party of Arunachal", "PPA", "People's Party of Arunachal", null, "#026D37"],
  ["jds", "Janata Dal (Secular)", "JD(S)", "Janata Dal (Secular)", null, "#00903D"],
  ["jdu", "Janata Dal (United)", "JD(U)", "Janata Dal (United)", null, "#228B22"],
  ["ncp", "Nationalist Congress Party", "NCP", "Nationalist Congress Party", null, "#FFC0CB"]
]);
P["IN-NL"] = P["IN-NL"] || { inherit: true, parties: [] };
add("IN-NL", [
  ["npf", "Naga People's Front", "NPF", "Naga People's Front", null, "#1717CC"],
  ["ncp", "Nationalist Congress Party", "NCP", "Nationalist Congress Party", null, "#FFC0CB"],
  ["ljprv", "Lok Janshakti Party (Ram Vilas)", "LJP(RV)", "Lok Janshakti Party (Ram Vilas)", null, "#052E9A"],
  ["ncpsp", "Nationalist Congress Party – Sharadchandra Pawar", "NCP(SP)", "Nationalist Congress Party – Sharadchandra Pawar", null, "#053297"]
]);
P["IN-MN"] = P["IN-MN"] || { inherit: true, parties: [] };
add("IN-MN", [
  ["npf", "Naga People's Front", "NPF", "Naga People's Front", null, "#1717CC"],
  ["kpa", "Kuki People's Alliance", "KPA", "Kuki People's Alliance", null, "#252945"],
  ["cpi", "Communist Party of India", "CPI", "Communist Party of India", null, "#DE0000"],
  ["jdu", "Janata Dal (United)", "JD(U)", "Janata Dal (United)", null, "#228B22"]
]);
P["IN-MZ"] = P["IN-MZ"] || { inherit: true, parties: [] };
add("IN-MZ", [
  ["zpm", "Zoram People's Movement", "ZPM", "Zoram People's Movement", null, "#FFF700"],
  ["mnf", "Mizo National Front", "MNF", "Mizo National Front", null, "#4898DD"]
]);
P["IN-TR"] = P["IN-TR"] || { inherit: true, parties: [] };
add("IN-TR", [
  ["tmp", "Tipra Motha Party", "TMP", "Tipra Motha Party", null, "#FBCD2F"],
  ["ipft", "Indigenous People's Front of Tripura", "IPFT", "Indigenous People's Front of Tripura", null, "#078930"],
  ["aitc", "All India Trinamool Congress", "AITC", "Trinamool Congress", null, "#20C646"]
]);
P["IN-ML"] = P["IN-ML"] || { inherit: true, parties: [] };
add("IN-ML", [
  ["hspdp", "Hill State People's Democratic Party", "HSPDP", "Hill State People's Democratic Party", null, "#0000FF"],
  ["vpp", "Voice of the People Party", "VPP", "Voice of the People Party (Meghalaya)", null, "#001EFF"],
  ["udp", "United Democratic Party", "UDP", "United Democratic Party (Meghalaya)", null, "#FE0002"],
  ["gnc", "Garo National Council", "GNC", "Garo National Council", null, "#D492B9"],
  ["aitc", "All India Trinamool Congress", "AITC", "Trinamool Congress", null, "#20C646"]
]);
P["IN-AS"] = P["IN-AS"] || { inherit: true, parties: [] };
add("IN-AS", [
  ["agp", "Asom Gana Parishad", "AGP", "Asom Gana Parishad", null, "#99CCFF"],
  ["bpf", "Bodoland People's Front", "BPF", "Bodoland People's Front", null, "#FF6600"],
  ["aiudf", "All India United Democratic Front", "AIUDF", "All India United Democratic Front", null, "#25623C"],
  ["raijor", "Raijor Dal", "RD", "Raijor Dal", null, "#FEE502"]
]);
P["IN-WB"] = P["IN-WB"] || { inherit: true, parties: [] };
add("IN-WB", [
  ["dtc", "Democratic Trinamool Congress", "DTC", "Democratic Trinamool Congress", null, "#788A00"],
  ["aisf", "All India Secular Front", "AISF", "All India Secular Front", null, "#0204EF"],
  ["ajup", "Aam Janata Unnayan Party", "AJUP", "Aam Janata Unnayan Party", null, "#8AB800"],
  ["bgpm", "Bharatiya Gorkha Prajatantrik Morcha", "BGPM", "Bharatiya Gorkha Prajatantrik Morcha", null, "#FFEF03"],
  ["wbsp", "West Bengal Socialist Party", "WBSP", "West Bengal Socialist Party", null, "#E1265A"],
  ["aitc", "All India Trinamool Congress", "AITC", "Trinamool Congress", null, "#20C646"]
]);
P["IN-JH"] = P["IN-JH"] || { inherit: true, parties: [] };
add("IN-JH", [
  ["jmm", "Jharkhand Mukti Morcha", "JMM", "Jharkhand Mukti Morcha", null, "#20B04A"],
  ["ajsu", "All Jharkhand Students Union", "AJSU", "All Jharkhand Students Union", null, "#6827B5"],
  ["jlkm", "Jharkhand Loktantrik Krantikari Morcha", "JLKM", "Jharkhand Loktantrik Krantikari Morcha", null, "#E3F899"],
  ["rjd", "Rashtriya Janata Dal", "RJD", "Rashtriya Janata Dal", null, "#008000"]
]);
P["IN-OR"] = P["IN-OR"] || { inherit: true, parties: [] };
add("IN-OR", [
  ["bjd", "Biju Janata Dal", "BJD", "Biju Janata Dal", null, "#01A319"]
]);
P["IN-MH"] = P["IN-MH"] || { inherit: true, parties: [] };
add("IN-MH", [
  ["shs", "Shiv Sena (Eknath Shinde)", "SHS", "Shiv Sena", null, "#F37021"],
  ["ssubt", "Shiv Sena (Uddhav Balasaheb Thackeray)", "SS(UBT)", "Shiv Sena (UBT)", null, "#F47921"],
  ["rsp", "Rashtriya Samaj Paksha", "RSP", "Rashtriya Samaj Paksha", null, "#FFFF09"],
  ["pwpi", "Peasants and Workers Party of India", "PWPI", "Peasants and Workers Party of India", null, "#E52520"],
  ["ncp", "Nationalist Congress Party", "NCP", "Nationalist Congress Party", null, "#FFC0CB"],
  ["ncpsp", "Nationalist Congress Party – Sharadchandra Pawar", "NCP(SP)", "Nationalist Congress Party – Sharadchandra Pawar", null, "#053297"]
]);
P["IN-GA"] = P["IN-GA"] || { inherit: true, parties: [] };
add("IN-GA", [
  ["mgp", "Maharashtrawadi Gomantak Party", "MGP", "Maharashtrawadi Gomantak Party", null, "#F3ECDA"],
  ["gfp", "Goa Forward Party", "GFP", "Goa Forward Party", null, "#3E3F8F"],
  ["rgp", "Revolutionary Goans Party", "RGP", "Revolutionary Goans Party", null, "#FDC333"]
]);
P["IN-TG"] = P["IN-TG"] || { inherit: true, parties: [] };
add("IN-TG", [
  ["brs", "Bharat Rashtra Samithi", "BRS", "Bharat Rashtra Samithi", null, "#F84996"],
  ["tdp", "Telugu Desam Party", "TDP", "Telugu Desam Party", null, "#FFED00"],
  ["ysrcp", "Yuvajana Sramika Rythu Congress Party", "YSRCP", "YSR Congress Party", null, "#1569C7"],
  ["aimim", "All India Majlis-e-Ittehadul Muslimeen", "AIMIM", "All India Majlis-e-Ittehadul Muslimeen", null, "#136B4B"]
]);
P["IN-AP"] = P["IN-AP"] || { inherit: true, parties: [] };
add("IN-AP", [
  ["tdp", "Telugu Desam Party", "TDP", "Telugu Desam Party", null, "#FFED00"],
  ["ysrcp", "Yuvajana Sramika Rythu Congress Party", "YSRCP", "YSR Congress Party", null, "#1569C7"]
]);
P["IN-KA"] = P["IN-KA"] || { inherit: true, parties: [] };
add("IN-KA", [
  ["jds", "Janata Dal (Secular)", "JD(S)", "Janata Dal (Secular)", null, "#00903D"],
  ["skp", "Sarvodaya Karnataka Paksha", "SKP", "Sarvodaya Karnataka Paksha", null, "#FFFF00"]
]);
P["IN-TN"] = P["IN-TN"] || { inherit: true, parties: [] };
add("IN-TN", [
  ["tvk", "Tamilaga Vettri Kazhagam", "TVK", "Tamilaga Vettri Kazhagam", null, "#A00000"],
  ["vck", "Viduthalai Chiruthaigal Katchi", "VCK", "Viduthalai Chiruthaigal Katchi", null, "#0000FF"],
  ["dmdk", "Desiya Murpokku Dravida Kazhagam", "DMDK", "Desiya Murpokku Dravida Kazhagam", null, "#FFD700"],
  ["pmk", "Pattali Makkal Katchi", "PMK", "Pattali Makkal Katchi", null, "#FFFF00"],
  ["cpi", "Communist Party of India", "CPI", "Communist Party of India", null, "#DE0000"],
  ["aiadmk", "All India Anna Dravida Munnetra Kazhagam", "AIADMK", "All India Anna Dravida Munnetra Kazhagam", null, "#0B9421"],
  ["dmk", "Dravida Munnetra Kazhagam", "DMK", "Dravida Munnetra Kazhagam", null, "#ED2629"]
]);
P["IN-PY"] = P["IN-PY"] || { inherit: true, parties: [] };
add("IN-PY", [
  ["ainrc", "All India N. R. Congress", "AINRC", "All India N. R. Congress", null, "#89C27A"],
  ["ljk", "Latchiya Jananayaka Katchi", "LJK", "Latchiya Jananayaka Katchi", null, "#002395"],
  ["aiadmk", "All India Anna Dravida Munnetra Kazhagam", "AIADMK", "All India Anna Dravida Munnetra Kazhagam", null, "#0B9421"],
  ["dmk", "Dravida Munnetra Kazhagam", "DMK", "Dravida Munnetra Kazhagam", null, "#ED2629"],
  ["tvk", "Tamilaga Vettri Kazhagam", "TVK", "Tamilaga Vettri Kazhagam", null, "#A00000"]
]);
P["IN-KL"] = P["IN-KL"] || { inherit: true, parties: [] };
add("IN-KL", [
  ["kc", "Kerala Congress", "KC", "Kerala Congress", null, "#FF0000"],
  ["cmp", "Communist Marxist Party", "CMP", "Communist Marxist Party", null, "#DE0000"],
  ["rmpi", "Revolutionary Marxist Party of India", "RMPI", "Revolutionary Marxist Party of India", null, "#FB0506"],
  ["kdp", "Kerala Democratic Party", "KDP", "Kerala Democratic Party", null, "#046A38"],
  ["isjd", "Indian Socialist Janata Dal", "ISJD", "Indian Socialist Janata Dal", null, "#207322"],
  ["inl", "Indian National League", "INL", "Indian National League", null, "#006600"],
  ["congs", "Congress (Secular)", "Cong(S)", "Congress (Secular)", null, "#4FE8DB"],
  ["kcb", "Kerala Congress (B)", "KC(B)", "Kerala Congress (B)", null, "#ED1B24"],
  ["rspl", "Revolutionary Socialist Party (Leninist)", "RSP(L)", "Revolutionary Socialist Party (Leninist)", null, "#F61422"],
  ["bdjs", "Bharath Dharma Jana Sena", "BDJS", "Bharath Dharma Jana Sena", null, "#480003"],
  ["t20", "Twenty 20 Party", "T20", "Twenty 20 Party", null, "#62C0FE"],
  ["cpi", "Communist Party of India", "CPI", "Communist Party of India", null, "#DE0000"],
  ["jds", "Janata Dal (Secular)", "JD(S)", "Janata Dal (Secular)", null, "#00903D"]
]);
Object.assign(window.PARTY_LISTS, { "IN": "List of political parties in India" });

// ---- 14 Dec: the Philippines, Bangsamoro, Malaysia, Sarawak and Sabah ----
P["PH"] = P["PH"] || [];
add("PH", [
  ["lakas", "Lakas–Christian Muslim Democrats", "Lakas–CMD", "Lakas–CMD", null, "#B0E0E6"],
  ["nup", "National Unity Party", "NUP", "National Unity Party (Philippines)", null, "#173D19"],
  ["pfp", "Partido Federal ng Pilipinas", "PFP", "Partido Federal ng Pilipinas", null, "#032ADB"],
  ["npc", "Nationalist People's Coalition", "NPC", "Nationalist People's Coalition", null, "#009246"],
  ["np", "Nacionalista Party", "NP", "Nacionalista Party", null, "#90EE90"],
  ["lp", "Liberal Party", "LP", "Liberal Party (Philippines)", null, "#F0E68C"],
  ["htl", "Hugpong sa Tawong Lungsod", "HTL", "Hugpong sa Tawong Lungsod", null, "#008543"],
  ["mup", "Makatizens United Party", "MUP", "Makatizens United Party", null, "#1A8CFA"],
  ["onecebu", "One Cebu", "1-Cebu", "One Cebu", null, "#11059D"],
  ["cdp", "Centrist Democratic Party of the Philippines", "CDP", "Centrist Democratic Party of the Philippines", null, "#00569F"],
  ["ldp", "Laban ng Demokratikong Pilipino", "LDP", "Laban ng Demokratikong Pilipino", null, "#002868"],
  ["navoteno", "Partido Navoteño", "PN", "Partido Navoteño", null, "#568203"],
  ["pdp", "Partido Demokratiko Pilipino-Lakas ng Bayan", "PDP–Laban", "PDP–Laban", null, "#FFD700"],
  ["akbayan", "Akbayan Citizens' Action Party", "Akbayan", "Akbayan", null, "#FE0000"],
  ["knp", "Katipunan ng Nagkakaisang Pilipino", "KANP", "Katipunan ng Nagkakaisang Pilipino", null, "#E50A4D"],
  ["pmp", "Pwersa ng Masang Pilipino", "PMP", "Pwersa ng Masang Pilipino", null, "#FE7E00"],
  ["aksyon", "Aksyon Demokratiko", "Aksyon", "Aksyon Demokratiko", null, "#023AA9"],
  ["prp", "People's Reform Party", "PRP", "People's Reform Party", null, "#EB312D"],
  ["uspp", "Unang Sigaw Partido ng Pagbabago", "USPP", "Unang Sigaw", null, "#000084"],
  ["una", "United Nationalist Alliance", "UNA", "United Nationalist Alliance", null, "#FE4D00"],
  ["unega", "United Negros Alliance", "UNegA", "United Negros Alliance", null, "#043927"],
  ["onecapiz", "One Capiz", "1Capiz", "One Capiz", null, "#022F89"],
  ["reformph", "Reform PH", "Reform PH", "Reform PH", null, "#800000"],
  ["fourps", "4Ps Partylist", "4Ps", "4Ps Partylist", null, "#002E8D"],
  ["tingog", "Tingog Party List", "Tingog", "Tingog Party List", null, "#2E3A86"],
  ["actcis", "Anti-Crime and Terrorism Community Involvement and Support Inc.", "ACT-CIS", "ACT-CIS", null, "#791011"],
  ["akobicol", "Ako Bicol", "AKB", "Ako Bicol", null, "#F9F301"],
  ["akay", "Akay National Political Party", "Akay", null, null, "#FD0003"],
  ["dpp", "Democratic Party of the Philippines", "DPP", "Democratic Party of the Philippines", null, "#0054A5"],
  ["pdsp", "Partido Demokratiko Sosyalista ng Pilipinas", "PDSP", "Partido Demokratiko Sosyalista ng Pilipinas", null, "#FD0101"],
  ["plm", "Partido Lakas ng Masa", "PLM", "Partido Lakas ng Masa", null, "#BE2D32"],
  ["polphil", "The People's Progressive Humanist Liberal Party", "PolPHIL", null, null, "#3A80B1"],
  ["promdi", "Progressive Movement for the Devolution of Initiatives", "PROMDI", "PROMDI", null, "#000000"]
]);
P["PH-14"] = P["PH-14"] || { inherit: true, parties: [] };
add("PH-14", [
  ["bfp", "Bangsamoro Federalist Party", "BFP", "Bangsamoro Federalist Party", null, "#223C75"],
  ["ubjp", "United Bangsamoro Justice Party", "UBJP", "United Bangsamoro Justice Party", null, "#026701"],
  ["bgc", "BARMM Grand Coalition", "BGC", "BARMM Grand Coalition", null, "#0E0F3D"],
  ["siap", "Serbisyong Inklusibo–Alyansang Progresibo", "SIAP", "Serbisyong Inklusibo–Alyansang Progresibo", null, "#FEA100"],
  ["pbp", "Progresibong Bangsamoro Party", "PBP", "Progresibong Bangsamoro Party", null, "#2C3093"],
  ["rdp", "Raayat Democratic Party", "RDP", "Raayat Democratic Party", null, "#E5342C"],
  ["aimd", "Al-Ittihad Mindanawe Darussalam–Ungaya Ku Kawagibu Bangsamoro", "AIMD–UKKB", null, null, "#FD0005"],
  ["bpp", "Bangsamoro Peoples Party", "BPP", "Bangsamoro Peoples Party", null, "#024481"],
  ["bapa", "Bangsamoro Party", "BaPa", "Bangsamoro Party", null, "#FE0000"],
  ["best", "Bangsamoro Empowerment and Social Transformation Party", "BEST", "BEST Party (Bangsamoro)", null, "#F1BB4F"],
  ["mahardika", "Mahardika Party", "Mahardika", "Mahardika Party", null, "#E94032"],
  ["abot", "Alliance of Bangsamoro Tri-Peoples Party", "ABoT", "Alliance of Bangsamoro Tri-Peoples Party", null, "#5BA5D3"],
  ["pcmp", "Mushawara Party", "PCMP", "Mushawara Party", null, "#174B18"],
  ["isama", "ISAMA Party", "ISAMA", "ISAMA Party", null, "#FFF700"],
  ["bangon", "Partido Bangon Bangsamoro", "PBB", "Partido Bangon Bangsamoro", null, "#1398F8"],
  ["csp", "Christians Settler for Peace", "CSP", "Christians Settler for Peace", null, "#30A7DB"]
]);
P["MY"] = P["MY"] || [];
add("MY", [
  ["dap", "Democratic Action Party", "DAP", "Democratic Action Party", null, "#E21118"],
  ["pas", "Malaysian Islamic Party", "PAS", "Malaysian Islamic Party", null, "#008800"],
  ["pkr", "People's Justice Party", "PKR", "People's Justice Party (Malaysia)", null, "#00ADEF"],
  ["umno", "United Malays National Organisation", "UMNO", "UMNO", null, "#C00000"],
  ["bersatu", "Malaysian United Indigenous Party", "Bersatu", "Malaysian United Indigenous Party", null, "#E20010"],
  ["amanah", "National Trust Party", "Amanah", "National Trust Party (Malaysia)", null, "#F7921F"],
  ["pvn", "National Vision Party", "NVP", "National Vision Party (Malaysia)", null, "#122047"],
  ["warisan", "Heritage Party", "Warisan", "Heritage Party (Malaysia)", null, "#52D0FC"],
  ["mca", "Malaysian Chinese Association", "MCA", "Malaysian Chinese Association", null, "#102A7E"],
  ["pbm", "Parti Bangsa Malaysia", "PBM", "Parti Bangsa Malaysia", null, "#6129AA"],
  ["muda", "Malaysian United Democratic Alliance", "MUDA", "Malaysian United Democratic Alliance", null, "#000000"],
  ["gerakan", "Parti Gerakan Rakyat Malaysia", "Gerakan", "Parti Gerakan Rakyat Malaysia", null, "#EC313A"],
  ["kimma", "Malaysian Indian Muslim Congress", "KIMMA", "Malaysian Indian Muslim Congress", null, "#FFF200"],
  ["mmsp", "Malaysia Makkal Sakti Party", "MMSP", "Malaysia Makkal Sakti Party", null, "#FDF11F"],
  ["ipf", "All Malaysia Indian Progressive Front", "IPF", "All Malaysian Indian Progressive Front", null, "#D7242A"],
  ["pcm", "Love Malaysia", "PCM", "Love Malaysia Party", null, "#DAE2EA"],
  ["pejuang", "Homeland Fighter's Party", "Pejuang", "Homeland Fighter's Party", null, "#00678A"],
  ["putra", "Malaysian Mighty Bumiputera Party", "Putra", "Parti Bumiputera Perkasa Malaysia", null, "#FFFF00"],
  ["berjasa", "Pan-Malaysian Islamic Front", "Berjasa", "Pan-Malaysian Islamic Front", null, "#730947"],
  ["iman", "Indian Muslim Alliance National Party", "IMAN", null, null, "#EB2023"],
  ["prm", "Parti Rakyat Malaysia", "PRM", "Parti Rakyat Malaysia", null, "#CA2126"],
  ["psm", "Socialist Party of Malaysia", "PSM", "Socialist Party of Malaysia", null, "#921A1C"]
]);
P["MY-13"] = P["MY-13"] || { inherit: true, parties: [] };
add("MY-13", [
  ["pbb", "Parti Pesaka Bumiputera Bersatu", "PBB", "Parti Pesaka Bumiputera Bersatu", null, "#FFEC00"],
  ["supp", "Sarawak United Peoples' Party", "SUPP", "Sarawak United Peoples' Party", null, "#FFFF00"],
  ["prs", "Sarawak Peoples' Party", "PRS", "Sarawak Peoples' Party", null, "#146D4F"],
  ["pdp", "Progressive Democratic Party", "PDP", "Progressive Democratic Party (Malaysia)", null, "#28156E"],
  ["pbdsb", "Parti Bansa Dayak Sarawak", "PBDS", "Parti Bansa Dayak Sarawak", null, "#000099"],
  ["pbk", "Parti Bumi Kenyalang", "PBK", "Parti Bumi Kenyalang", null, "#FFCB05"]
]);
P["MY-12"] = P["MY-12"] || { inherit: true, parties: [] };
add("MY-12", [
  ["grs", "Sabah People's Ideas Party", "GRS", "Parti Gagasan Rakyat Sabah", null, "#EC2029"],
  ["pbs", "United Sabah Party", "PBS", "United Sabah Party", null, "#ADD8E6"],
  ["umno", "United Malays National Organisation of Sabah", "UMNO", "UMNO", null, "#C00000"],
  ["upko", "United Progressive Kinabalu Organisation", "UPKO", "United Progressive Kinabalu Organisation", null, "#ABCDFF"],
  ["star", "Homeland Solidarity Party", "STAR", "Homeland Solidarity Party", null, "#0094DA"],
  ["ldp", "Liberal Democratic Party", "LDP", "Liberal Democratic Party (Malaysia)", null, "#FF6600"],
  ["pbrs", "United Sabah People's Party", "PBRS", "United Sabah People's Party", null, "#FEFF01"],
  ["kdm", "Social Democratic Harmony Party", "KDM", "Social Democratic Harmony Party", null, "#F6787F"],
  ["usno", "United Sabah National Organisation (New)", "USNO Baru", "United Sabah National Organisation (New)", null, "#167112"],
  ["pcs", "Love Sabah Party", "PCS", "Love Sabah Party", null, "#DD231B"],
  ["phrs", "Sabah People's Hope Party", "PHRS", "Sabah People's Hope Party", null, "#6F91BE"]
]);
Object.assign(window.PARTY_LISTS, {
  "PH": "List of political parties in the Philippines",
  "MY": "List of political parties in Malaysia"
});

// ---- 14 Dec (2): Nepal, Madhesh, Deep South, Myanmar and its states, NSCN, Pakistan's provinces ----
P["TH-DS"] = P["TH-DS"] || { inherit: true, parties: [] };
add("TH-DS", [
  ["prachachat", "Prachachat Party", "PCC", "Prachachat Party", null, "#A56F06"]
]);
P["NP-P2"] = P["NP-P2"] || { inherit: true, parties: [] };
add("NP-P2", [
  ["pspn", "People's Socialist Party, Nepal", "PSP-N", "People's Socialist Party, Nepal (2020)", null, "#FF4500"],
  ["janamat", "Janamat Party", "JP", "Janamat Party", null, "#FF0080"],
  ["lspn", "Loktantrik Samajwadi Party, Nepal", "LSPN", "Loktantrik Samajwadi Party, Nepal", null, "#0F8D44"],
  ["nfsp", "Nepal Federal Socialist Party", "NFSP", "Nepal Federal Socialist Party", null, "#CB0101"]
]);
P["NP"] = P["NP"] || [];
add("NP", [
  ["ujyaalo", "Ujyaalo Nepal Party", "UNP", "Ujyaalo Nepal Party", null, "#007037"],
  ["cpnm", "Communist Party of Nepal (Maoist)", "CPN (Maoist)", "Communist Party of Nepal (Maoist) (2025)", null, "#F54786"]
]);
P["MM"] = P["MM"] || [];
add("MM", [
  ["pdf", "People's Defence Force", "PDF", "People's Defence Force (Myanmar)", null, "#FE0000"],
  ["fua", "Federal Union Army", "FUA", "Federal Union Army", null, "#2A166F"],
  ["absdf", "All Burma Students' Democratic Front", "ABSDF", "All Burma Students' Democratic Front", null, "#EC1B23"],
  ["bpla", "Bamar People's Liberation Army", "BPLA", "Bamar People's Liberation Army", null, "#CE151A"],
  ["cpb", "Communist Party of Burma", "CPB", "Communist Party of Burma", null, "#CC232A"],
  ["saf", "Student Armed Force", "SAF", "Student Armed Force", null, "#ED1B24"]
]);
P["MM-14"] = P["MM-14"] || { inherit: true, parties: [] };
add("MM-14", [
  ["cdf", "Chinland Defence Force", "CDF", "Chinland Defense Force", null, "#299C3A"],
  ["cndf", "Chin National Defence Force", "CNDF", "Chin National Defence Force", null, "#EC1D25"],
  ["zro", "Zomi Revolutionary Organisation", "ZRO", "Zomi Revolutionary Army", null, "#FFF300"]
]);
P["MM-12"] = P["MM-12"] || { inherit: true, parties: [] };
add("MM-12", [
  ["kndf", "Karenni Nationalities Defence Force", "KNDF", "Karenni Nationalities Defence Force", null, "#000000"],
  ["knpp", "Karenni National Progressive Party", "KNPP", "Karenni National Progressive Party", null, "#1A3B85"]
]);
P["MM-11"] = P["MM-11"] || { inherit: true, parties: [] };
add("MM-11", [
  ["kio", "Kachin Independence Organisation", "KIO", "Kachin Independence Organisation", null, "#0600EB"],
  ["ula", "United League of Arakan", "ULA", "United League of Arakan", null, "#EC201C"]
]);
P["MM-17"] = P["MM-17"] || { inherit: true, parties: [] };
add("MM-17", [
  ["mntjp", "Myanmar National Truth and Justice Party", "MNTJP", "Myanmar National Truth and Justice Party", null, "#FF1010"],
  ["pslf", "Palaung State Liberation Front", "PSLF", "Palaung State Liberation Front", null, "#39813F"],
  ["sspp", "Shan State Progressive Party", "SSPP", "Shan State Army (SSPP)", null, "#008444"],
  ["pnla", "Pa-O National Liberation Army", "PNLA", "Pa-O National Liberation Army", null, "#EC2224"],
  ["rcss", "Restoration Council of Shan State", "RCSS", "Restoration Council of Shan State", null, "#DB0000"],
  ["pno", "Pa-O National Organisation", "PNO", "Pa-O National Organisation", null, "#28166F"],
  ["sna", "Shanni Nationalities Army", "SNA", "Shanni Nationalities Army", null, "#FCFFFD"],
  ["sndp", "Shan and Nationalities Democratic Party", "SNDP", "Shan and Nationalities Democratic Party", null, "#68EA10"],
  ["tndp", "Tai-Leng Nationalities Development Party", "TNDP", "Tai-Leng Nationalities Development Party", null, "#CE000C"]
]);
P["MM-13"] = P["MM-13"] || { inherit: true, parties: [] };
add("MM-13", [
  ["anc", "Arakan National Council", "ANC", "Arakan National Council", null, "#EB1C24"],
  ["knu", "Karen National Union", "KNU", "Karen National Union", null, "#1A3B85"],
  ["knplf", "Karenni National People's Liberation Front", "KNPLF", "Karenni National People's Liberation Front", null, "#DA251D"],
  ["psdp", "Phalon-Sawaw Democratic Party", "PSDP", "Phalon-Sawaw Democratic Party", null, "#0000FF"]
]);
P["MM-15"] = P["MM-15"] || { inherit: true, parties: [] };
add("MM-15", [
  ["nmsp", "New Mon State Party", "NMSP", "New Mon State Party", null, "#DB241C"],
  ["mup", "Mon Unity Party", "MUP", "Mon Unity Party", null, "#C13A31"]
]);
P["IN-NL"] = P["IN-NL"] || { inherit: true, parties: [] };
add("IN-NL", [
  ["nscn", "National Socialist Council of Nagaland", "NSCN", "National Socialist Council of Nagaland", null, "#74C6F1"]
]);
P["IN-MN"] = P["IN-MN"] || { inherit: true, parties: [] };
add("IN-MN", [
  ["nscn", "National Socialist Council of Nagaland", "NSCN", "National Socialist Council of Nagaland", null, "#74C6F1"]
]);
P["IN-AS"] = P["IN-AS"] || { inherit: true, parties: [] };
add("IN-AS", [
  ["nscn", "National Socialist Council of Nagaland", "NSCN", "National Socialist Council of Nagaland", null, "#74C6F1"]
]);
P["IN-AR"] = P["IN-AR"] || { inherit: true, parties: [] };
add("IN-AR", [
  ["nscn", "National Socialist Council of Nagaland", "NSCN", "National Socialist Council of Nagaland", null, "#74C6F1"]
]);
P["MM-16"] = P["MM-16"] || { inherit: true, parties: [] };
add("MM-16", [
  ["arsa", "Arakan Rohingya Salvation Army", "ARSA", "Arakan Rohingya Salvation Army", null, "#03A64E"],
  ["rso", "Rohingya Solidarity Organisation", "RSO", "Rohingya Solidarity Organisation", null, "#28166F"],
  ["afp", "Arakan Front Party", "AFP", "Arakan Front Party", null, "#FE0000"]
]);
P["MM-WA"] = P["MM-WA"] || { inherit: true, parties: [] };
add("MM-WA", [
  ["uwsp", "United Wa State Party", "UWSP", "United Wa State Party", null, "#DA251C"],
  ["wnup", "Wa National Unity Party", "WNUP", "Wa National Unity Party", null, "#0189C3"]
]);
P["PK-BA"] = P["PK-BA"] || { inherit: true, parties: [] };
add("PK-BA", [
  ["bap", "Balochistan Awami Party", "BAP", "Balochistan Awami Party", null, "#006537"],
  ["hdt", "Haq Do Tehreek Balochistan", "HDT", "Haq Do Tehreek Balochistan", null, "#0042D6"],
  ["np", "National Party", "NP", "National Party (Pakistan)", null, "#DB2517"],
  ["bnpm", "Balochistan National Party – Mengal", "BNP-M", "Balochistan National Party – Mengal", null, "#F2E31C"],
  ["bnpa", "Balochistan National Party – Awami", "BNP-A", "Balochistan National Party – Awami", null, "#F0FF44"],
  ["pkmap", "Pashtunkhwa Milli Awami Party", "PkMAP", "Pashtunkhwa Milli Awami Party", null, "#FF4500"],
  ["hdp", "Hazara Democratic Party", "HDP", "Hazara Democratic Party", null, "#FFE500"],
  ["jwp", "Jamhoori Wattan Party", "JWP", "Jamhoori Wattan Party", null, "#F08080"],
  ["pnap", "Pashtunkhwa National Awami Party", "PNAP", "Pashtunkhwa National Awami Party", null, "#EC2D25"]
]);
P["PK-SD"] = P["PK-SD"] || { inherit: true, parties: [] };
add("PK-SD", [
  ["mqmp", "Muttahida Qaumi Movement – Pakistan", "MQM-P", "Muttahida Qaumi Movement – Pakistan", null, "#F40002"]
]);
P["PK-JK"] = P["PK-JK"] || { inherit: true, parties: [] };
add("PK-JK", [
  ["jkadb", "Jammu and Kashmir Awami Dast-o-Bazu", "JKADB", "Jammu and Kashmir Awami Dast-o-Bazu", null, "#02A650"],
  ["mc", "All Jammu and Kashmir Muslim Conference", "MC", "All Jammu and Kashmir Muslim Conference", null, "#009241"],
  ["jkpp", "Jammu Kashmir Peoples Party", "JKPP", "Jammu Kashmir Peoples Party", null, "#1D9942"]
]);
P["PK-GB"] = P["PK-GB"] || { inherit: true, parties: [] };
add("PK-GB", [
  ["mwm", "Majlis Wahdat-e-Muslimeen", "MWM", "Majlis Wahdat-e-Muslimeen", null, "#18BC65"]
]);

// ---- 15 Dec: Vooruit CVN, Volt Poland, Valencia, Indian states, Awami League ----
add("NL", [
  ["vooruitcvn", "Vooruit CVN", "Vooruit", "nl:Vooruit CVN", null, "#149994"]
]);
add("PL", [
  ["volt", "Volt Poland", "Volt", "Volt Poland", "Greens/EFA", "#502379"]
]);
P["ES-VC"] = P["ES-VC"] || { inherit: true, parties: [] };
add("ES-VC", [
  ["compromis", "Més–Compromís", "Més", "Més–Compromís", "Greens/EFA", "#F15A34"],
  ["ipv", "Valencian People's Initiative", "IdPV", "Valencian People's Initiative", "Greens/EFA", "#AF233D"],
  ["verdspv", "Greens Equo of the Valencian Country", "VerdsEquo", "Greens Equo of the Valencian Country", "Greens/EFA", "#38A02C"],
  ["erpv", "Republican Left of the Valencian Country", "ERPV", "Republican Left of the Valencian Country", "Greens/EFA", "#FFB232"]
]);
P["IN-KL"] = P["IN-KL"] || { inherit: true, parties: [] };
add("IN-KL", [
  ["iuml", "Indian Union Muslim League", "IUML", "Indian Union Muslim League", null, "#3FC98D"],
  ["kcm", "Kerala Congress (M)", "KC(M)", "Kerala Congress (M)", null, "#ED0E0E"],
  ["rspi", "Revolutionary Socialist Party", "RSP", "Revolutionary Socialist Party (India)", null, "#ED1B24"]
]);
P["IN-AP"] = P["IN-AP"] || { inherit: true, parties: [] };
add("IN-AP", [
  ["janasena", "Jana Sena Party", "JSP", "Janasena Party", null, "#E8232A"]
]);
P["IN-TN"] = P["IN-TN"] || { inherit: true, parties: [] };
add("IN-TN", [
  ["ntk", "Naam Tamilar Katchi", "NTK", "Naam Tamilar Katchi", null, "#ED1B24"]
]);
P["IN-MH"] = P["IN-MH"] || { inherit: true, parties: [] };
add("IN-MH", [
  ["mns", "Maharashtra Navnirman Sena", "MNS", "Maharashtra Navnirman Sena", null, "#612201"]
]);
P["IN-AS"] = P["IN-AS"] || { inherit: true, parties: [] };
add("IN-AS", [
  ["uppl", "United People's Party Liberal", "UPPL", "United People's Party Liberal", null, "#FAED09"]
]);
add("BD", [
  ["al", "Bangladesh Awami League", "AL", "Awami League", null, "#006A4E"]
]);

// ---- 15 Dec (2): regional socialist parties take the PSOE's place ----
P["ES-NC"].exclude = (P["ES-NC"].exclude || []).concat("psoe");
add("ES-NC", [["psn", "Socialist Party of Navarre", "PSN-PSOE", "Socialist Party of Navarre", "S&D", "#E31B1F"]]);
P["ES-AN"].exclude = (P["ES-AN"].exclude || []).concat("psoe");
add("ES-AN", [["psoea", "Spanish Socialist Workers' Party of Andalusia", "PSOE-A", "Spanish Socialist Workers' Party of Andalusia", "S&D", "#D60812"]]);
P["ES-GA"].exclude = (P["ES-GA"].exclude || []).concat("psoe");
add("ES-GA", [["psdeg", "Socialists' Party of Galicia", "PSdeG-PSOE", "Socialists' Party of Galicia", "S&D", "#E30613"]]);
P["ES-VC"].exclude = (P["ES-VC"].exclude || []).concat("psoe");
add("ES-VC", [["pspv", "Socialist Party of the Valencian Country", "PSPV-PSOE", "Socialist Party of the Valencian Country", "S&D", "#EE1C25"]]);
