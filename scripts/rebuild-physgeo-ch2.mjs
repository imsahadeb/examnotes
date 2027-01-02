import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function readEnvDatabaseUrl() {
  if (process.env.DATABASE_URL?.trim()) return process.env.DATABASE_URL.trim();
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) throw new Error(".env.local not found");
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^\s*DATABASE_URL\s*=\s*(.+)\s*$/);
    if (m) return m[1].trim().replace(/^['"]|['"]$/g, "");
  }
  throw new Error("DATABASE_URL not found in .env.local");
}

function buildPoolConfig(raw) {
  let connectionString = raw;
  let needsSsl = false;
  try {
    const parsed = new URL(raw);
    const sslMode = parsed.searchParams.get("sslmode");
    needsSsl =
      sslMode === "require" ||
      sslMode === "verify-full" ||
      sslMode === "verify-ca" ||
      /prisma\.io|neon\.tech|supabase\.co|render\.com|railway\.app/.test(parsed.hostname);
    parsed.searchParams.delete("sslmode");
    connectionString = parsed.toString();
  } catch {
    needsSsl = raw.includes("sslmode=require");
  }
  return {
    connectionString,
    ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    connectionTimeoutMillis: 30_000,
    idleTimeoutMillis: 10_000,
  };
}

const EN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">2.1 Shape &amp; Size of Earth</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Oblate Spheroid / Geoid:</strong> Bulges at equator, flattened at poles due to centrifugal force of rotation.</li>
    <li><strong>Geodesy:</strong> Branch of science dealing with measuring Earth&apos;s size and shape.</li>
    <li>Centrifugal force greatest at equator &rarr; equatorial bulge.</li>
    <li><strong>Gravity:</strong> Strongest at poles, weakest at equator &rarr; weight lowest at equator, highest at poles.</li>
  </ul>

  <h3 class="hand-sub">Key Measurements</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
    <tbody>
      <tr><td><strong>Equatorial Diameter</strong></td><td>12,756 km</td></tr>
      <tr><td><strong>Polar Diameter</strong></td><td>12,714 km</td></tr>
      <tr><td><strong>Difference (equatorial &minus; polar)</strong></td><td>~42 km</td></tr>
      <tr><td><strong>Equatorial Circumference</strong></td><td>40,030 km</td></tr>
      <tr><td><strong>Total Surface Area</strong></td><td>510 million km² (Water: 361 mn km² = 70.8%; Land: 149 mn km²)</td></tr>
      <tr><td><strong>Orbit Distance from Sun</strong></td><td>149.6 million km (1 AU)</td></tr>
      <tr><td><strong>Orbital Speed</strong></td><td>29.8 km/sec</td></tr>
      <tr><td><strong>Density</strong></td><td><strong>5.52 g/cm³ — highest of all planets</strong></td></tr>
      <tr><td><strong>Surface Temperature Range</strong></td><td>&minus;89.2°C (Vostok, Antarctica) to +56.7°C (Death Valley, USA); average surface temp: ~15°C</td></tr>
      <tr><td><strong>Atmosphere Composition</strong></td><td>N₂ 78%, O₂ 21%, Argon 0.93%, CO₂ ~0.04%</td></tr>
      <tr><td><strong>Age</strong></td><td>~4.54 billion years</td></tr>
      <tr><td><strong>Position</strong></td><td>3rd nearest to Sun; 5th largest planet; largest among 4 inner planets</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Age of Earth — Methods of Measurement</h3>
  <table class="hand-table">
    <thead><tr><th>Method</th><th>Principle</th><th>Accuracy / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Erosion Method</strong></td><td>1 foot erosion per 5,000 years (e.g. Grand Canyon depth)</td><td>Approximate; affected by rock type</td></tr>
      <tr><td><strong>Sedimentation</strong></td><td>500–10,000 years to deposit 1 foot of sediment</td><td>Less accurate; variable rates</td></tr>
      <tr><td><strong>Ocean Salinity</strong></td><td>Comparing current ocean salt level vs annual river salt input</td><td>Gives broad estimate only</td></tr>
      <tr><td><strong>Radioactive Dating (U-Pb)</strong></td><td>Uranium decays to Lead; half-life ~5 billion years</td><td><strong>Best method for older rocks; most accurate</strong></td></tr>
      <tr><td><strong>Carbon-14 Dating</strong></td><td>C-14 decays after organism dies; half-life = 5,600 years</td><td>Only accurate up to ~15,000 years old</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.2 Motions of Earth</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Rotation Direction:</strong> West to East (anti-clockwise when viewed from North Pole). <strong>Primary effect:</strong> Day and night.</li>
    <li><strong>Rotation Speed:</strong> ~1,670 km/h at equator; ~1,120 km/h at 45° latitude.</li>
    <li><strong>Other effects of rotation:</strong> Coriolis force (deflects winds &amp; ocean currents), tides (twice daily), equatorial centrifugal bulge.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Type of Day</th><th>Duration</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td><strong>Solar Day (Synodic Day)</strong></td><td>24 hours</td><td>Interval between two successive solar noons; calendar day</td></tr>
      <tr><td><strong>Sidereal Day</strong></td><td>23 hrs 56 min</td><td>Time between two successive passages of a fixed star over same meridian; shorter than solar day</td></tr>
    </tbody>
  </table>

  <ul class="hand-list hand-check">
    <li><strong>Revolution Direction:</strong> West to East in an elliptical orbit at ~29.6 km/sec. <strong>Primary effect:</strong> Seasons.</li>
  </ul>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>Position</th><th>Date</th><th>Distance from Sun</th></tr></thead>
        <tbody>
          <tr><td><strong>Perihelion (closest)</strong></td><td>~3rd January</td><td>~147 million km</td></tr>
          <tr><td><strong>Aphelion (farthest)</strong></td><td>~4th July</td><td>~152 million km</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <table class="hand-table">
        <thead><tr><th>Type of Year</th><th>Duration</th><th>Reference</th></tr></thead>
        <tbody>
          <tr><td><strong>Tropical / Solar Year</strong></td><td>~365.25 days</td><td>Vernal equinox to vernal equinox (relative to Earth&apos;s axis)</td></tr>
          <tr><td><strong>Sidereal Year</strong></td><td>~365.25 d + 20m 23s</td><td>Relative to fixed stars; slightly longer than solar year</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h3 class="hand-sub">Earth&apos;s Axial Tilt &amp; Milankovitch Cycles</h3>
  <table class="hand-table">
    <thead><tr><th>Cycle</th><th>Period</th><th>Effect</th></tr></thead>
    <tbody>
      <tr><td><strong>Orbital Eccentricity</strong></td><td>~1,00,000 years</td><td>Shape of Earth&apos;s orbit changes from near-circular to more elliptical</td></tr>
      <tr><td><strong>Axial Tilt (Obliquity)</strong></td><td>~40,000 years</td><td>Tilt varies between 21.5° and 24.5°; currently <strong>23.5°</strong>; affects seasonal contrast</td></tr>
      <tr><td><strong>Axial Precession (Wobble)</strong></td><td>~26,000 years</td><td>Slow conical wobble of Earth&apos;s axis like a spinning top; causes precession of equinoxes</td></tr>
    </tbody>
  </table>
  <div class="hand-oval-blue">
    <strong>NOTE · Axial Tilt &amp; Precession</strong>
    Axial tilt of <strong>23.5°</strong> is the primary cause of seasons. The axis always points toward <strong>Polaris (North Star)</strong> throughout Earth&apos;s revolution. Precession explains the difference between Julian and Gregorian calendars.
  </div>

  <h2 class="hand-sec">2.3 Seasons</h2>
  <table class="hand-table">
    <thead><tr><th>Date</th><th>Sun Overhead</th><th>Event</th><th>N. Hemisphere Season</th><th>S. Hemisphere Season</th></tr></thead>
    <tbody>
      <tr><td><strong>21st June</strong></td><td>Tropic of Cancer (23.5°N)</td><td>Summer Solstice</td><td>Longest day; Summer begins</td><td>Shortest day; Winter begins</td></tr>
      <tr><td><strong>22nd December</strong></td><td>Tropic of Capricorn (23.5°S)</td><td>Winter Solstice</td><td>Shortest day; Winter</td><td>Longest day; Summer</td></tr>
      <tr><td><strong>21st March</strong></td><td>Equator (0°)</td><td>Vernal / Spring Equinox</td><td>Day = Night; Spring</td><td>Day = Night; Autumn</td></tr>
      <tr><td><strong>23rd September</strong></td><td>Equator (0°)</td><td>Autumnal Equinox</td><td>Day = Night; Autumn</td><td>Day = Night; Spring</td></tr>
    </tbody>
  </table>
  <ul class="hand-list">
    <li><strong>21st June:</strong> Sun does not set below horizon at Arctic Circle — <strong>midnight sun</strong>.</li>
    <li>If Earth had <strong>no tilt</strong> &rarr; days and nights would always be equal everywhere; <strong>no seasons</strong>.</li>
  </ul>

  <h2 class="hand-sec">2.4 Latitudes &amp; Longitudes</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Definition:</strong> Angular distance of a place North or South of equator, measured in degrees from Earth&apos;s centre.</li>
    <li><strong>Total latitudes:</strong> <strong>181</strong> (0° to 90°N + 0° to 90°S). <strong>1° of latitude = ~111 km (69 miles)</strong>; parallels decrease in size towards poles.</li>
    <li><strong>Great circle:</strong> Only the <strong>equator</strong> is a great circle among parallels; all others are small circles.</li>
  </ul>
  [[visual:geo-earth-latitudes]]

  <table class="hand-table">
    <thead><tr><th>Latitude</th><th>Degrees</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Equator</strong></td><td>0°</td><td>Divides Earth into N &amp; S hemispheres; always net heat gainer; great circle</td></tr>
      <tr><td><strong>Tropic of Cancer</strong></td><td>23.5° N</td><td>Northernmost latitude where Sun is directly overhead (21 June)</td></tr>
      <tr><td><strong>Tropic of Capricorn</strong></td><td>23.5° S</td><td>Southernmost latitude where Sun is directly overhead (22 Dec)</td></tr>
      <tr><td><strong>Arctic Circle</strong></td><td>66.5° N</td><td>Northern limit of midnight sun; 24-hr daylight in summer; 24-hr dark in winter</td></tr>
      <tr><td><strong>Antarctic Circle</strong></td><td>66.5° S</td><td>Southern equivalent of Arctic Circle</td></tr>
      <tr><td><strong>North Pole</strong></td><td>90° N</td><td>Sun below horizon for 6 months; 6 months daylight + 6 months dark</td></tr>
      <tr><td><strong>South Pole</strong></td><td>90° S</td><td>Same as North Pole but seasons reversed</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Key Countries by Latitude</h3>
  <table class="hand-table">
    <thead><tr><th>Latitude Line</th><th>Countries</th></tr></thead>
    <tbody>
      <tr><td><strong>Equator</strong></td><td>Ecuador, Colombia, Brazil, Gabon, Congo, Uganda, Kenya, Somalia, Maldives, Indonesia, Kiribati</td></tr>
      <tr><td><strong>Tropic of Cancer</strong></td><td>Mexico, Egypt, Saudi Arabia, India, Bangladesh, Myanmar, China, Taiwan</td></tr>
      <tr><td><strong>Tropic of Capricorn</strong></td><td>Chile, Argentina, Paraguay, Brazil, South Africa, Madagascar, Australia</td></tr>
      <tr><td><strong>Prime Meridian (0°)</strong></td><td>UK, France (Paris), Spain, Algeria, Mali, Ghana</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Longitudes, Time Zones &amp; International Date Line (IDL)</h3>
  <ul class="hand-list hand-check">
    <li><strong>Prime Meridian (0°):</strong> Passes through Greenwich, London; decided internationally in <strong>1884</strong>.</li>
    <li><strong>Total longitudes:</strong> <strong>360</strong> (179°E + 179°W + 0° + 180°). All meridians are semi-circles; any two opposite meridians form a great circle.</li>
    <li><strong>Time Calculation:</strong> Earth rotates 360° in 24 hrs &rarr; Sun moves <strong>15° per hour OR 1° per 4 minutes</strong>. World divided into <strong>24 standard time zones</strong>.</li>
    <li><strong>Mnemonic:</strong> <mark>EGA (East Gain Add) | WLS (West Lose Subtract)</mark>.</li>
  </ul>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>Standard Time</th><th>Longitude</th><th>Offset from GMT</th></tr></thead>
        <tbody>
          <tr><td><strong>IST (India Standard Time)</strong></td><td>82.5° E</td><td>+5 hrs 30 min</td></tr>
          <tr><td><strong>Russia</strong></td><td>Multiple</td><td>11 time zones</td></tr>
          <tr><td><strong>USA &amp; Canada</strong></td><td>Multiple</td><td>5 time zones each</td></tr>
          <tr><td><strong>China</strong></td><td>Multiple</td><td>Officially uses only 1 time zone</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <table class="hand-table">
        <thead><tr><th>IDL Crossing Direction (180°)</th><th>Effect</th></tr></thead>
        <tbody>
          <tr><td><strong>East to West (America &rarr; Asia)</strong></td><td>Lose a day (<strong>add one day</strong> to calendar)</td></tr>
          <tr><td><strong>West to East (Asia &rarr; America)</strong></td><td>Gain a day (<strong>subtract one day</strong> from calendar)</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <ul class="hand-list">
    <li><strong>International Date Line (IDL):</strong> 180° longitude through middle of Pacific Ocean (12 hrs ahead from East &amp; 12 hrs behind from West = 24-hr difference). Deviates (curves <strong>8 times</strong>) near Bering Strait, Fiji, Tonga etc.</li>
    <li><strong>Samoa (2011):</strong> shifted IDL to its East for better trade synchronization with Australia and New Zealand.</li>
    <li><strong>Daylight Saving Time (DST):</strong> Clocks advanced 1 hour in spring; set back in autumn. N. Hemisphere: Mar–Apr to Sep–Nov. S. Hemisphere: opposite.</li>
  </ul>
  [[visual:geo-seasons-idl]]

  <h2 class="hand-sec">2.5 The Moon</h2>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
    <tbody>
      <tr><td><strong>Diameter</strong></td><td>3,474 km (~27% of Earth&apos;s diameter)</td></tr>
      <tr><td><strong>Distance from Earth (average)</strong></td><td>3,84,400 km (0.00243 AU)</td></tr>
      <tr><td><strong>Perigee / Apogee</strong></td><td>Perigee = closest point to Earth · Apogee = farthest point from Earth</td></tr>
      <tr><td><strong>Surface Gravity</strong></td><td><strong>1/6th of Earth</strong> (often stated as 1/8th in some texts; 1/6th is more precise)</td></tr>
      <tr><td><strong>Sidereal rotation = Orbital period</strong></td><td>27.322 days</td></tr>
      <tr><td><strong>Why same side always faces Earth</strong></td><td>Rotation period = Revolution period (<strong>tidally locked</strong>)</td></tr>
      <tr><td><strong>Moonlight reaches Earth</strong></td><td><strong>1.25 seconds</strong></td></tr>
      <tr><td><strong>Highest point on Moon</strong></td><td><strong>Mount Leibnitz (35,000 ft)</strong> — near South Pole of Moon</td></tr>
      <tr><td><strong>First humans on Moon</strong></td><td>Neil Armstrong &amp; Edwin Aldrin — <strong>20 July 1969 (21 July IST), Apollo 11</strong>; Michael Collins stayed in orbit</td></tr>
      <tr><td><strong>Density</strong></td><td>3.344 g/cm³</td></tr>
      <tr><td><strong>Escape Velocity</strong></td><td>2.376 km/sec</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li><strong>Phases of the Moon:</strong> New Moon &rarr; Waxing Crescent &rarr; First Quarter (Half) &rarr; Waxing Gibbous &rarr; Full Moon &rarr; Waning Gibbous &rarr; Last Quarter &rarr; Waning Crescent &rarr; New Moon.</li>
    <li>Caused by changing angles between Earth, Sun and Moon as Moon orbits Earth. Apparent size varies by <strong>~13%</strong> (perigee vs apogee).</li>
  </ul>

  <h2 class="hand-sec">2.6 Eclipses</h2>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Solar Eclipse</th><th>Lunar Eclipse</th></tr></thead>
    <tbody>
      <tr><td><strong>Occurs at</strong></td><td>New Moon</td><td>Full Moon</td></tr>
      <tr><td><strong>Configuration</strong></td><td>Moon between Sun and Earth</td><td>Earth between Sun and Moon</td></tr>
      <tr><td><strong>Shadow types</strong></td><td>Umbra (total dark), Penumbra (partial)</td><td>Earth&apos;s shadow falls on Moon</td></tr>
      <tr><td><strong>Visibility</strong></td><td>Visible only from a small area of Earth</td><td>Visible from anywhere on night side of Earth</td></tr>
      <tr><td><strong>Duration at a place</strong></td><td>Only a few minutes</td><td>A few hours</td></tr>
      <tr><td><strong>Frequency</strong></td><td>Less frequent at any given spot</td><td>More frequent (visible from broader area)</td></tr>
      <tr><td><strong>Special effect</strong></td><td><strong>Diamond Ring effect</strong> when Moon&apos;s shadow too short</td><td>Moon may turn reddish (<strong>Blood Moon</strong>)</td></tr>
      <tr><td><strong>Inclined orbit reason</strong></td><td>Moon&apos;s orbit inclined <strong>5°</strong> to Earth&apos;s orbit — so doesn&apos;t occur every New Moon</td><td>Same reason</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">FACT · Syzygy</span>
    <strong>Syzygy</strong> = straight-line alignment of Sun, Earth, Moon. <strong>Conjunction</strong> = Sun &amp; Moon on same side (Solar eclipse). <strong>Opposition</strong> = Moon on opposite side (Lunar eclipse).
  </div>

  <h2 class="hand-sec">2.7 Earth&apos;s Magnetic Field &amp; Van Allen Belts</h2>
  <ul class="hand-list hand-check">
    <li><strong>Origin:</strong> <strong>Dynamo effect</strong> — convective currents in spinning liquid outer core (iron + nickel) generate electrical currents &rarr; magnetic field.</li>
    <li>Magnetic axis inclined at <strong>11.5°</strong> to geographical axis &rarr; magnetic North &ne; geographic North. Magnetic South-pole near geographic North; Magnetic North-pole near geographic South.</li>
    <li><strong>Reversal:</strong> Reverses every <strong>~1 million years</strong>; evidenced by magnetic fossils in solidified rocks.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Detail</th></tr></thead>
    <tbody>
      <tr><td><strong>Field strength</strong></td><td>Strongest at poles; weakest at equator</td></tr>
      <tr><td><strong>Magnetic North Pole location</strong></td><td>In the Arctic Ocean, drifting from Canada towards Siberia (<strong>~86°N, 140°E in 2025</strong>)</td></tr>
      <tr><td><strong>Magnetic South Pole location</strong></td><td>Off the coast of Antarctica, south of Australia (<strong>~64°S, 135°E</strong>)</td></tr>
      <tr><td><strong>Magnetic Dip (Inclination)</strong></td><td>Angle at which field lines meet Earth&apos;s surface; 90° at magnetic poles; 0° at magnetic equator</td></tr>
      <tr><td><strong>Magnetic Equator</strong></td><td>Passes through <strong>Thumba, South India</strong> — site of ISRO Space Research Centre</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Magnetosphere &amp; Van Allen Radiation Belts</h3>
  <ul class="hand-list">
    <li><strong>Solar Wind:</strong> Stream of ionised gases from Sun at <strong>~400 km/sec</strong>. <strong>Bow Shock:</strong> Imaginary surface where solar wind is deflected by Earth&apos;s magnetic field. <strong>Magnetosphere:</strong> Region behind the bow shock shielded from direct solar wind.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Belt</th><th>Location</th><th>Composition</th><th>Discovery</th></tr></thead>
    <tbody>
      <tr><td><strong>Inner Van Allen Belt</strong></td><td>~650–10,000 km above Earth</td><td>Mainly protons + some electrons</td><td>Late 1950s</td></tr>
      <tr><td><strong>Outer Van Allen Belt</strong></td><td>~10,000–65,000 km above Earth</td><td>Mainly electrons</td><td>Late 1950s</td></tr>
    </tbody>
  </table>
  <ul class="hand-list">
    <li><strong>Auroras:</strong> Van Allen Belts responsible for <strong>Aurora Borealis</strong> (Northern Lights) and <strong>Aurora Australis</strong> (Southern Lights).</li>
    <li><strong>South Atlantic Anomaly:</strong> Part of inner belt dips into upper atmosphere over South Atlantic &rarr; hazardous to orbiting satellites.</li>
  </ul>

  <h2 class="hand-sec">2.8 Tides</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>Tides:</strong> Regular rise and fall of ocean water levels caused by gravitational pull of <strong>Moon (primary)</strong> and <strong>Sun (secondary)</strong>. Moon&apos;s pull is stronger because it is much closer to Earth.</li>
    <li>One bulge on Moon-facing side; another on opposite side (inertial/centrifugal effect) &rarr; <strong>2 high tides + 2 low tides daily</strong>.</li>
    <li><strong>Tidal cycle interval:</strong> <strong>~12 hours 25 minutes</strong>.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Tide Type</th><th>Occurs When</th><th>Effect</th><th>Frequency</th></tr></thead>
    <tbody>
      <tr><td><strong>Spring Tides</strong></td><td>New Moon &amp; Full Moon — Sun, Moon, Earth aligned</td><td>Highest high tides + lowest low tides (maximum tidal range)</td><td>Twice monthly</td></tr>
      <tr><td><strong>Neap Tides</strong></td><td>First &amp; Third Quarter Moon — Sun and Moon at 90° to Earth</td><td>Low tidal range; high tides lower than normal, low tides higher than normal</td><td>Twice monthly</td></tr>
      <tr><td><strong>King Tides</strong></td><td>Earth–Sun–Moon geometry creates extra gravitational force</td><td>Exceptionally high tides; non-scientific term</td><td>A few times per year</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Tidal Frequency Types</h3>
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Pattern</th><th>Example Location</th></tr></thead>
    <tbody>
      <tr><td><strong>Semidiurnal</strong></td><td>2 high + 2 low tides per day (equal height)</td><td>Atlantic Coast of USA</td></tr>
      <tr><td><strong>Diurnal</strong></td><td>1 high + 1 low tide per day</td><td>Gulf of Mexico</td></tr>
      <tr><td><strong>Mixed</strong></td><td>2 high tides of different heights + 2 low tides per day</td><td>Pacific coast of USA; most Indian coasts</td></tr>
    </tbody>
  </table>
  <ul class="hand-list">
    <li><strong>World&apos;s Largest Tidal Range:</strong> <strong>Bay of Fundy, Canada</strong> — sea level rises/falls up to <strong>16 m (53 feet) in ~6 hours</strong>.</li>
    <li><strong>Tidal Bore:</strong> Strong tide pushing up a river against its current; Amazon River bore = <strong>Pororoca</strong>.</li>
  </ul>
  <div class="hand-oval-green">
    <strong>NOTE · Importance of Tides</strong>
    Navigation of ships into harbours; tidal energy generation; affects marine ecosystems and coastal geography; <strong>two spring tides + two neap tides occur every 29.5 days</strong>.
  </div>
