export function categoryForIndianAqi(value) {
  if (!Number.isFinite(value) || value < 0 || value > 500) return "Unknown";
  if (value <= 50) return "Good";
  if (value <= 100) return "Satisfactory";
  if (value <= 200) return "Moderate";
  if (value <= 300) return "Poor";
  if (value <= 400) return "Very Poor";
  return "Severe";
}

export const DEMO_AQI = Object.freeze({
  value: 285,
  category: categoryForIndianAqi(285),
  city: "Delhi, India",
  source: "BreatheWise illustrative sample",
  observedAt: null,
  isLive: false,
  note: "Illustrative demo data only. No live AQI source is connected.",
});

