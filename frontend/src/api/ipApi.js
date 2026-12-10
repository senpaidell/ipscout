const OFFLINE_MESSAGE = "Could not reach the IPScout server. Start it with: py server.py";

// Fetch from backend
export async function fetchFromBackend(url) {
  let reply;
  try {
    reply = await fetch(url);
  } catch {
    throw new Error(OFFLINE_MESSAGE);
  }

  let jsonData;
  try {
    jsonData = await reply.json();
  } catch {
    throw new Error(OFFLINE_MESSAGE);
  }
  if (jsonData.error) {
    throw new Error(jsonData.error);
  }
  return jsonData;
}

// Fetch my IP
export function fetchMyIp() {
  return fetchFromBackend("/api/ip");
}

// Fetch IP or domain
export function fetchLookup(query) {
  return fetchFromBackend("/api/lookup?q=" + encodeURIComponent(query));
}

// Fetch subnet
export function fetchSubnetDetails(cidr) {
  return fetchFromBackend("/api/subnet?cidr=" + encodeURIComponent(cidr));
}
