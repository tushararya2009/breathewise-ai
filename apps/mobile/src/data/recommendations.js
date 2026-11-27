export const INDOOR_TIPS = [
  {
    label: "SOURCE CONTROL",
    title: "Reduce smoke and particles at the source",
    detail: "Avoid smoking or vaping indoors, burning incense or candles, and spraying aerosols. Use damp wiping or mopping to pick up settled dust.",
    why: "Removing or reducing sources is a first step for improving indoor air.",
  },
  {
    label: "COOKING",
    title: "Use an exhaust fan that vents outdoors",
    detail: "If you have one, run the kitchen exhaust while cooking and for 10–20 minutes afterwards. If there is no outdoor vent, ventilate only when outdoor air is cleaner and it is safe to do so.",
    why: "Cooking can create indoor particles; ventilation can help remove them when outdoor air is suitable.",
  },
  {
    label: "VENTILATION",
    title: "Choose window timing carefully",
    detail: "During a pollution episode, limit outdoor air coming in when it is visibly dusty or outdoor air is poor. Air the room when outdoor air is cleaner and conditions are safe.",
    why: "Outdoor air can either dilute indoor pollution or bring more pollution inside, depending on conditions.",
  },
  {
    label: "FILTRATION",
    title: "If using a purifier, size it for the room",
    detail: "Prefer a mechanical HEPA filter or a unit with a published smoke CADR appropriate for the room. Keep airflow clear and replace filters as the maker directs. Avoid ozone generators in occupied rooms.",
    why: "Portable filtration can reduce particles, but it does not remove every pollutant or replace source control and appropriate ventilation.",
  },
];

export function getDailyPlan(aqi) {
  if (aqi >= 401) {
    return {
      title: "Keep the day flexible and reduce exposure.",
      detail: "Choose indoor activities, reduce unnecessary outdoor time, and check an official current source before travel or exercise.",
      why: "This sample is in the Severe band on India’s AQI scale; actual decisions need current local information.",
    };
  }
  if (aqi >= 301) {
    return {
      title: "Shift strenuous activity indoors.",
      detail: "Plan a lower-exposure day, keep outdoor trips brief where practical, and check a current official reading before heading out.",
      why: "This sample is in the Very Poor band on India’s AQI scale.",
    };
  }
  if (aqi >= 201) {
    return {
      title: "Choose a lower-exposure routine.",
      detail: "For this Poor-band sample, consider an indoor activity instead of strenuous outdoor exercise. Combine errands and choose shared transport when practical.",
      why: "Fewer separate car trips can lower tailpipe emissions, while reducing strenuous outdoor time can lower exposure.",
    };
  }
  if (aqi >= 101) {
    return {
      title: "Check conditions before outdoor plans.",
      detail: "Sensitive household members may prefer a lighter outdoor plan. Choose shared transport or combine errands if it fits.",
      why: "India’s Moderate band can affect people with lung or heart disease, children, and older adults.",
    };
  }
  return {
    title: "Keep good habits going.",
    detail: "Use shared transport when convenient, keep cooking ventilation working, and check current conditions if anyone in the household is sensitive.",
    why: "Routine source control and lower-emission travel choices can help over time.",
  };
}

export function getLocalAdvice(question) {
  const text = String(question || "").toLowerCase();
  if (/cook|kitchen|smoke|incense|candle|purifier|filter|window|ventilat|dust|inside|indoor/.test(text)) {
    return "Start by reducing indoor sources such as smoke, incense, candles, and aerosols. Use an exhaust fan that vents outdoors while cooking if you have one. Ventilate only when outdoor air is cleaner and it is safe; a correctly sized mechanical filter can supplement these steps.";
  }
  if (/bus|metro|commut|school|trip|car|travel|errand|route|walk|cycle/.test(text)) {
    return "If the route and access work for your household, replace one solo-car trip with metro or bus, share a ride, or combine errands. On poor-air days, avoid strenuous outdoor activity and check a current official AQI source before making plans. The impact estimate counts only assumed car tailpipe CO₂.";
  }
  if (/child|children|older|asthma|heart|lung|symptom|breath/.test(text)) {
    return "Keep the plan flexible: reduce strenuous outdoor activity on poor-air days and check an official current reading. For personal symptoms or medical decisions, contact a qualified health professional; this app cannot assess individual risk.";
  }
  return "For today, start with one change that fits your home: reduce indoor smoke sources, use an outdoor-vented kitchen exhaust if available, and ventilate only when outdoor air is cleaner and safe. For travel, combine errands or use shared transport where practical.";
}