</div>`;

const BN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">2.1 পৃথিবীর আকৃতি ও আয়তন</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>অভিগত গোলক / জিওড (Geoid):</strong> আবর্তনের কেন্দ্রবিমুখী বলের কারণে নিরক্ষরেখায় স্ফীত ও মেরুতে চ্যাপ্টা।</li>
    <li><strong>জিওডেসি (Geodesy):</strong> পৃথিবীর আকার ও আয়তন পরিমাপের বিজ্ঞান।</li>
    <li>কেন্দ্রবিমুখী বল নিরক্ষরেখায় সর্বাধিক &rarr; নিরক্ষীয় স্ফীতি।</li>
    <li><strong>মাধ্যাকর্ষণ:</strong> মেরুতে সর্বাধিক, নিরক্ষরেখায় সর্বনিম্ন &rarr; ওজন নিরক্ষরেখায় কম, মেরুতে বেশি।</li>
  </ul>

  <h3 class="hand-sub">মূল পরিমাপসমূহ</h3>
  <table class="hand-table">
    <thead><tr><th>পরিমাপ</th><th>মান</th></tr></thead>
    <tbody>
      <tr><td><strong>নিরক্ষীয় ব্যাস</strong></td><td>12,756 km</td></tr>
      <tr><td><strong>মেরু ব্যাস</strong></td><td>12,714 km</td></tr>
      <tr><td><strong>পার্থক্য (নিরক্ষীয় &minus; মেরু)</strong></td><td>~42 km</td></tr>
      <tr><td><strong>নিরক্ষীয় পরিধি</strong></td><td>40,030 km</td></tr>
      <tr><td><strong>মোট পৃষ্ঠ ক্ষেত্রফল</strong></td><td>510 মিলিয়ন km² (জল: 361 mn km² = 70.8%; স্থল: 149 mn km²)</td></tr>
      <tr><td><strong>সূর্য থেকে কক্ষপথের দূরত্ব</strong></td><td>149.6 মিলিয়ন km (1 AU)</td></tr>
      <tr><td><strong>কক্ষপথের বেগ</strong></td><td>29.8 km/sec</td></tr>
      <tr><td><strong>ঘনত্ব</strong></td><td><strong>5.52 g/cm³ — সকল গ্রহের মধ্যে সর্বাধিক</strong></td></tr>
      <tr><td><strong>পৃষ্ঠ তাপমাত্রার সীমা</strong></td><td>&minus;89.2°C (ভস্টক, অ্যান্টার্কটিকা) থেকে +56.7°C (ডেথ ভ্যালি, USA); গড় ~15°C</td></tr>
      <tr><td><strong>বায়ুমণ্ডলের গঠন</strong></td><td>N₂ 78%, O₂ 21%, আর্গন 0.93%, CO₂ ~0.04%</td></tr>
      <tr><td><strong>বয়স</strong></td><td>~4.54 বিলিয়ন বছর</td></tr>
      <tr><td><strong>অবস্থান</strong></td><td>সূর্য থেকে ৩য়; ৫ম বৃহত্তম গ্রহ; ৪টি অভ্যন্তরীণ গ্রহের মধ্যে বৃহত্তম</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">পৃথিবীর বয়স নির্ণয়ের পদ্ধতিসমূহ</h3>
  <table class="hand-table">
    <thead><tr><th>পদ্ধতি</th><th>মূল নীতি</th><th>নির্ভুলতা / নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>ক্ষয় পদ্ধতি (Erosion)</strong></td><td>5,000 বছরে 1 ফুট ক্ষয় (যেমন গ্র্যান্ড ক্যানিয়ন)</td><td>আনুমানিক; শিলার ধরনের ওপর নির্ভরশীল</td></tr>
      <tr><td><strong>পলল সঞ্চয় (Sedimentation)</strong></td><td>1 ফুট পলল জমতে 500–10,000 বছর</td><td>কম নির্ভুল; হার পরিবর্তনশীল</td></tr>
      <tr><td><strong>সমুদ্রের লবণাক্ততা</strong></td><td>বর্তমান লবণ বনাম বার্ষিক নদীর লবণ সরবরাহ</td><td>কেবল একটি বিস্তৃত ধারণা দেয়</td></tr>
      <tr><td><strong>তেজস্ক্রিয় ডেটিং (U-Pb)</strong></td><td>ইউরেনিয়াম ক্ষয়ে সীসা হয়; অর্ধায়ু ~5 বিলিয়ন বছর</td><td><strong>প্রাচীন শিলার জন্য সেরা ও সর্বাধিক নির্ভুল</strong></td></tr>
      <tr><td><strong>কার্বন-14 ডেটিং</strong></td><td>মৃত্যুর পর C-14 ক্ষয়; অর্ধায়ু = 5,600 বছর</td><td>কেবল ~15,000 বছর পর্যন্ত নির্ভুল</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.2 পৃথিবীর গতিসমূহ</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>আবর্তনের দিক:</strong> পশ্চিম থেকে পূর্ব (উত্তর মেরু থেকে দেখলে ঘড়ির কাঁটার বিপরীতে)। <strong>মূল ফল:</strong> দিন ও রাত।</li>
    <li><strong>আবর্তন বেগ:</strong> নিরক্ষরেখায় ~1,670 km/h; 45° অক্ষাংশে ~1,120 km/h।</li>
    <li><strong>অন্যান্য প্রভাব:</strong> কোরিওলিস বল, দিনে ২ বার জোয়ার-ভাটা, নিরক্ষীয় স্ফীতি।</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>দিনের ধরন</th><th>সময়কাল</th><th>অর্থ</th></tr></thead>
    <tbody>
      <tr><td><strong>সৌর দিন (Synodic Day)</strong></td><td>24 ঘণ্টা</td><td>পরপর দুটি সৌর মধ্যাহ্নের মধ্যবর্তী সময়</td></tr>
      <tr><td><strong>নাক্ষত্র দিন (Sidereal Day)</strong></td><td>23 ঘ 56 মি</td><td>একই দ্রাঘিমার ওপর স্থির নক্ষত্রের পরপর দুটি অবস্থান; সৌর দিনের চেয়ে ছোট</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-check">
    <li><strong>পরিক্রমণের দিক:</strong> পশ্চিম থেকে পূর্ব উপবৃত্তাকার কক্ষপথে ~29.6 km/sec। <strong>মূল ফল:</strong> ঋতু পরিবর্তন।</li>
  </ul>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>অবস্থান</th><th>তারিখ</th><th>সূর্য থেকে দূরত্ব</th></tr></thead>
        <tbody>
          <tr><td><strong>অনুসূর (Perihelion — নিকটতম)</strong></td><td>~3 জানুয়ারি</td><td>~147 মিলিয়ন km</td></tr>
          <tr><td><strong>অপসূর (Aphelion — দূরতম)</strong></td><td>~4 জুলাই</td><td>~152 মিলিয়ন km</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <table class="hand-table">
        <thead><tr><th>বছরের ধরন</th><th>সময়কাল</th><th>তথ্যসূত্র</th></tr></thead>
        <tbody>
          <tr><td><strong>ক্রান্তীয় / সৌর বছর</strong></td><td>~365.25 দিন</td><td>বসন্ত বিষুব থেকে বসন্ত বিষুব</td></tr>
          <tr><td><strong>নাক্ষত্র বছর</strong></td><td>~365.25 দিন + 20 মি 23 সে</td><td>স্থির নক্ষত্র সাপেক্ষে (সামান্য দীর্ঘ)</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h3 class="hand-sub">অক্ষীয় নতি ও মিলানকোভিচ চক্র</h3>
  <table class="hand-table">
    <thead><tr><th>চক্র</th><th>সময়কাল</th><th>প্রভাব</th></tr></thead>
    <tbody>
      <tr><td><strong>কক্ষীয় উৎকেন্দ্রতা (Eccentricity)</strong></td><td>~1,00,000 বছর</td><td>কক্ষপথ প্রায় বৃত্তাকার থেকে উপবৃত্তাকার হয়</td></tr>
      <tr><td><strong>অক্ষীয় নতি (Obliquity)</strong></td><td>~40,000 বছর</td><td>নতি 21.5°–24.5°; বর্তমানে <strong>23.5°</strong>; ঋতুর তীব্রতা প্রভাবিত করে</td></tr>
      <tr><td><strong>অক্ষীয় অগ্রগমন (Precession)</strong></td><td>~26,000 বছর</td><td>লাটিমের মতো অক্ষের ধীর দোলন; বিষুবের অগ্রগমন</td></tr>
    </tbody>
  </table>
  <div class="hand-oval-blue">
    <strong>নোট · অক্ষীয় নতি ও অগ্রগমন</strong>
    <strong>23.5°</strong> অক্ষীয় নতি ঋতু পরিবর্তনের মূল কারণ। অক্ষটি সর্বদা <strong>ধ্রুবতারার (Polaris)</strong> দিকে মুখ করে থাকে। অগ্রগমনের কারণেই জুলিয়ান ও গ্রেগরিয়ান ক্যালেন্ডারের পার্থক্য তৈরি হয়।
  </div>

  <h2 class="hand-sec">2.3 ঋতু পরিবর্তন</h2>
  <table class="hand-table">
    <thead><tr><th>তারিখ</th><th>সূর্যের লম্ব অবস্থান</th><th>ঘটনা</th><th>উত্তর গোলার্ধ</th><th>দক্ষিণ গোলার্ধ</th></tr></thead>
    <tbody>
      <tr><td><strong>21 জুন</strong></td><td>কর্কটক্রান্তি (23.5°N)</td><td>কর্কট সংক্রান্তি</td><td>দীর্ঘতম দিন; গ্রীষ্ম শুরু</td><td>ক্ষুদ্রতম দিন; শীত শুরু</td></tr>
      <tr><td><strong>22 ডিসেম্বর</strong></td><td>মকরক্রান্তি (23.5°S)</td><td>মকর সংক্রান্তি</td><td>ক্ষুদ্রতম দিন; শীত</td><td>দীর্ঘতম দিন; গ্রীষ্ম</td></tr>
      <tr><td><strong>21 মার্চ</strong></td><td>নিরক্ষরেখা (0°)</td><td>বসন্ত বিষুব</td><td>দিন = রাত; বসন্ত</td><td>দিন = রাত; শরৎ</td></tr>
      <tr><td><strong>23 সেপ্টেম্বর</strong></td><td>নিরক্ষরেখা (0°)</td><td>শরৎ বিষুব</td><td>দিন = রাত; শরৎ</td><td>দিন = রাত; বসন্ত</td></tr>
    </tbody>
  </table>
  <ul class="hand-list">
    <li><strong>21 জুন:</strong> সুমেরু বৃত্তে সূর্য দিগন্তের নিচে নামে না — <strong>নিশীথ সূর্য (midnight sun)</strong>।</li>
    <li>পৃথিবীর নতি না থাকলে সর্বত্র দিন ও রাত সর্বদা সমান থাকত এবং কোনো <strong>ঋতু পরিবর্তন হতো না</strong>।</li>
  </ul>

  <h2 class="hand-sec">2.4 অক্ষরেখা ও দ্রাঘিমারেখা</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>সংজ্ঞা:</strong> নিরক্ষরেখার উত্তরে বা দক্ষিণে কোনো স্থানের কৌণিক দূরত্ব।</li>
    <li><strong>মোট অক্ষরেখা:</strong> <strong>181</strong>। <strong>1° অক্ষাংশ = ~111 km (69 মাইল)</strong>; মেরুর দিকে ছোট হয়।</li>
    <li><strong>বৃহৎ বৃত্ত (Great Circle):</strong> অক্ষরেখাগুলোর মধ্যে একমাত্র <strong>নিরক্ষরেখাই</strong> বৃহৎ বৃত্ত।</li>
  </ul>
  [[visual:geo-earth-latitudes]]
  <table class="hand-table">
    <thead><tr><th>অক্ষরেখা</th><th>ডিগ্রি</th><th>গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>নিরক্ষরেখা</strong></td><td>0°</td><td>উত্তর ও দক্ষিণ গোলার্ধ ভাগ করে; বৃহৎ বৃত্ত</td></tr>
      <tr><td><strong>কর্কটক্রান্তি</strong></td><td>23.5° N</td><td>21 জুন সূর্য লম্বভাবে কিরণ দেয়</td></tr>
      <tr><td><strong>মকরক্রান্তি</strong></td><td>23.5° S</td><td>22 ডিসেম্বর সূর্য লম্বভাবে কিরণ দেয়</td></tr>
      <tr><td><strong>সুমেরু বৃত্ত</strong></td><td>66.5° N</td><td>নিশীথ সূর্যের সীমা; গ্রীষ্মে 24 ঘ. দিন, শীতে 24 ঘ. রাত</td></tr>
      <tr><td><strong>কুমেরু বৃত্ত</strong></td><td>66.5° S</td><td>সুমেরু বৃত্তের দক্ষিণ প্রতিরূপ</td></tr>
      <tr><td><strong>উত্তর মেরু</strong></td><td>90° N</td><td>6 মাস দিন + 6 মাস রাত</td></tr>
      <tr><td><strong>দক্ষিণ মেরু</strong></td><td>90° S</td><td>উত্তর মেরুর বিপরীত ঋতু</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>রেখা</th><th>যে দেশগুলির ওপর দিয়ে গেছে</th></tr></thead>
    <tbody>
      <tr><td><strong>নিরক্ষরেখা</strong></td><td>ইকুয়েডর, কলম্বিয়া, ব্রাজিল, গ্যাবন, কঙ্গো, উগান্ডা, কেনিয়া, সোমালিয়া, মালদ্বীপ, ইন্দোনেশিয়া, কিরিবাতি</td></tr>
      <tr><td><strong>কর্কটক্রান্তি</strong></td><td>মেক্সিকো, মিশর, সৌদি আরব, ভারত, বাংলাদেশ, মায়ানমার, চীন, তাইওয়ান</td></tr>
      <tr><td><strong>মকরক্রান্তি</strong></td><td>চিলি, আর্জেন্টিনা, প্যারাগুয়ে, ব্রাজিল, দক্ষিণ আফ্রিকা, মাদাগাস্কার, অস্ট্রেলিয়া</td></tr>
      <tr><td><strong>মূল মধ্যরেখা (0°)</strong></td><td>যুক্তরাজ্য, ফ্রান্স (প্যারিস), স্পেন, আলজেরিয়া, মালি, ঘানা</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">দ্রাঘিমা, সময় অঞ্চল ও আন্তর্জাতিক তারিখ রেখা (IDL)</h3>
  <ul class="hand-list hand-check">
    <li><strong>মূল মধ্যরেখা (0°):</strong> গ্রিনিচ, লন্ডন (<strong>1884</strong> সালে আন্তর্জাতিক সিদ্ধান্ত)। <strong>মোট দ্রাঘিমা: 360</strong>।</li>
    <li><strong>সময় গণনা:</strong> <strong>15° = 1 ঘণ্টা বা 1° = 4 মিনিট</strong>; বিশ্বে 24টি প্রমাণ সময় অঞ্চল।</li>
    <li><strong>মনে রাখার কৌশল:</strong> <mark>EGA (East Gain Add) | WLS (West Lose Subtract)</mark>।</li>
  </ul>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>প্রমাণ সময়</th><th>দ্রাঘিমা</th><th>GMT থেকে পার্থক্য</th></tr></thead>
        <tbody>
          <tr><td><strong>IST (ভারত)</strong></td><td>82.5° E</td><td>+5 ঘণ্টা 30 মিনিট</td></tr>
          <tr><td><strong>রাশিয়া</strong></td><td>একাধিক</td><td>11টি সময় অঞ্চল</td></tr>
          <tr><td><strong>USA ও কানাডা</strong></td><td>একাধিক</td><td>5টি করে সময় অঞ্চল</td></tr>
          <tr><td><strong>চীন</strong></td><td>একাধিক</td><td>সরকারিভাবে কেবল 1টি সময় অঞ্চল</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <table class="hand-table">
        <thead><tr><th>IDL অতিক্রম (180°)</th><th>ফলাফল</th></tr></thead>
        <tbody>
          <tr><td><strong>পূর্ব &rarr; পশ্চিম (আমেরিকা &rarr; এশিয়া)</strong></td><td>একদিন বাদ (ক্যালেন্ডারে <strong>১ দিন যোগ</strong>)</td></tr>
          <tr><td><strong>পশ্চিম &rarr; পূর্ব (এশিয়া &rarr; আমেরিকা)</strong></td><td>একদিন লাভ (ক্যালেন্ডারে <strong>১ দিন বিয়োগ</strong>)</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <ul class="hand-list">
    <li><strong>IDL:</strong> প্রশান্ত মহাসাগরের মাঝ দিয়ে 180° রেখা; বেরিং প্রণালী, ফিজি, টোঙ্গায় <strong>8 বার বাঁক</strong> নিয়েছে। <strong>সামোয়া (2011):</strong> অস্ট্রেলিয়া ও নিউজিল্যান্ডের সাথে বাণিজ্যের জন্য IDL পূর্বদিকে সরিয়ে নেয়।</li>
    <li><strong>ডেলাইট সেভিং টাইম (DST):</strong> বসন্তে ১ ঘণ্টা এগিয়ে ও শরতে পিছিয়ে দেওয়া হয় (উ. গোলার্ধে মার্চ–এপ্রিল থেকে সেপ–নভে)।</li>
  </ul>
  [[visual:geo-seasons-idl]]

  <h2 class="hand-sec">2.5 চাঁদ (The Moon)</h2>
  <table class="hand-table">
    <thead><tr><th>পরিমাপ</th><th>মান</th></tr></thead>
    <tbody>
      <tr><td><strong>ব্যাস</strong></td><td>3,474 km (পৃথিবীর ~27%)</td></tr>
      <tr><td><strong>গড় দূরত্ব</strong></td><td>3,84,400 km (0.00243 AU)</td></tr>
      <tr><td><strong>অনুভূ / অপভূ</strong></td><td>Perigee = নিকটতম · Apogee = দূরতম (~13% আকার পার্থক্য)</td></tr>
      <tr><td><strong>পৃষ্ঠ মাধ্যাকর্ষণ</strong></td><td><strong>পৃথিবীর 1/6 অংশ</strong></td></tr>
      <tr><td><strong>আবর্তন = পরিক্রমণ</strong></td><td>27.322 দিন (tidally locked — সর্বদা একই দিক দেখা যায়)</td></tr>
      <tr><td><strong>চাঁদের আলো পৌঁছাতে</strong></td><td><strong>1.25 সেকেন্ড</strong></td></tr>
      <tr><td><strong>সর্বোচ্চ শৃঙ্গ</strong></td><td><strong>মাউন্ট লিবনিৎজ (35,000 ফুট)</strong> — দক্ষিণ মেরুর কাছে</td></tr>
      <tr><td><strong>প্রথম মানুষ</strong></td><td>নীল আর্মস্ট্রং ও এডউইন অলড্রিন — <strong>20 জুলাই 1969 (21 জুলাই IST), Apollo 11</strong>; মাইকেল কলিন্স কক্ষপথে ছিলেন</td></tr>
      <tr><td><strong>ঘনত্ব / মুক্তিবেগ</strong></td><td>3.344 g/cm³ · 2.376 km/sec</td></tr>
    </tbody>
  </table>
  <p><strong>চাঁদের কলা:</strong> অমাবস্যা &rarr; শুক্লপক্ষের চাঁদ &rarr; ১ম চতুর্থাংশ &rarr; শুক্ল গিবাস &rarr; পূর্ণিমা &rarr; কৃষ্ণ গিবাস &rarr; শেষ চতুর্থাংশ &rarr; অমাবস্যা।</p>

  <h2 class="hand-sec">2.6 গ্রহণ (Eclipses)</h2>
  <table class="hand-table">
    <thead><tr><th>বৈশিষ্ট্য</th><th>সূর্যগ্রহণ</th><th>চন্দ্রগ্রহণ</th></tr></thead>
    <tbody>
      <tr><td><strong>তিথি</strong></td><td>অমাবস্যা</td><td>পূর্ণিমা</td></tr>
      <tr><td><strong>অবস্থান</strong></td><td>চাঁদ সূর্য ও পৃথিবীর মাঝে</td><td>পৃথিবী সূর্য ও চাঁদের মাঝে</td></tr>
      <tr><td><strong>ছায়া</strong></td><td>প্রচ্ছায়া (Umbra), উপচ্ছায়া (Penumbra)</td><td>পৃথিবীর ছায়া চাঁদে পড়ে</td></tr>
      <tr><td><strong>দৃশ্যমানতা ও সময়কাল</strong></td><td>ছোট অঞ্চল; মাত্র কয়েক মিনিট</td><td>রাতের যেকোনো স্থান; কয়েক ঘণ্টা</td></tr>
      <tr><td><strong>কম/বেশি ঘটা</strong></td><td>নির্দিষ্ট স্থানে কম বার</td><td>বেশি বার দৃশ্যমান</td></tr>
      <tr><td><strong>বিশেষ প্রভাব</strong></td><td><strong>ডায়মন্ড রিং প্রভাব</strong></td><td><strong>ব্লাড মুন</strong> (লালচে আভা)</td></tr>
      <tr><td><strong>প্রতি মাসে হয় না কেন</strong></td><td>চাঁদের কক্ষপথ <strong>5° নত</strong> বলে</td><td>একই কারণ</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">তথ্য · সিজিগি (Syzygy)</span>
    সূর্য, পৃথিবী ও চাঁদের একই সরলরেখায় অবস্থান = <strong>Syzygy</strong>। একই পাশে (সূর্যগ্রহণ) = <strong>Conjunction</strong>। বিপরীত পাশে (চন্দ্রগ্রহণ) = <strong>Opposition</strong>।
  </div>

  <h2 class="hand-sec">2.7 পৃথিবীর চৌম্বক ক্ষেত্র ও ভ্যান অ্যালেন বলয়</h2>
  <ul class="hand-list hand-check">
    <li><strong>ডায়নামো প্রভাব:</strong> ঘূর্ণায়মান তরল বহিঃকেন্দ্র (Fe+Ni) থেকে বিদ্যুৎ ও চৌম্বক ক্ষেত্র। অক্ষ <strong>11.5° নত</strong>; প্রতি <strong>~10 লক্ষ বছরে</strong> দিক উল্টে যায়।</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>বৈশিষ্ট্য</th><th>বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>ক্ষেত্রের শক্তি</strong></td><td>মেরুতে সর্বাধিক; নিরক্ষরেখায় সর্বনিম্ন</td></tr>
      <tr><td><strong>উত্তর চৌম্বক মেরু</strong></td><td>আর্কটিক মহাসাগরে, কানাডা থেকে সাইবেরিয়ার দিকে সরছে (<strong>~86°N, 140°E, 2025</strong>)</td></tr>
      <tr><td><strong>দক্ষিণ চৌম্বক মেরু</strong></td><td>অ্যান্টার্কটিকার উপকূলে, অস্ট্রেলিয়ার দক্ষিণে (<strong>~64°S, 135°E</strong>)</td></tr>
      <tr><td><strong>চৌম্বক নতি (Dip)</strong></td><td>মেরুতে 90°; চৌম্বক নিরক্ষরেখায় 0°</td></tr>
      <tr><td><strong>চৌম্বক নিরক্ষরেখা</strong></td><td><strong>থুম্বা, দক্ষিণ ভারত</strong> (ISRO স্পেস রিসার্চ সেন্টার)</td></tr>
    </tbody>
  </table>
  <p><strong>সৌর বায়ু:</strong> ~400 km/sec আয়নিত গ্যাস। <strong>Bow Shock</strong> দ্বারা প্রতিহত হয়ে <strong>Magnetosphere</strong> তৈরি হয়। <strong>ভ্যান অ্যালেন বলয়:</strong> অন্তঃ (~650–10,000 km, প্রোটন) ও বহিঃ (~10,000–65,000 km, ইলেকট্রন) — ১৯৫০-এর দশকের শেষে আবিষ্কৃত; অরোরা ও <em>South Atlantic Anomaly</em>-এর কারণ।</p>

  <h2 class="hand-sec">2.8 জোয়ার-ভাটা (Tides)</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>কারণ:</strong> চাঁদ (প্রধান) ও সূর্যের (গৌণ) মহাকর্ষ বল। দিনে <strong>২টি উচ্চ ও ২টি নিম্ন জোয়ার</strong>; চক্রের ব্যবধান <strong>~12 ঘ 25 মিনিট</strong>।</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>কখন ঘটে</th><th>প্রভাব</th><th>পর্যায়কাল</th></tr></thead>
    <tbody>
      <tr><td><strong>ভরা কোটাল (Spring)</strong></td><td>অমাবস্যা ও পূর্ণিমা (সরলরেখায়)</td><td>সর্বোচ্চ জোয়ার সীমা</td><td>মাসে ২ বার</td></tr>
      <tr><td><strong>মরা কোটাল (Neap)</strong></td><td>১ম ও ৩য় চতুর্থাংশ (90° কোণ)</td><td>সর্বনিম্ন জোয়ার সীমা</td><td>মাসে ২ বার</td></tr>
      <tr><td><strong>কিং টাইড (King)</strong></td><td>বিশেষ মহাকর্ষীয় অবস্থান</td><td>অস্বাভাবিক উচ্চ জোয়ার</td><td>বছরে কয়েকবার</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>ফ্রিকোয়েন্সি ধরন</th><th>দৈনিক চক্র</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>অর্ধ-দৈনিক (Semidiurnal)</strong></td><td>২টি সমান উচ্চ + ২টি নিম্ন</td><td>USA আটলান্টিক উপকূল</td></tr>
      <tr><td><strong>দৈনিক (Diurnal)</strong></td><td>১টি উচ্চ + ১টি নিম্ন</td><td>মেক্সিকো উপসাগর</td></tr>
      <tr><td><strong>মিশ্র (Mixed)</strong></td><td>২টি অসমান উচ্চ + ২টি নিম্ন</td><td>USA প্রশান্ত ও ভারতের বেশিরভাগ উপকূল</td></tr>
    </tbody>
  </table>
  <ul class="hand-list">
    <li><strong>বিশ্বের সর্বাধিক জোয়ার সীমা:</strong> <strong>বে অব ফান্ডি, কানাডা</strong> — ~6 ঘণ্টায় <strong>16 m (53 ফুট)</strong> ওঠানামা।</li>
    <li><strong>জোয়ারী বান:</strong> আমাজন নদীর বান = <strong>পোরোরোকা (Pororoca)</strong>।</li>
  </ul>
  <div class="hand-oval-green">
    <strong>নোট · জোয়ার-ভাটার গুরুত্ব</strong>
    বন্দরে জাহাজ চলাচল, জোয়ার শক্তি উৎপাদন, সামুদ্রিক বাস্তুতন্ত্র; প্রতি <strong>29.5 দিনে</strong> ২টি ভরা কোটাল ও ২টি মরা কোটাল ঘটে।
  </div>
</div>`;

