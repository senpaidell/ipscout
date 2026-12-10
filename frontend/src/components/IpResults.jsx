import FeatureCard from "./FeatureCard.jsx";
import IpMap from "./IpMap.jsx";
import { buildIpDetails, buildPlaceLabel, hasCoordinates } from "../utils/ipDetails.js";

// IP results
export default function IpResults({ data, onAgain }) {
  return (
    <section className="results">
      <FeatureCard title={data.ip} body={data.domain ? data.domain + " · " + data.version : data.version} isDark />
      <div className="card-grid">
        {buildIpDetails(data).map((detail) => (
          <FeatureCard key={detail.label} title={detail.label} body={detail.value} />
        ))}
      </div>
      {hasCoordinates(data) && <IpMap latitude={data.latitude} longitude={data.longitude} label={buildPlaceLabel(data)} />}
      <button className="action-pill" onClick={onAgain}>Again</button>
    </section>
  );
}
