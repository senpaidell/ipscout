import { useState } from "react";
import FeatureCard from "../components/FeatureCard.jsx";
import { fetchSubnetDetails } from "../api/ipApi.js";

const SAMPLE_SUBNETS = ["192.168.1.0/24", "10.0.0.0/8", "172.16.5.77/20", "2001:db8::/64"];

// Subnet page
export default function SubnetView() {
  const [input, setInput] = useState("");
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Run calculation
  async function runCalculation(text) {
    setInput(text);
    setDetails(null);
    setError("");
    setIsLoading(true);
    try {
      setDetails(await fetchSubnetDetails(text));
    } catch (err) {
      setError(err.message);
    }
    setIsLoading(false);
  }

  // Submit form
  function submitSubnet(event) {
    event.preventDefault();
    runCalculation(input.trim());
  }

  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Subnet calculator</h1>
        <p className="hero-subline">Type an IPv4 or IPv6 subnet in CIDR form. Calculated by the Python backend, no API needed.</p>
        <form className="lookup-form" onSubmit={submitSubnet}>
          <input className="lookup-input" aria-label="Subnet in CIDR form" placeholder="192.168.1.0/24" value={input} onChange={(event) => setInput(event.target.value)} />
          <button className="lookup-button" type="submit" disabled={isLoading}>Calculate</button>
        </form>
        <div className="sample-ips">
          {SAMPLE_SUBNETS.map((sample) => (
            <button key={sample} className="sample-ip" disabled={isLoading} onClick={() => runCalculation(sample)}>{sample}</button>
          ))}
        </div>
        {error && <p className="error-message" role="alert">{error}</p>}
      </section>
      {details && (
        <section className="results">
          <FeatureCard title={details["Network"]} body={details["Usable Hosts"] + " usable hosts"} isDark />
          <div className="card-grid">
            {Object.entries(details).slice(1).map(([label, value]) => (
              <FeatureCard key={label} title={label} body={value} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
