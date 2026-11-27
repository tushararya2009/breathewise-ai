// Demonstration placeholder only. Replace with a documented, locally appropriate
// fleet emission factor before making quantitative claims in a public deployment.
export const DEFAULT_CAR_CO2_KG_PER_KM = 0.18;

export function calculateImpact(distanceKm, factor = DEFAULT_CAR_CO2_KG_PER_KM) {
  const parsedKm = Number(distanceKm);
  const parsedFactor = Number(factor);
  const km = Number.isFinite(parsedKm) && parsedKm > 0 ? Math.min(parsedKm, 500) : 0;
  const safeFactor = Number.isFinite(parsedFactor) && parsedFactor >= 0 ? parsedFactor : 0;

  return {
    km,
    factorKgPerKm: safeFactor,
    kgCO2: km * safeFactor,
  };
}

