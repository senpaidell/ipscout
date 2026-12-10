// Detail fields
export function buildIpDetails(data) {
  const get = (key) => data[key] || "N/A";

  return [
    { label: "ISP", value: get("org") },
    { label: "ASN", value: get("asn") },
    { label: "Network", value: get("network") },
    { label: "City", value: get("city") },
    { label: "Region", value: get("region") },
    { label: "Country", value: get("country_name") + " (" + get("country_code") + ")" },
    { label: "Postal Code", value: get("postal") },
    { label: "Timezone", value: get("timezone") + " (UTC " + get("utc_offset") + ")" },
    { label: "Coordinates", value: get("latitude") + ", " + get("longitude") },
  ];
}

// Coordinates check
export function hasCoordinates(data) {
  return Number.isFinite(data.latitude) && Number.isFinite(data.longitude);
}

// Place label
export function buildPlaceLabel(data) {
  const parts = [data.city, data.country_name].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : data.ip;
}
