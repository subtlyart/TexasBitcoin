import { ConferenceDates } from "./conference-record";
import { coordinateSource, meetupRegions } from "@/lib/cities";
import { conferences, conferenceStatus, formatVerified, isHeld, meetups } from "@/lib/events";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

// Label positions are page coordinates. Geographic points use the mining map projection.
const labels: Record<string, [number, number, "start" | "end"]> = {
  austin: [126, 117, "end"], "dallas-fort-worth": [313, 60, "end"],
  "east-texas": [260, 102, "start"], houston: [267, 149, "start"], "san-antonio": [128, 171, "end"],
  "el-paso": [12, 78, "start"], "rio-grande-valley": [197, 219, "start"],
};

export function EventAtlas() {
  const reported = new Set(meetups.map(group => group.cadence));
  const cadences = [...new Set(["Weekly", "Biweekly", "Monthly", ...reported])].filter(cadence => reported.has(cadence));
  const maxGroups = Math.max(1, ...meetupRegions.map(m => m.groups.length));
  return <div className="event-atlas">
    <div>
      <h2 id="meetup-atlas" tabIndex={-1} className="plate-title scroll-mt-24">Texas meetup geography</h2>
      <figure aria-label="Linked Texas metro map">
        <div className="metro-chart">
        <svg width="360" height="252" viewBox="0 0 360 252" role="group" aria-labelledby="map-title map-desc">
          <title id="map-title">Texas metro hubs</title>
          <desc id="map-desc">Choose a city to narrow the directory. Filled marker area represents verified groups. Hollow markers indicate none verified.</desc>
          <g transform="translate(31 5) scale(.32)"><path d={TEXAS_BORDER_PATH} fill="var(--surface-2)" stroke="var(--muted)" vectorEffect="non-scaling-stroke"/></g>
          {meetupRegions.map(({hub: city, groups}) => {
            const [px,py] = projectTexasPoint(city.point.lat, city.point.lng);
            const x = 31 + px * .32, y = 5 + py * .32;
            const [lx,ly,align] = labels[city.slug];
            const count = groups.length;
            const detail = `${count} ${count === 1 ? "group" : "groups"} · Verified ${formatVerified(city.last_verified)}`;
            return <a key={city.slug} href={`#${city.slug}`} tabIndex={0} aria-label={`${city.name}: ${detail}`}>
              <title>{`${city.name} · ${detail}`}</title>
              <path d={`M${x} ${y} L${lx} ${ly+4}`} fill="none" stroke="var(--muted)" strokeWidth=".8"/>
              <circle cx={x} cy={y} r={count ? 4.5*Math.sqrt(count) : 3.5} fill={count ? "var(--star)" : "var(--background)"} stroke="var(--foreground)"/>
              <text x={lx} y={ly} textAnchor={align}>{city.name}</text>
              <circle cx={x} cy={y} r="11" fill="transparent"/>
              <text className="metro-detail" x="12" y="245">{detail}</text>
            </a>;
          })}
        </svg>
        </div>
        <figcaption className="plate-note"><strong>Reading the map.</strong> Larger circles mark more verified groups. A hollow circle means none are listed. Dallas represents DFW, Longview represents East Texas, and McAllen represents the Valley. <a href={coordinateSource}>Census place points</a></figcaption>
      </figure>
    </div>
    <div>
      <h2 className="plate-title">Recurring meetup cadence</h2>
      <table className="cadence-grid"><caption className="sr-only">Verified group counts by region and organizer cadence</caption>
        <thead><tr><th scope="col">Region</th>{cadences.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{meetupRegions.map(({name,groups}) => <tr key={name}><th scope="row">{name}</th>
          {cadences.map(c => { const count = groups.filter(m => m.cadence === c).length;
            return <td key={c}><span className={count ? "cadence-count" : undefined}>{count}</span><span aria-hidden="true" className="cadence-bar" style={{ width: (100 * count / maxGroups) + "%" }} /></td>;
          })}</tr>)}</tbody>
      </table>
      <p className="plate-note">Each group is counted once. “Recurring” means the directory has no more specific interval.</p>
    </div>
  </div>;
}

const months = Array.from({length: 12}, (_, index) => new Intl.DateTimeFormat("en", {month: "short",timeZone:"UTC"}).format(new Date(Date.UTC(2000,index,1))));

export function ConferenceCalendar() {
  const dated = conferences.filter(e => e.start_date && e.end_date);
  const years = [...new Set(dated.flatMap(e => {
    const first = Number(e.start_date!.slice(0,4)), last = Number(e.end_date!.slice(0,4));
    return Array.from({length:last-first+1}, (_,i) => first+i);
  }))].sort();
  return <div className="conference-calendar" aria-label="Conference calendar">
    {years.map(year => <section key={year} aria-label={`${year} conference months`}>
      <h3 className="font-display text-xl">{year}</h3>
      <div className="month-ruler" aria-hidden="true">{months.map(m => <span key={m}>{m}</span>)}</div>
      {dated.filter(e => e.start_date!.slice(0,4) <= String(year) && e.end_date!.slice(0,4) >= String(year)).map(e => (
        <div key={e.url} className="calendar-row">
          <p>{e.name} <span>· {isHeld(e) ? "Edition held · Awaiting next dates" : conferenceStatus(e)} · <ConferenceDates start={e.start_date!} end={e.end_date!} /></span></p>
          <div className="month-track" aria-hidden="true">{months.map((m,i) => {
            const ym = year + "-" + String(i+1).padStart(2,"0");
            const active = e.start_date!.slice(0,7)<=ym && ym<=e.end_date!.slice(0,7);
            return <span key={m} data-state={active ? (isHeld(e) ? "held" : "confirmed") : undefined}/>;
          })}</div>
        </div>
      ))}
    </section>)}
    {conferences.filter(e => !e.start_date || !e.end_date).map(e => <p className="plate-note" key={e.url}>{e.name} · {e.announced_window ?? e.edition_year} · Exact dates pending</p>)}
  </div>;
}
