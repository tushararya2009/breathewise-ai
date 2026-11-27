const sampleValue = 285;

export function categoryForIndianAqi(value) {
  if (!Number.isFinite(value) || value < 0 || value > 500) return "Unknown";
  if (value <= 50) return "Good";
  if (value <= 100) return "Satisfactory";
  if (value <= 200) return "Moderate";
  if (value <= 300) return "Poor";
  if (value <= 400) return "Very Poor";
  return "Severe";
}

// The starter deliberately exposes only this demo provider. Do not replace it
// with scraping or an undocumented endpoint. Add a server-side adapter for a
// source you are authorized to use, then preserve the validation below.
export const demoAqiProvider = {
  async getLatest() {
    return {
      value: sampleValue,
      category: categoryForIndianAqi(sampleValue),
      city: "Delhi, India",
      station: null,
      pollutants: [],
      source: "BreatheWise illustrative sample",
      observedAt: null,
      isLive: false,
      note: "Illustrative demo data only. No live AQI source is connected.",
    };
  },
};

export async function getValidatedAqiSnapshot(provider = demoAqiProvider) {
  const snapshot = await provider.getLatest();
  if (!snapshot || !Number.isFinite(snapshot.value) || snapshot.value < 0 || snapshot.value > 500) {
    throw new Error("AQI provider returned an invalid index.");
  }
  if (snapshot.isLive === true) {
    if (typeof snapshot.source !== "string" || !snapshot.source.trim()) {
      throw new Error("A live AQI result must identify its source.");
    }
    if (typeof snapshot.observedAt !== "string" || !Number.isFinite(Date.parse(snapshot.observedAt))) {
      throw new Error("A live AQI result must include a valid observation timestamp.");
    }
  }
  return {
    ...snapshot,
    category: categoryForIndianAqi(snapshot.value),
  };
}