const EN_TAKEAWAYS = [
  "Earth = oblate spheroid / geoid; densest planet (5.52 g/cm³); Eq. Ø 12,756 km, Polar Ø 12,714 km (~42 km diff).",
  "Perihelion ~3 January (closest, ~147M km); Aphelion ~4 July (farthest, ~152M km).",
  "Summer solstice 21 June (Tropic of Cancer); winter solstice 22 December (Tropic of Capricorn).",
  "Equinoxes: 21 March and 23 September — day = night everywhere.",
  "15° longitude = 1 hour; 1° = 4 minutes; IST meridian = 82.5°E (GMT + 5:30).",
  "Crossing IDL travelling west (America → Asia): add a day; travelling east: subtract a day.",
  "Solar eclipse = New Moon (Conjunction); lunar eclipse = Full Moon (Opposition).",
  "Spring tides at New & Full Moon; neap tides at quarter Moons; largest tidal range = Bay of Fundy (~16 m).",
];

const BN_TAKEAWAYS = [
  "পৃথিবী = অভিগত গোলক / জিওড; সর্বাধিক ঘনত্ব (5.52 g/cm³); নিরক্ষীয় ব্যাস 12,756 km, মেরু ব্যাস 12,714 km (~42 km পার্থক্য)।",
  "অনুসূর ~3 জানুয়ারি (নিকটতম, ~147M km); অপসূর ~4 জুলাই (দূরতম, ~152M km)।",
  "কর্কট সংক্রান্তি 21 জুন (কর্কটক্রান্তি); মকর সংক্রান্তি 22 ডিসেম্বর (মকরক্রান্তি)।",
  "বিষুব: 21 মার্চ ও 23 সেপ্টেম্বর — সর্বত্র দিন = রাত।",
  "15° দ্রাঘিমা = 1 ঘণ্টা; 1° = 4 মিনিট; IST = 82.5°E (GMT + 5:30)।",
  "IDL পশ্চিমদিকে (আমেরিকা → এশিয়া) অতিক্রম করলে ১ দিন যোগ; পূর্বদিকে ১ দিন বিয়োগ।",
  "সূর্যগ্রহণ = অমাবস্যা (Conjunction); চন্দ্রগ্রহণ = পূর্ণিমা (Opposition)।",
  "ভরা কোটাল অমাবস্যা ও পূর্ণিমায়; মরা কোটাল চতুর্থাংশে; সর্বাধিক জোয়ার সীমা = বে অব ফান্ডি (~16 m)।",
];

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  try {
    const res = await pool.query(
      "SELECT bn_content FROM learning_chapters WHERE id = 'ch-physgeo-02'"
    );
    if (!res.rows[0]) throw new Error("ch-physgeo-02 not found");
    const nextBn = {
      ...(res.rows[0].bn_content || {}),
      contentHtml: BN_HTML,
      keyTakeaways: BN_TAKEAWAYS,
    };

    await pool.query(
      `UPDATE learning_chapters
          SET content_html = $1,
              key_takeaways = $2::jsonb,
              bn_content = $3::jsonb,
              read_time_minutes = 20,
              updated_at = NOW()
        WHERE id = 'ch-physgeo-02'`,
      [EN_HTML, JSON.stringify(EN_TAKEAWAYS), JSON.stringify(nextBn)]
    );

    const check = (await pool.query(
      "SELECT content_html, bn_content, jsonb_array_length(quiz) AS en_q, jsonb_array_length(bn_content->'quiz') AS bn_q FROM learning_chapters WHERE id = 'ch-physgeo-02'"
    )).rows[0];

    const enH2 = [...check.content_html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((x) => x[1].replace(/<[^>]+>/g, "").trim());
    const bnH2 = [...check.bn_content.contentHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((x) => x[1].replace(/<[^>]+>/g, "").trim());

    console.log("EN chars:", check.content_html.length, "| BN chars:", check.bn_content.contentHtml.length);
    console.log("EN quiz:", check.en_q, "| BN quiz:", check.bn_q);
    console.log("EN h2 headings (should be 8, unique):", enH2.length, enH2);
    console.log("BN h2 headings (should be 8, unique):", bnH2.length, bnH2);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
