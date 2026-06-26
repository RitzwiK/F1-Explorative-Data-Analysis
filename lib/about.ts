// F1 technology + regulations content, preserved from the original About module.

export interface TechSection {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  img: string;
  imgCaption: string;
  blocks: { heading: string; body: string }[];
  callout?: { kind: 'info' | 'success'; text: string };
}

export const techSections: TechSection[] = [
  {
    id: 'sensors',
    icon: '◉',
    title: 'Sensor Technology',
    tagline: 'Advanced sensor systems',
    img: 'https://formula1technical.weebly.com/uploads/3/8/3/5/38357061/8397978_orig.png',
    imgCaption: 'F1 Car Sensor Locations',
    blocks: [
      { heading: 'Data Collection', body: 'Formula 1 cars carry roughly 300 sensors that continuously monitor performance. Temperature sensors track engine, brakes, tyres and oil; pressure sensors watch fuel, oil and brake hydraulics; speed & motion sensors capture wheel speed, acceleration and GPS; torque and displacement sensors read power delivery and suspension travel.' },
      { heading: 'Data Volume', body: 'A full weekend generates terabytes of data, with 30–60 MB of critical race telemetry. It flows over analog connections, the ECU (Electronic Control Unit) and network buses — spanning video, audio, images and raw telemetry bytes.' },
    ],
    callout: { kind: 'info', text: 'All sensors and equipment are custom-built by teams to their own specification — none of it is available commercially.' },
  },
  {
    id: 'steering',
    icon: '⊞',
    title: 'Steering Wheel',
    tagline: "The driver's command center",
    img: 'https://www.ontheroadtrends.com/wp-content/uploads/2021/02/volante-F1-TW-ENG.jpg',
    imgCaption: 'Modern F1 Steering Wheel Controls',
    blocks: [
      { heading: 'Key Features', body: 'Paddle shifters deliver gear changes in milliseconds. Rotary switches control engine modes, brake balance and differential. A digital display shows speed, gear, lap times, alerts and tyre data, with LED shift lights as visual RPM indicators. A quick-release mechanism aids pit stops and safety, haptic feedback flags optimal shift points, and dedicated buttons handle radio and DRS.' },
      { heading: 'Customization', body: 'Each driver tailors their steering-wheel layout to personal preference, with different button assignments and display configurations.' },
    ],
    callout: { kind: 'success', text: 'Cost: each F1 steering wheel runs roughly $50,000–$80,000 USD to manufacture.' },
  },
  {
    id: 'telemetry',
    icon: '∿',
    title: 'Telemetry Systems',
    tagline: 'Real-time data transmission',
    img: 'https://miro.medium.com/v2/resize:fit:2000/1*4iys-zDXVIWoeiLOsLovfw.png',
    imgCaption: 'Telemetry Data Comparison View',
    blocks: [
      { heading: 'Key Metrics', body: 'Telemetry wirelessly streams data from the car to the pit wall — throttle and brake application, steering angle, gear selection, speed, RPM, tyre temperatures and pressures, fuel load and energy deployment.' },
      { heading: 'Analysis Capabilities', body: 'Engineers overlay laps to compare driver inputs corner by corner, detect performance trends, model tyre degradation and feed live strategy calls during the race.' },
    ],
  },
  {
    id: 'flags',
    icon: '⚑',
    title: 'Racing Flag System',
    tagline: 'Track communication signals',
    img: 'https://d3cm515ijfiu6w.cloudfront.net/wp-content/uploads/2022/05/04141242/Chequered-flag-waved-at-Red-Bull-Ring-Austria-2020-planetf1.jpg',
    imgCaption: 'Chequered Flag at Race Finish',
    blocks: [
      { heading: 'Red Flag', body: 'Session stopped immediately — usually for a serious incident or dangerous conditions. All cars return to the pit lane.' },
      { heading: 'Yellow Flag', body: 'Danger ahead. Drivers slow down and overtaking is prohibited in the affected zone.' },
      { heading: 'Green Flag', body: 'Track is clear and racing resumes at full speed.' },
      { heading: 'Chequered Flag', body: 'Signals the end of the session or race as the leader crosses the line.' },
      { heading: 'Other Flags', body: 'Blue tells a lapped car to let leaders past; black-and-orange signals car damage; the white flag warns of a slow vehicle ahead.' },
    ],
  },
  {
    id: 'halo',
    icon: '⌒',
    title: 'Halo Safety Device',
    tagline: 'Revolutionary head protection',
    img: 'https://i.ytimg.com/vi/3-3gIAkYEX8/maxresdefault.jpg',
    imgCaption: 'Halo Protection System on a Modern F1 Car',
    blocks: [
      { heading: 'Technical Specifications', body: 'Introduced in 2018, the Halo is a titanium structure mounted above the cockpit that can withstand around 12 tonnes — roughly the weight of a London double-decker bus.' },
      { heading: 'Life-Saving Incidents', body: 'Credited with saving multiple lives, including Romain Grosjean in his 2020 Bahrain crash and Lewis Hamilton at Monza 2021.' },
      { heading: 'Testing Standards', body: 'Each Halo passes rigorous static-load and impact tests mandated by the FIA before it can race.' },
    ],
  },
  {
    id: 'drs',
    icon: '⟆',
    title: 'DRS — Drag Reduction',
    tagline: 'Overtaking assistance technology',
    img: 'https://media.formula1.com/content/dam/fom-website/manual/Misc/2022manual/Bahrain/DRS.png',
    imgCaption: 'Drag Reduction System',
    blocks: [
      { heading: 'How It Works', body: 'DRS opens a flap in the rear wing, cutting aerodynamic drag and adding roughly 10–12 km/h of straight-line speed.' },
      { heading: 'Activation Rules', body: 'It can only be used in designated DRS zones when a driver is within one second of the car ahead at the detection point, and it closes the instant the driver brakes.' },
      { heading: 'Strategic Impact', body: 'DRS makes overtaking more achievable on long straights and is a central part of modern race-craft and defensive positioning.' },
    ],
  },
];

