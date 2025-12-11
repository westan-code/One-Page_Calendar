import React from 'react';

// Configuration constants
const TOTAL_ROWS = 7;
const NUMBER_COLS = 5;
const DAY_COLS = 7;
const TOTAL_COLS = NUMBER_COLS + DAY_COLS;
const MAX_NUMBER = 31;

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const MONTH_ABBREVS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

// Event Data Types
interface EventData {
  country?: string;
  code?: string; // ISO 3166-1 alpha-2 code for flag
  type: 'Independence' | 'UN';
  title: string;
}

// Database of Events (MonthIndex-Day)
// MonthIndex is 0-11
const EVENTS_DB: Record<string, EventData[]> = {
  // January (0)
  "0-1": [
    { country: "Haiti", code: "ht", type: "Independence", title: "Independence Day" },
    { country: "Sudan", code: "sd", type: "Independence", title: "Independence Day" }
  ],
  "0-4": [
    { country: "Myanmar", code: "mm", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "World Braille Day" }
  ],
  "0-24": [{ type: "UN", title: "Intl. Day of Education" }],
  "0-26": [
    { country: "India", code: "in", type: "Independence", title: "Republic Day" }, 
    { country: "Australia", code: "au", type: "Independence", title: "Australia Day" },
    { type: "UN", title: "Intl. Day of Clean Energy" }
  ],
  "0-27": [{ type: "UN", title: "Intl. Holocaust Remembrance Day" }],
  "0-30": [{ type: "UN", title: "World Neglected Tropical Diseases Day" }],
  "0-31": [{ country: "Nauru", code: "nr", type: "Independence", title: "Independence Day" }],

  // February (1)
  "1-2": [{ type: "UN", title: "World Wetlands Day" }],
  "1-4": [
    { country: "Sri Lanka", code: "lk", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "World Cancer Day" },
    { type: "UN", title: "Intl. Day of Human Fraternity" }
  ],
  "1-6": [{ type: "UN", title: "Intl. Day of Zero Tolerance for FGM" }],
  "1-7": [{ country: "Grenada", code: "gd", type: "Independence", title: "Independence Day" }],
  "1-10": [{ type: "UN", title: "World Pulses Day" }],
  "1-11": [{ type: "UN", title: "Intl. Day of Women and Girls in Science" }],
  "1-13": [{ type: "UN", title: "World Radio Day" }],
  "1-16": [{ country: "Lithuania", code: "lt", type: "Independence", title: "State Restoration Day" }],
  "1-17": [{ type: "UN", title: "Global Tourism Resilience Day" }],
  "1-20": [{ type: "UN", title: "World Day of Social Justice" }],
  "1-21": [{ type: "UN", title: "Intl. Mother Language Day" }],
  "1-24": [{ country: "Estonia", code: "ee", type: "Independence", title: "Independence Day" }],
  "1-27": [{ country: "Dominican Republic", code: "do", type: "Independence", title: "Independence Day" }],

  // March (2)
  "2-1": [
    { type: "UN", title: "Zero Discrimination Day" },
    { type: "UN", title: "World Seagrass Day" }
  ],
  "2-3": [
    { country: "Bulgaria", code: "bg", type: "Independence", title: "Liberation Day" },
    { type: "UN", title: "World Wildlife Day" }
  ],
  "2-5": [{ type: "UN", title: "Intl. Day for Disarmament Awareness" }],
  "2-6": [{ country: "Ghana", code: "gh", type: "Independence", title: "Independence Day" }],
  "2-8": [{ type: "UN", title: "Intl. Women's Day" }],
  "2-10": [{ type: "UN", title: "Intl. Day of Women Judges" }],
  "2-14": [{ type: "UN", title: "Intl. Day of Mathematics" }],
  "2-15": [{ type: "UN", title: "Intl. Day to Combat Islamophobia" }],
  "2-20": [
    { country: "Tunisia", code: "tn", type: "Independence", title: "Independence Day" }, 
    { type: "UN", title: "Intl. Day of Happiness" },
    { type: "UN", title: "French Language Day" }
  ],
  "2-21": [
    { country: "Namibia", code: "na", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day for Elimination of Racial Discrimination" },
    { type: "UN", title: "World Poetry Day" },
    { type: "UN", title: "World Down Syndrome Day" },
    { type: "UN", title: "Intl. Day of Forests" },
    { type: "UN", title: "Intl. Day of Nowruz" }
  ],
  "2-22": [{ type: "UN", title: "World Water Day" }],
  "2-23": [{ type: "UN", title: "World Meteorological Day" }],
  "2-24": [
    { type: "UN", title: "World Tuberculosis Day" },
    { type: "UN", title: "Intl. Day for Right to Truth (Human Rights)" }
  ],
  "2-25": [
    { country: "Greece", code: "gr", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day of Remembrance of Victims of Slavery" }
  ],
  "2-26": [{ country: "Bangladesh", code: "bd", type: "Independence", title: "Independence Day" }],
  "2-30": [{ type: "UN", title: "Intl. Day of Zero Waste" }],

  // April (3)
  "3-2": [{ type: "UN", title: "World Autism Awareness Day" }],
  "3-4": [
    { country: "Senegal", code: "sn", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day for Mine Awareness" }
  ],
  "3-5": [{ type: "UN", title: "Intl. Day of Conscience" }],
  "3-6": [{ type: "UN", title: "Intl. Day of Sport for Development and Peace" }],
  "3-7": [{ type: "UN", title: "World Health Day" }],
  "3-12": [{ type: "UN", title: "Intl. Day of Human Space Flight" }],
  "3-14": [{ type: "UN", title: "World Chagas Disease Day" }],
  "3-17": [{ country: "Syria", code: "sy", type: "Independence", title: "Evacuation Day" }],
  "3-18": [{ country: "Zimbabwe", code: "zw", type: "Independence", title: "Independence Day" }],
  "3-20": [{ type: "UN", title: "Chinese Language Day" }],
  "3-21": [{ type: "UN", title: "World Creativity and Innovation Day" }],
  "3-22": [{ type: "UN", title: "Intl. Mother Earth Day" }],
  "3-23": [
    { type: "UN", title: "World Book and Copyright Day" },
    { type: "UN", title: "English Language Day" },
    { type: "UN", title: "Spanish Language Day" }
  ],
  "3-24": [{ type: "UN", title: "Intl. Day of Multilateralism and Diplomacy" }],
  "3-25": [
    { type: "UN", title: "World Malaria Day" },
    { type: "UN", title: "Intl. Delegate’s Day" }
  ],
  "3-26": [
    { type: "UN", title: "Intl. Chernobyl Disaster Remembrance Day" },
    { type: "UN", title: "World Intellectual Property Day" }
  ],
  "3-27": [{ country: "South Africa", code: "za", type: "Independence", title: "Freedom Day" }],
  "3-28": [{ type: "UN", title: "World Day for Safety and Health at Work" }],
  "3-30": [{ type: "UN", title: "Intl. Jazz Day" }],

  // May (4)
  "4-2": [{ type: "UN", title: "World Tuna Day" }],
  "4-3": [{ type: "UN", title: "World Press Freedom Day" }],
  "4-5": [{ type: "UN", title: "World Portuguese Language Day" }],
  "4-10": [{ type: "UN", title: "Intl. Day of Argania" }],
  "4-12": [{ type: "UN", title: "Intl. Day of Plant Health" }],
  "4-14": [{ country: "Paraguay", code: "py", type: "Independence", title: "Independence Day" }], 
  "4-15": [{ type: "UN", title: "Intl. Day of Families" }],
  "4-16": [
    { type: "UN", title: "Intl. Day of Living Together in Peace" },
    { type: "UN", title: "Intl. Day of Light" }
  ],
  "4-17": [
    { country: "Norway", code: "no", type: "Independence", title: "Constitution Day" },
    { type: "UN", title: "World Telecommunication Day" }
  ],
  "4-20": [{ type: "UN", title: "World Bee Day" }],
  "4-21": [
    { type: "UN", title: "Intl. Tea Day" },
    { type: "UN", title: "World Day for Cultural Diversity" }
  ],
  "4-22": [{ type: "UN", title: "Intl. Day for Biological Diversity" }],
  "4-23": [{ type: "UN", title: "Intl. Day to End Obstetric Fistula" }],
  "4-25": [
    { country: "Jordan", code: "jo", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "World Football Day" }
  ],
  "4-26": [{ country: "Georgia", code: "ge", type: "Independence", title: "Independence Day" }],
  "4-29": [{ type: "UN", title: "Intl. Day of UN Peacekeepers" }],
  "4-31": [{ type: "UN", title: "World No Tobacco Day" }],

  // June (5)
  "5-1": [{ type: "UN", title: "Global Day of Parents" }],
  "5-3": [{ type: "UN", title: "World Bicycle Day" }],
  "5-4": [{ type: "UN", title: "Intl. Day of Innocent Children Victims of Aggression" }],
  "5-5": [{ type: "UN", title: "World Environment Day" }],
  "5-6": [{ type: "UN", title: "Russian Language Day" }],
  "5-7": [{ type: "UN", title: "World Food Safety Day" }],
  "5-8": [{ type: "UN", title: "World Oceans Day" }],
  "5-11": [{ type: "UN", title: "Intl. Day of Play" }],
  "5-12": [
    { country: "Philippines", code: "ph", type: "Independence", title: "Independence Day" }, 
    { country: "Russia", code: "ru", type: "Independence", title: "Russia Day" },
    { type: "UN", title: "World Day Against Child Labour" }
  ],
  "5-13": [{ type: "UN", title: "Intl. Albinism Awareness Day" }],
  "5-14": [{ type: "UN", title: "World Blood Donor Day" }],
  "5-15": [{ type: "UN", title: "World Elder Abuse Awareness Day" }],
  "5-16": [{ type: "UN", title: "Intl. Day of Family Remittances" }],
  "5-17": [
    { country: "Iceland", code: "is", type: "Independence", title: "National Day" },
    { type: "UN", title: "World Day to Combat Desertification" }
  ],
  "5-18": [{ type: "UN", title: "Sustainable Gastronomy Day" }],
  "5-19": [{ type: "UN", title: "Intl. Day for Elimination of Sexual Violence in Conflict" }],
  "5-20": [{ type: "UN", title: "World Refugee Day" }],
  "5-21": [
    { type: "UN", title: "Intl. Day of Yoga" },
    { type: "UN", title: "Intl. Day of Celebration of the Solstice" }
  ],
  "5-23": [
    { type: "UN", title: "UN Public Service Day" },
    { type: "UN", title: "Intl. Widows' Day" }
  ],
  "5-24": [{ type: "UN", title: "Intl. Day of Women in Diplomacy" }],
  "5-25": [{ type: "UN", title: "Day of the Seafarer" }],
  "5-26": [
    { country: "Madagascar", code: "mg", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day against Drug Abuse" },
    { type: "UN", title: "Intl. Day in Support of Victims of Torture" }
  ],
  "5-27": [{ type: "UN", title: "Micro-, Small and Medium-sized Enterprises Day" }],
  "5-29": [{ type: "UN", title: "Intl. Day of the Tropics" }],
  "5-30": [
    { country: "DR Congo", code: "cd", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Asteroid Day" },
    { type: "UN", title: "Intl. Day of Parliamentarism" }
  ],

  // July (6)
  "6-1": [
    { country: "Canada", code: "ca", type: "Independence", title: "Canada Day" }, 
    { country: "Burundi", code: "bi", type: "Independence", title: "Independence Day" }, 
    { country: "Rwanda", code: "rw", type: "Independence", title: "Independence Day" }
  ],
  "6-4": [{ country: "United States", code: "us", type: "Independence", title: "Independence Day" }],
  "6-5": [{ country: "Venezuela", code: "ve", type: "Independence", title: "Independence Day" }],
  "6-6": [{ type: "UN", title: "Intl. Day of Cooperatives" }],
  "6-7": [{ type: "UN", title: "World Kiswahili Language Day" }],
  "6-9": [
    { country: "Argentina", code: "ar", type: "Independence", title: "Independence Day" }, 
    { country: "South Sudan", code: "ss", type: "Independence", title: "Independence Day" }
  ],
  "6-11": [{ type: "UN", title: "World Population Day" }],
  "6-12": [{ type: "UN", title: "Intl. Day of Combating Sand and Dust Storms" }],
  "6-14": [{ country: "France", code: "fr", type: "Independence", title: "Bastille Day" }],
  "6-15": [{ type: "UN", title: "World Youth Skills Day" }],
  "6-18": [{ type: "UN", title: "Nelson Mandela Intl. Day" }],
  "6-20": [
    { country: "Colombia", code: "co", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Moon Day" },
    { type: "UN", title: "World Chess Day" }
  ],
  "6-21": [{ country: "Belgium", code: "be", type: "Independence", title: "National Day" }],
  "6-25": [{ type: "UN", title: "World Drowning Prevention Day" }],
  "6-28": [
    { country: "Peru", code: "pe", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "World Hepatitis Day" }
  ],
  "6-30": [
    { type: "UN", title: "Intl. Day of Friendship" },
    { type: "UN", title: "World Day against Trafficking in Persons" }
  ],

  // August (7)
  "7-1": [{ country: "Switzerland", code: "ch", type: "Independence", title: "National Day" }],
  "7-6": [
    { country: "Bolivia", code: "bo", type: "Independence", title: "Independence Day" }, 
    { country: "Jamaica", code: "jm", type: "Independence", title: "Independence Day" }
  ],
  "7-9": [
    { country: "Singapore", code: "sg", type: "Independence", title: "National Day" },
    { type: "UN", title: "Intl. Day of Indigenous Peoples" }
  ],
  "7-12": [{ type: "UN", title: "Intl. Youth Day" }],
  "7-14": [{ country: "Pakistan", code: "pk", type: "Independence", title: "Independence Day" }],
  "7-15": [{ country: "India", code: "in", type: "Independence", title: "Independence Day" }],
  "7-17": [{ country: "Indonesia", code: "id", type: "Independence", title: "Independence Day" }],
  "7-19": [{ type: "UN", title: "World Humanitarian Day" }],
  "7-21": [{ type: "UN", title: "Intl. Day of Remembrance of Victims of Terrorism" }],
  "7-22": [{ type: "UN", title: "Intl. Day Commemorating Victims of Violence Based on Religion" }],
  "7-23": [{ type: "UN", title: "Intl. Day for Remembrance of Slave Trade" }],
  "7-24": [{ country: "Ukraine", code: "ua", type: "Independence", title: "Independence Day" }],
  "7-29": [{ type: "UN", title: "Intl. Day against Nuclear Tests" }],
  "7-30": [{ type: "UN", title: "Intl. Day of Victims of Enforced Disappearances" }],
  "7-31": [
    { country: "Malaysia", code: "my", type: "Independence", title: "National Day" },
    { type: "UN", title: "Intl. Day for People of African Descent" }
  ],

  // September (8)
  "8-2": [{ country: "Vietnam", code: "vn", type: "Independence", title: "National Day" }],
  "8-5": [{ type: "UN", title: "Intl. Day of Charity" }],
  "8-7": [
    { country: "Brazil", code: "br", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day of Clean Air" },
    { type: "UN", title: "Intl. Day of Police Cooperation" }
  ],
  "8-8": [{ type: "UN", title: "Intl. Literacy Day" }],
  "8-9": [{ type: "UN", title: "Intl. Day to Protect Education from Attack" }],
  "8-12": [{ type: "UN", title: "UN Day for South-South Cooperation" }],
  "8-15": [{ type: "UN", title: "Intl. Day of Democracy" }],
  "8-16": [
    { country: "Mexico", code: "mx", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day for Interventional Cardiology" },
    { type: "UN", title: "Intl. Day for Preservation of Ozone Layer" }
  ],
  "8-17": [{ type: "UN", title: "World Patient Safety Day" }],
  "8-18": [
    { country: "Chile", code: "cl", type: "Independence", title: "National Day" },
    { type: "UN", title: "Intl. Equal Pay Day" }
  ],
  "8-21": [
    { country: "Malta", code: "mt", type: "Independence", title: "Independence Day" }, 
    { type: "UN", title: "Intl. Day of Peace" }
  ],
  "8-23": [{ type: "UN", title: "Intl. Day of Sign Languages" }],
  "8-26": [{ type: "UN", title: "Intl. Day for Elimination of Nuclear Weapons" }],
  "8-27": [{ type: "UN", title: "World Tourism Day" }],
  "8-28": [{ type: "UN", title: "Intl. Day for Universal Access to Information" }],
  "8-29": [{ type: "UN", title: "Intl. Day of Awareness of Food Loss" }],
  "8-30": [
    { country: "Botswana", code: "bw", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Translation Day" }
  ],

  // October (9)
  "9-1": [
    { country: "Nigeria", code: "ng", type: "Independence", title: "Independence Day" }, 
    { country: "China", code: "cn", type: "Independence", title: "National Day" }, 
    { country: "Cyprus", code: "cy", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day of Older Persons" }
  ],
  "9-2": [{ type: "UN", title: "Intl. Day of Non-Violence" }],
  "9-3": [{ country: "Germany", code: "de", type: "Independence", title: "Unity Day" }],
  "9-5": [{ type: "UN", title: "World Teachers’ Day" }],
  "9-7": [{ type: "UN", title: "World Cotton Day" }],
  "9-9": [{ type: "UN", title: "World Post Day" }],
  "9-10": [{ type: "UN", title: "World Mental Health Day" }],
  "9-11": [{ type: "UN", title: "Intl. Day of the Girl Child" }],
  "9-12": [{ country: "Spain", code: "es", type: "Independence", title: "National Day" }],
  "9-13": [{ type: "UN", title: "Intl. Day for Disaster Risk Reduction" }],
  "9-15": [{ type: "UN", title: "Intl. Day of Rural Women" }],
  "9-16": [{ type: "UN", title: "World Food Day" }],
  "9-17": [{ type: "UN", title: "Intl. Day for Eradication of Poverty" }],
  "9-24": [
    { country: "Zambia", code: "zm", type: "Independence", title: "Independence Day" }, 
    { type: "UN", title: "United Nations Day" },
    { type: "UN", title: "World Development Information Day" }
  ],
  "9-27": [{ type: "UN", title: "World Day for Audiovisual Heritage" }],
  "9-29": [
    { country: "Turkey", code: "tr", type: "Independence", title: "Republic Day" },
    { type: "UN", title: "Intl. Day of Care and Support" }
  ],
  "9-31": [{ type: "UN", title: "World Cities Day" }],

  // November (10)
  "10-2": [{ type: "UN", title: "Intl. Day to End Impunity for Crimes against Journalists" }],
  "10-3": [{ country: "Panama", code: "pa", type: "Independence", title: "Independence Day" }],
  "10-5": [{ type: "UN", title: "World Tsunami Awareness Day" }],
  "10-6": [{ type: "UN", title: "Intl. Day for Preventing Exploitation of Environment in War" }],
  "10-10": [{ type: "UN", title: "World Science Day for Peace and Development" }],
  "10-11": [
    { country: "Poland", code: "pl", type: "Independence", title: "Independence Day" }, 
    { country: "Angola", code: "ao", type: "Independence", title: "Independence Day" }
  ],
  "10-14": [{ type: "UN", title: "World Diabetes Day" }],
  "10-16": [{ type: "UN", title: "Intl. Day for Tolerance" }],
  "10-18": [{ type: "UN", title: "World Day for Prevention of Child Sexual Exploitation" }],
  "10-19": [{ type: "UN", title: "World Toilet Day" }],
  "10-20": [
    { type: "UN", title: "Africa Industrialization Day" },
    { type: "UN", title: "World Children's Day" }
  ],
  "10-21": [
    { type: "UN", title: "World Television Day" },
    { type: "UN", title: "World Philosophy Day" }
  ],
  "10-22": [{ country: "Lebanon", code: "lb", type: "Independence", title: "Independence Day" }],
  "10-25": [{ type: "UN", title: "Intl. Day for Elimination of Violence against Women" }],
  "10-26": [{ type: "UN", title: "World Sustainable Transport Day" }],
  "10-28": [{ country: "Albania", code: "al", type: "Independence", title: "Independence Day" }],
  "10-29": [{ type: "UN", title: "Intl. Day of Solidarity with Palestinian People" }],
  "10-30": [
    { country: "Barbados", code: "bb", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Day of Remembrance for all Victims of Chemical Warfare" }
  ],

  // December (11)
  "11-1": [{ type: "UN", title: "World AIDS Day" }],
  "11-2": [
    { country: "UAE", code: "ae", type: "Independence", title: "National Day" },
    { type: "UN", title: "Intl. Day for Abolition of Slavery" }
  ],
  "11-3": [{ type: "UN", title: "Intl. Day of Persons with Disabilities" }],
  "11-4": [{ type: "UN", title: "Intl. Day of Banks" }],
  "11-5": [
    { type: "UN", title: "Intl. Volunteer Day" },
    { type: "UN", title: "World Soil Day" }
  ],
  "11-6": [{ country: "Finland", code: "fi", type: "Independence", title: "Independence Day" }],
  "11-7": [{ type: "UN", title: "Intl. Civil Aviation Day" }],
  "11-9": [
    { type: "UN", title: "Intl. Day of Victims of Genocide" },
    { type: "UN", title: "Intl. Anti-Corruption Day" }
  ],
  "11-10": [{ type: "UN", title: "Human Rights Day" }],
  "11-11": [{ type: "UN", title: "Intl. Mountain Day" }],
  "11-12": [
    { country: "Kenya", code: "ke", type: "Independence", title: "Independence Day" },
    { type: "UN", title: "Intl. Day of Neutrality" },
    { type: "UN", title: "Intl. Universal Health Coverage Day" }
  ],
  "11-16": [{ country: "Kazakhstan", code: "kz", type: "Independence", title: "Independence Day" }],
  "11-18": [
    { country: "Qatar", code: "qa", type: "Independence", title: "National Day" },
    { type: "UN", title: "Intl. Migrants Day" },
    { type: "UN", title: "Arabic Language Day" }
  ],
  "11-20": [{ type: "UN", title: "Intl. Human Solidarity Day" }],
  "11-21": [{ type: "UN", title: "World Basketball Day" }],
  "11-24": [{ country: "Libya", code: "ly", type: "Independence", title: "Independence Day" }],
  "11-27": [{ type: "UN", title: "Intl. Day of Epidemic Preparedness" }]
};

interface CalendarGridProps {
  year: number;
  selectedMonth: number | null; // null means track system month
  selectedDay: number;
  onMonthSelect: (monthIndex: number) => void;
  onDaySelect: (day: number) => void;
  theme: 'minimal' | 'midnight' | 'nature';
}

export function CalendarGrid({ year, selectedMonth, selectedDay, onMonthSelect, onDaySelect, theme }: CalendarGridProps) {
  // System context
  const systemDate = new Date();
  const systemYear = systemDate.getFullYear();
  const systemMonth = systemDate.getMonth();
  const systemDay = systemDate.getDate();

  // Active Context (what are we looking at?)
  // If selectedMonth is null, we assume the user wants to see highlights relative to the system date
  // However, for rendering the grid structure (days of week), we need a concrete month.
  // If we are strictly following the spec: "projected onto the selected year".
  // Let's assume if selectedMonth is null, we use systemMonth.
  const activeMonthIndex = selectedMonth !== null ? selectedMonth : systemMonth;
  const activeDay = selectedDay;

  // Function to calculate days in a specific month/year
  const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

  // Calculate day of the week for the 1st of each month in the selected year
  // 0 = Sunday, 1 = Monday, ...
  const monthStartDays = MONTH_NAMES.map((_, index) => {
    return new Date(year, index, 1).getDay();
  });

  // Calculate which Day Column (0-6) a specific day-of-month falls into for a given month
  // Column 0 = Sun, Column 1 = Mon ... Column 6 = Sat
  // Formula: (StartDayOfWeek + DayOfMonth - 1) % 7
  const getDayColumnIndex = (monthIndex: number, dayOfMonth: number) => {
    const startDay = monthStartDays[monthIndex];
    return (startDay + dayOfMonth - 1) % 7;
  };

  // Helper to determine if a specific cell (number) should be visible
  const isDateValid = (dayNum: number, monthIndex: number) => {
    const daysInMonth = getDaysInMonth(year, monthIndex);
    return dayNum <= daysInMonth;
  };

  // Get events for the currently selected day
  const currentEvents = EVENTS_DB[`${activeMonthIndex}-${activeDay}`];

  // --- Dynamic Styling Helpers ---
  const getBorderColor = () => {
    if (theme === 'midnight') return 'border-slate-600';
    if (theme === 'nature') return 'border-emerald-900/30'; // Darker border for light glass theme
    return 'border-black';
  };

  const getTextColor = () => {
    if (theme === 'midnight') return 'text-white';
    if (theme === 'nature') return 'text-emerald-950'; // Dark green text for readability
    return 'text-black';
  };

  const getCellHover = () => {
    if (theme === 'midnight') return 'hover:bg-slate-700';
    if (theme === 'nature') return 'hover:bg-white/40';
    return 'hover:bg-gray-50';
  };

  const getDayHighlight = () => {
    if (theme === 'midnight') return 'bg-rose-600 font-bold';
    if (theme === 'nature') return 'bg-amber-500 font-bold shadow-sm'; // Warm amber highlight
    return 'bg-orange-400 font-bold';
  };

  const getMonthHighlight = () => {
    if (theme === 'midnight') return 'bg-indigo-600 font-bold';
    if (theme === 'nature') return 'bg-emerald-600 text-white font-bold shadow-md'; // Deep green highlight
    return 'bg-orange-400 font-bold';
  };

  const getCoordHighlight = () => {
    if (theme === 'midnight') return 'bg-sky-600 text-white font-bold';
    if (theme === 'nature') return 'bg-sky-500/50 text-emerald-950 font-bold backdrop-blur-sm';
    return 'bg-blue-400 text-black font-bold';
  };

  const getEventBoxBg = () => {
    if (theme === 'midnight') return 'bg-slate-800';
    if (theme === 'nature') return 'bg-white/40 backdrop-blur-sm';
    return 'bg-white';
  };

  const borderColor = getBorderColor();
  const textColor = getTextColor();

  return (
    <div className={`w-full border-2 ${borderColor} transition-colors duration-500`}>
      <table className="w-full border-collapse table-fixed">
        <colgroup>
          {/* Number Columns (1-5) - Adjusted to 9% each (45% total) to give more room to days */}
          {Array.from({ length: NUMBER_COLS }).map((_, i) => (
            <col key={`num-${i}`} className="w-[9%]" />
          ))}
          {/* Day Columns (6-12) - Adjusted to ~7.8% each (55% total) */}
          {Array.from({ length: DAY_COLS }).map((_, i) => (
            <col key={`day-${i}`} className="w-[7.8%]" />
          ))}
        </colgroup>
        
        <thead>
          {/* Header Row: Event Box + Months */}
          <tr className="h-32">
             {/* Merged Header Cell for Number Columns (Event Display) */}
            <th colSpan={NUMBER_COLS} className={`border ${borderColor} p-2 align-middle relative overflow-hidden ${getEventBoxBg()}`}>
              {currentEvents && currentEvents.length > 0 ? (
                <div className="flex flex-col items-center justify-center h-full space-y-2 overflow-y-auto scrollbar-hide w-full max-h-[120px]">
                  {currentEvents.map((evt, idx) => (
                    <div key={idx} className="flex flex-col items-center w-full">
                      {evt.country && evt.code && (
                        <div className="flex items-center gap-2 mb-1">
                          <img 
                            src={`https://flagcdn.com/w40/${evt.code}.png`} 
                            srcSet={`https://flagcdn.com/w80/${evt.code}.png 2x`}
                            width="40"
                            alt={`Flag of ${evt.country}`} 
                            className="border border-gray-200 shadow-sm bg-white"
                          />
                          <span className={`font-bold text-2xl leading-tight ${textColor}`}>{evt.country}</span>
                        </div>
                      )}
                      <span className={`${evt.country ? `text-lg font-normal ${textColor}` : `text-lg font-medium text-center leading-tight ${theme === 'minimal' ? 'text-blue-800' : theme === 'nature' ? 'text-emerald-800' : 'text-blue-300'}`}`}>
                        {evt.title}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </th>

            {/* Month Header Columns */}
            {Array.from({ length: DAY_COLS }).map((_, i) => {
              // Logic: Column 0 is Sunday.
              // Which months start on this day of the week? 
              const monthsInThisColumn = MONTH_NAMES.map((name, mIdx) => ({ name, mIdx }))
                .filter(({ mIdx }) => monthStartDays[mIdx] === i);

              return (
                <th key={`head-${i}`} className={`border ${borderColor} align-top p-0`}>
                  <div className="h-full flex flex-col justify-start py-2 space-y-2">
                    {monthsInThisColumn.map(({ mIdx }) => {
                       const isSelected = mIdx === activeMonthIndex;
                       return (
                        <div 
                          key={mIdx} 
                          onClick={() => onMonthSelect(mIdx)}
                          className={`
                            mx-auto cursor-pointer select-none px-1 py-1 rounded text-center font-medium
                            transition-all duration-200 w-full ${textColor}
                            ${isSelected ? getMonthHighlight() : `${theme === 'nature' ? 'hover:bg-white/50' : 'hover:bg-gray-100/10'}`}
                          `}
                        >
                          {MONTH_ABBREVS[mIdx]}
                        </div>
                      );
                    })}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        
        <tbody>
          {Array.from({ length: TOTAL_ROWS }).map((_, rowIndex) => {
            return (
              <tr key={`row-${rowIndex}`} className="h-16">
                {/* Number Columns */}
                {Array.from({ length: NUMBER_COLS }).map((_, colIndex) => {
                  const number = (rowIndex + 1) + (colIndex * 7);
                  
                  // Check validity for the ACTIVE month
                  const valid = number <= 31 && isDateValid(number, activeMonthIndex);
                  
                  // Highlight Logic:
                  // Highlight if this number matches the ACTIVE Day Number
                  const isHighlight = valid && number === activeDay;

                  // Interaction
                  const handleNumberClick = () => {
                    if (valid) onDaySelect(number);
                  };

                  return (
                    <td 
                      key={`num-${rowIndex}-${colIndex}`} 
                      className={`
                        border ${borderColor} text-center text-xl align-middle transition-colors
                        ${!valid ? 'text-transparent pointer-events-none' : `${textColor} cursor-pointer ${getCellHover()}`}
                        ${isHighlight ? getDayHighlight() : ''}
                      `}
                      onClick={handleNumberClick}
                    >
                      {valid ? number : '00'}
                    </td>
                  );
                })}

                {/* Day Columns */}
                {Array.from({ length: DAY_COLS }).map((_, colIndex) => {
                  const dayIndex = (colIndex + rowIndex) % 7;
                  const dayName = DAYS_OF_WEEK[dayIndex];

                  // Highlight Logic:
                  const activeRowIndex = (activeDay - 1) % 7;
                  const activeColIndex = monthStartDays[activeMonthIndex];
                  
                  const isHighlight = (rowIndex === activeRowIndex) && (colIndex === activeColIndex);

                  return (
                    <td 
                      key={`day-${rowIndex}-${colIndex}`} 
                      className={`
                        border ${borderColor} text-center align-middle font-medium transition-colors
                        ${isHighlight ? getCoordHighlight() : textColor}
                      `}
                    >
                      {dayName}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}