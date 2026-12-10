import { useState } from "react";
import { useIpRequest } from "../api/useIpRequest.js";
import IpResults from "../components/IpResults.jsx";
import IpResultsSkeleton from "../components/IpResultsSkeleton.jsx";
import SampleIps from "../components/SampleIps.jsx";

// Look Up page
export default function LookUpView({ onLookup }) {
  const [input, setInput] = useState("");
  const { data, error, isLoading, loadLookup } = useIpRequest(onLookup);

  // Submit lookup
  function submitLookup(event) {
    event.preventDefault();
    loadLookup(input.trim());
  }

  // Sample lookup
  function pickSample(sample) {
    setInput(sample);
    loadLookup(sample);
  }

  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Look up an IP or domain</h1>
        <form className="lookup-form" onSubmit={submitLookup}>
          <input className="lookup-input" aria-label="IP address or domain name" placeholder="8.8.8.8 or google.com" value={input} onChange={(event) => setInput(event.target.value)} />
          <button className="lookup-button" type="submit" aria-label="Look up" aria-busy={isLoading} disabled={isLoading}>
            <span className={isLoading ? "lookup-label-hidden" : undefined}>Look up</span>
            {isLoading && <span className="button-spinner" />}
          </button>
        </form>
        <SampleIps isDisabled={isLoading} onPick={pickSample} />
        {error && <p className="error-message" role="alert">{error}</p>}
      </section>
      {isLoading && <IpResultsSkeleton />}
      {data && <IpResults data={data} onAgain={() => loadLookup(data.domain || data.ip)} />}
    </>
  );
}
