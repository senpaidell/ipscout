import { useState } from "react";
import { fetchLookup, fetchMyIp } from "./ipApi.js";

// IP request
export function useIpRequest(onLookup = () => {}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Run request
  async function runRequest(getData) {
    setData(null);
    setError("");
    setIsLoading(true);
    try {
      const jsonData = await getData();
      setData(jsonData);
      onLookup(jsonData);
    } catch (err) {
      setError(err.message);
    }
    setIsLoading(false);
  }

  // Load my IP
  function loadMyIp() {
    return runRequest(fetchMyIp);
  }

  // Load IP or domain
  function loadLookup(query) {
    return runRequest(() => fetchLookup(query));
  }

  return { data, error, isLoading, loadMyIp, loadLookup };
}