// References / tech-stack content
export const referenceData = {
  intro:
    'The analytics, assumptions and formulas throughout Slipstream are grounded in primary Formula 1 data and official governing-body documentation. These are the authoritative sources behind the numbers.',
  groups: [
    {
      heading: 'Governing Body & Official Regulations',
      items: [
        { title: 'FIA Formula 1 Sporting Regulations', org: 'Fédération Internationale de l\'Automobile', desc: 'The definitive rulebook governing race procedure, points allocation, pit-stop rules and the DHL Fastest Pit Stop classification used throughout the pit analysis.', href: 'https://www.fia.com/regulation/category/110' },
        { title: 'FIA Formula 1 Technical Regulations', org: 'Fédération Internationale de l\'Automobile', desc: 'Specifies the technical envelope — power unit, aerodynamics, the Halo survival structure and DRS — referenced in the Technology module.', href: 'https://www.fia.com/regulation/category/110' },
        { title: 'Formula 1 — Official Results & Standings', org: 'Formula One World Championship Ltd.', desc: 'Authoritative source for driver and constructor championship points, race results and the season standings used as ground truth for the prediction model.', href: 'https://www.formula1.com/en/results.html' },
      ],
    },
    {
      heading: 'Primary Datasets',
      items: [
        { title: 'Formula 1 World Championship (1950–2020)', org: 'Ergast / Kaggle · Rohan Rao', desc: 'The core relational dataset (races, results, lap times, pit stops, qualifying, standings) underpinning every computed analysis in the platform.', href: 'https://www.kaggle.com/datasets/rohanrao/formula-1-world-championship-1950-2020' },
        { title: 'Ergast Developer API', org: 'Ergast Motor Racing Data', desc: 'Historical F1 timing and results API that the primary dataset is derived from — the canonical open record of race-by-race data.', href: 'https://ergast.com/mrd/' },
        { title: 'Official F1 Circuit Information', org: 'Formula One World Championship Ltd.', desc: 'Source for circuit maps, lengths, lap records and venue history presented in the Circuits module.', href: 'https://www.formula1.com/en/racing/2024.html' },
      ],
    },
    {
      heading: 'Methodology & Statistical Foundations',
      items: [
        { title: 'Hoerl & Kennard — Ridge Regression: Biased Estimation for Nonorthogonal Problems', org: 'Technometrics, 1970', desc: 'The foundational paper for the L2-regularised regression used in the championship prediction model.', href: 'https://www.tandfonline.com/doi/abs/10.1080/00401706.1970.10488634' },
        { title: 'Stone — Cross-Validatory Choice and Assessment of Statistical Predictions', org: 'Journal of the Royal Statistical Society, 1974', desc: 'Establishes leave-one-out cross-validation, the honest out-of-sample evaluation method applied to every reported accuracy figure.', href: 'https://www.jstor.org/stable/2984809' },
        { title: 'scikit-learn — Linear Models & Model Evaluation', org: 'scikit-learn documentation', desc: 'Reference implementation and documentation for the Ridge estimator, standardisation and cross-validation procedures.', href: 'https://scikit-learn.org/stable/modules/linear_model.html' },
      ],
    },
  ],
};

// Tableau public dashboards (embedded exactly as in the original app)
export const tableauDashboards = [
  {
    title: 'Constructor Dashboard',
    desc: 'Total points by team across F1 history, race wins by nationality, last-5-year constructor points, top winning teams, and average finishing position by nationality.',
    src: 'https://public.tableau.com/views/F1Analysis_17030682058580/Dashboard1?:showVizHome=no&:embed=true',
    height: 720,
  },
  {
    title: 'Driver Dashboard',
    desc: 'Average grid position 2021–22, average pit-stop and finishing position in 2022, total driver points 2020–22, and driver points distribution by nationality.',
    src: 'https://public.tableau.com/shared/2MK69P83C?:showVizHome=no&:embed=true',
    height: 720,
  },
];

export function techFallback(id: string){ return `/img/tech/${id}.svg`; }
