export interface WorldCountryInfo {
  id: string;
  tabLabel: string;
  name: string;
  subtitle: string;
  region: string;
  capital: string;
  ianaTimezone: string;
  totalTimezones: string;
  timezoneSummary: string;
  facts: string[];
}

export const WORLD_COUNTRIES: WorldCountryInfo[] = [
  {
    id: 'china',
    tabLabel: '01 • China',
    name: 'China',
    subtitle: "People's Republic of China",
    region: 'East Asia',
    capital: 'Beijing',
    ianaTimezone: 'Asia/Shanghai',
    totalTimezones: '1 Official Timezone',
    timezoneSummary: 'All of mainland China follows Beijing Time (UTC+8), even though the country spans five geographical zones.',
    facts: [
      'Home to the Great Wall, stretching over 21,000 km across northern mountains and deserts.',
      'Mandarin Chinese uses one of the oldest continuously written character systems in the world.',
      'Beijing hosts historic imperial landmarks like the Forbidden City alongside ultra-modern rail networks.',
    ],
  },
  {
    id: 'america',
    tabLabel: '02 • America',
    name: 'America',
    subtitle: 'United States of America',
    region: 'North America',
    capital: 'Washington, D.C.',
    ianaTimezone: 'America/New_York',
    totalTimezones: '6 Main Zones (9 incl. Territories)',
    timezoneSummary: 'Covers Eastern, Central, Mountain, Pacific, Alaska, and Hawaii-Aleutian zones, plus island territories.',
    facts: [
      'Washington, D.C. is a federal district rather than a state, built along the Potomac River.',
      'The Smithsonian Institution in the capital operates the largest museum and research complex on Earth.',
      'The United States spans vastly varied landscapes from Alaskan glaciers to Pacific redwood coasts.',
    ],
  },
  {
    id: 'russia',
    tabLabel: '03 • Russia',
    name: 'Russia',
    subtitle: 'Russian Federation',
    region: 'Eurasia',
    capital: 'Moscow',
    ianaTimezone: 'Europe/Moscow',
    totalTimezones: '11 Timezones',
    timezoneSummary: 'Spans 11 contiguous zones from Kaliningrad (UTC+2) to Kamchatka (UTC+12)—the most of any country.',
    facts: [
      'It is the largest country in the world by land area, stretching across eleven timezones.',
      'The Trans-Siberian Railway runs 9,289 km from Moscow to Vladivostok, crossing eight timezones.',
      'Lake Baikal in Siberia holds roughly one-fifth of the planet’s unfrozen surface fresh water.',
    ],
  },
  {
    id: 'ireland',
    tabLabel: '04 • Ireland',
    name: 'Ireland',
    subtitle: 'Republic of Ireland',
    region: 'Western Europe',
    capital: 'Dublin',
    ianaTimezone: 'Europe/Dublin',
    totalTimezones: '1 Timezone',
    timezoneSummary: 'Follows Greenwich Mean Time (UTC+0) in winter and Irish Standard Time (UTC+1) in summer.',
    facts: [
      'Known as the Emerald Isle for its lush green countryside, dramatic sea cliffs, and rolling hills.',
      'Dublin’s Trinity College Library preserves the famous 9th-century illuminated manuscript, the Book of Kells.',
      'Irish literature has produced four Nobel Prize winners, including W.B. Yeats and Seamus Heaney.',
    ],
  },
  {
    id: 'switzerland',
    tabLabel: '05 • Switzerland',
    name: 'Switzerland',
    subtitle: 'Swiss Confederation',
    region: 'Central Europe',
    capital: 'Bern',
    ianaTimezone: 'Europe/Zurich',
    totalTimezones: '1 Timezone',
    timezoneSummary: 'Uses Central European Time (UTC+1) and Central European Summer Time (UTC+2).',
    facts: [
      'Bern serves as the de facto federal capital and features a UNESCO-listed medieval Old Town.',
      'Switzerland recognizes four national languages: German, French, Italian, and Romansh.',
      'Renowned worldwide for precision watchmaking, Alpine rail tunnels, and scenic mountain peaks.',
    ],
  },
  {
    id: 'germany',
    tabLabel: '06 • Germany',
    name: 'Germany',
    subtitle: 'Federal Republic of Germany',
    region: 'Central Europe',
    capital: 'Berlin',
    ianaTimezone: 'Europe/Berlin',
    totalTimezones: '1 Timezone',
    timezoneSummary: 'Operates on Central European Time (UTC+1) and shifts to UTC+2 during daylight saving.',
    facts: [
      'Berlin is celebrated for its historic architecture, Museum Island, and thriving engineering culture.',
      'Johannes Gutenberg invented the movable-type printing press in Mainz around 1440.',
      'Germany is home to more than 20,000 castles and palaces scattered across 16 federal states.',
    ],
  },
  {
    id: 'greece',
    tabLabel: '07 • Greece',
    name: 'Greece',
    subtitle: 'Hellenic Republic',
    region: 'Southern Europe',
    capital: 'Athens',
    ianaTimezone: 'Europe/Athens',
    totalTimezones: '1 Timezone',
    timezoneSummary: 'Observes Eastern European Time (UTC+2) in winter and Eastern European Summer Time (UTC+3).',
    facts: [
      'Athens has been continuously inhabited for over 3,400 years and is crowned by the Parthenon.',
      'Greece includes around 6,000 islands and islets scattered across the Aegean and Ionian seas.',
      'Ancient Greece laid foundational traditions in philosophy, geometry, theatre, and the Olympic Games.',
    ],
  },
  {
    id: 'romania',
    tabLabel: '08 • Romania',
    name: 'Romania',
    subtitle: 'Romania',
    region: 'Eastern Europe',
    capital: 'Bucharest',
    ianaTimezone: 'Europe/Bucharest',
    totalTimezones: '1 Timezone',
    timezoneSummary: 'Follows Eastern European Time (UTC+2) and Eastern European Summer Time (UTC+3).',
    facts: [
      'Bucharest earned the nickname "Little Paris" for its Belle Époque boulevards and Triumphal Arch.',
      'Romania safeguards Europe’s largest intact Carpathian forests and the biodiverse Danube Delta.',
      'Transylvania’s fortified medieval towns like Sighișoara and Brașov preserve centuries-old cobblestone streets.',
    ],
  },
];
