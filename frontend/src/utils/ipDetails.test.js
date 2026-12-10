import { describe, it, expect } from "vitest";
import { buildIpDetails, buildPlaceLabel, hasCoordinates } from "./ipDetails.js";

// Detail field tests
describe("buildIpDetails", () => {
  it("builds rows from API data", () => {
    const rows = buildIpDetails({ org: "Google LLC", country_name: "United States", country_code: "US" });
    expect(rows.find((row) => row.label === "ISP").value).toBe("Google LLC");
    expect(rows.find((row) => row.label === "Country").value).toBe("United States (US)");
  });

  it("shows N/A for missing fields", () => {
    const rows = buildIpDetails({});
    expect(rows.find((row) => row.label === "City").value).toBe("N/A");
  });
});

// Map helper tests
describe("hasCoordinates", () => {
  it("needs both numbers to show a map", () => {
    expect(hasCoordinates({ latitude: 37.42, longitude: -122.08 })).toBe(true);
    expect(hasCoordinates({ latitude: 37.42 })).toBe(false);
    expect(hasCoordinates({ latitude: "N/A", longitude: "N/A" })).toBe(false);
  });
});

describe("buildPlaceLabel", () => {
  it("uses the city and country, or the IP", () => {
    expect(buildPlaceLabel({ ip: "8.8.8.8", city: "Mountain View", country_name: "United States" })).toBe("Mountain View, United States");
    expect(buildPlaceLabel({ ip: "8.8.8.8" })).toBe("8.8.8.8");
  });
});
