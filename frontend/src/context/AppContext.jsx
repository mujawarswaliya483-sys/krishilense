import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  getHealth, 
  getOptions, 
  getModelCard, 
  getMarketReport, 
  createAdvisory, 
  submitHarvestFeedback 
} from "../api/endpoints";
import { transformAdvisoryData } from "../data";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [profile, setProfileState] = useState(() => {
    try {
      const saved = localStorage.getItem("farmerProfile");
      return saved ? JSON.parse(saved) : { name: "Farmer", mobile: "", location: "Miraj, Sangli" };
    } catch {
      return { name: "Farmer", mobile: "", location: "Miraj, Sangli" };
    }
  });

  const setProfile = (next) => {
    setProfileState(next);
    try {
      localStorage.setItem("farmerProfile", JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const [options, setOptions] = useState({
    talukas: [
      "Atpadi", "Jath", "Kadegaon", "Kavathe Mahankal", "Khanapur",
      "Miraj", "Palus", "Shirala", "Tasgaon", "Walwa"
    ],
    crops: ["Soybean"],
    soils: [
      "Deep black (heavy)", "Medium black", "Alluvial / sandy loam", 
      "Shallow / murum", "Red / laterite"
    ],
    varieties: {
      "early": "Early (~90 days)",
      "medium": "Medium (~100 days)",
      "late": "Late (~110 days)"
    }
  });

  const [health, setHealth] = useState(null);
  const [modelCard, setModelCard] = useState(null);
  const [marketReport, setMarketReport] = useState(null);
  const [rawAdvisory, setRawAdvisory] = useState(null);
  const [uiData, setUiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('krishilens_lang') || 'en';
  });

  // Initial load: fetch options, health, market & trigger baseline advisory
  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        const [optRes, healthRes, marketRes, cardRes] = await Promise.allSettled([
          getOptions(),
          getHealth(),
          getMarketReport(),
          getModelCard()
        ]);

        if (!mounted) return;

        if (optRes.status === "fulfilled" && optRes.value) {
          setOptions(optRes.value);
        }
        if (healthRes.status === "fulfilled" && healthRes.value) {
          setHealth(healthRes.value);
        }
        if (marketRes.status === "fulfilled" && marketRes.value) {
          setMarketReport(marketRes.value);
        }
        if (cardRes.status === "fulfilled" && cardRes.value) {
          setModelCard(cardRes.value);
        }

        // Parse taluka from profile location
        const profileTaluka = profile?.location ? profile.location.split(',')[0].trim() : "Miraj";

        // Run default baseline advisory for Sangli
        const defaultReq = {
          name: profile?.name || "Ramesh Patil",
          taluka: profileTaluka,
          crop: "Soybean",
          sowing_date: "2026-06-20",
          soil: "Medium black",
          variety: "medium",
          acres: 5,
          storage_cost: 15,
          interest_rate: 0.01
        };

        const advRes = await createAdvisory(defaultReq);
        if (mounted && advRes) {
          setRawAdvisory(advRes);
          setUiData(transformAdvisoryData(advRes));
        }
      } catch (err) {
        console.warn("Backend initialization notice:", err);
      }
    }

    init();
    return () => { mounted = false; };
  }, []);

  const runAdvisory = async (formValues) => {
    setLoading(true);
    setError(null);
    try {
      const rawReq = uiData?.raw?.request || {};
      
      const parsedAcres = Number(formValues.acres) || Number((formValues.area || '').toString().split(' ')[0]) || Number(rawReq.acres) || 5;
      const parsedStorageCost = formValues.storage_cost !== undefined ? Number(formValues.storage_cost) : (rawReq.storage_cost ?? 15);
      
      let parsedInterest = formValues.interest_rate !== undefined ? Number(formValues.interest_rate) : (rawReq.interest_rate ?? 0.01);
      if (parsedInterest > 0.1) { // Convert percentage (e.g. 0.5 or 1.0) to decimal (0.005 or 0.01)
        parsedInterest = parsedInterest / 100;
      }

      const payload = {
        name: formValues.name || profile.name || rawReq.name || "Farmer",
        taluka: formValues.taluka || rawReq.taluka || "Miraj",
        crop: formValues.crop || rawReq.crop || "Soybean",
        sowing_date: formValues.sowing_date || formValues.sowingDate || formValues.sowing || rawReq.sowing_date || "2026-06-20",
        soil: formValues.soil || rawReq.soil || "Medium black",
        variety: formValues.variety || rawReq.variety || "medium",
        acres: parsedAcres,
        storage_cost: parsedStorageCost,
        interest_rate: parsedInterest
      };

      try {
        const res = await createAdvisory(payload);
        setRawAdvisory(res);
        const transformed = transformAdvisoryData(res);
        setUiData(transformed);
        localStorage.setItem("farmerAdvisory", JSON.stringify(res));
        setLoading(false);
        return transformed;
      } catch (apiErr) {
        if (apiErr?.status !== 0) {
          throw apiErr;
        }
        // Offline fallback when backend server is not running (mirrors sangli_soy_model.py formulas)
        const SOIL_FACTORS = {
          "Deep black (heavy)": { f: 1.00, note: "Holds water well. Risk is waterlogging in heavy rain – use broad-bed-furrow / drainage channels." },
          "Medium black": { f: 0.97, note: "Good all-round soil. Keep moisture during flowering and pod filling." },
          "Alluvial / sandy loam": { f: 0.97, note: "Drains fast. Needs frequent light irrigation in dry spells; split fertiliser doses." },
          "Shallow / murum": { f: 0.85, note: "Low water-holding. High risk in dry spells – use mulch/organic matter and protective irrigation if possible." },
          "Red / laterite": { f: 0.90, note: "Often acidic and low in organic matter. Do a soil test; add FYM/compost, lime only if the test recommends it." }
        };
        const soilInfo = SOIL_FACTORS[payload.soil] || SOIL_FACTORS["Medium black"];
        const varKey = String(payload.variety || "medium").toLowerCase().split(" ")[0].replace("(", "");
        const baseDays = varKey === "early" ? 90 : varKey === "late" ? 110 : 100;
        const sowingDateObj = new Date(payload.sowing_date);
        const sowingMs = Number.isNaN(sowingDateObj.getTime()) ? Date.now() : sowingDateObj.getTime();
        // Late sowing after Jul 15 shortens duration slightly (mirrors HarvestModel)
        const jul15 = new Date(sowingDateObj.getFullYear(), 6, 15).getTime();
        const lateAdj = sowingMs > jul15 ? -Math.min(10, Math.round(((sowingMs - jul15) / 86400000) * 0.25)) : 0;
        const durationDays = baseDays + lateAdj;

        const fmtDate = (ms) => new Date(ms).toISOString().slice(0, 10);
        const expectedMs = sowingMs + durationDays * 86400000;
        const nowMs = Date.now();
        const das = Math.round((nowMs - sowingMs) / 86400000);
        const daysToHarvest = Math.round((expectedMs - nowMs) / 86400000);
        const progress = durationDays > 0 ? das / durationDays : 0;

        let cropStage = "Maturity / harvest";
        let stageTip = "Harvest when ~95% of pods turn brown and leaves drop. Delay causes pod shattering and losses.";
        if (das < 0) {
          cropStage = "Planned (pre-sowing)";
          stageTip = "Prepare seedbed and treat seeds with Rhizobium & Trichoderma before sowing.";
        } else if (progress <= 0.08) {
          cropStage = "Germination";
          stageTip = "Check even germination; re-sow gaps within ~7–10 days. Seed treatment protects young plants.";
        } else if (progress <= 0.35) {
          cropStage = "Vegetative growth";
          stageTip = "First weeding / inter-culture by ~20–30 days after sowing. Watch for leaf-eating caterpillars and stem pests.";
        } else if (progress <= 0.50) {
          cropStage = "Flowering";
          stageTip = "Moisture stress matters most now – irrigate if there is a dry spell. Scout for pests every 3–4 days.";
        } else if (progress <= 0.72) {
          cropStage = "Pod formation";
          stageTip = "Keep soil moist, scout for pod-feeding pests, avoid spraying in the heat of the day.";
        } else if (progress <= 0.90) {
          cropStage = "Seed filling";
          stageTip = "Last critical water period. Stop irrigation as leaves start turning yellow.";
        }

        const yLow = Number((1153.36 * soilInfo.f).toFixed(2));
        const yExp = Number((1721.64 * soilInfo.f).toFixed(2));
        const yHigh = Number((2289.91 * soilInfo.f).toFixed(2));
        const qLow = Number((payload.acres * 0.4047 * yLow / 100).toFixed(2));
        const qExp = Number((payload.acres * 0.4047 * yExp / 100).toFixed(2));
        const qHigh = Number((payload.acres * 0.4047 * yHigh / 100).toFixed(2));

        const priceNow = 4760;
        const SI = [1.01, 1.00, 0.99, 1.00, 1.01, 0.99, 1.00, 1.00, 0.99, 0.98, 1.01, 1.03];
        const harvestDateObj = new Date(expectedMs);
        const hMonth = harvestDateObj.getMonth();
        const harvestTimePlan = [];
        for (let k = 0; k <= 6; k++) {
          const d = new Date(harvestDateObj.getFullYear(), harvestDateObj.getMonth() + k, 1);
          const mIdx = (hMonth + k) % 12;
          const expPrice = Math.round(priceNow * (SI[mIdx] / SI[hMonth]));
          const netPrice = Math.round(expPrice - (payload.storage_cost + priceNow * payload.interest_rate) * k);
          const sd = k === 0 ? 0 : Math.round(priceNow * 0.045 * Math.sqrt(k));
          harvestTimePlan.push({
            k,
            sell_month: d.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
            expected_price: expPrice,
            net_price: netPrice,
            low: netPrice - sd,
            high: netPrice + sd,
            gain_pct: k === 0 ? 0 : Number((((netPrice / (harvestTimePlan[0]?.net_price || priceNow)) - 1) * 100).toFixed(1))
          });
        }
        const bestPlan = harvestTimePlan.slice(1).reduce((best, cur) => (cur.net_price > best.net_price ? cur : best), harvestTimePlan[0]);
        const shouldHold = bestPlan.gain_pct >= 3;
        const decision = shouldHold ? "HOLD" : "SELL AT HARVEST";
        const sellWhen = shouldHold ? bestPlan.sell_month : harvestTimePlan[0].sell_month;
        const expectedNet = shouldHold ? bestPlan.net_price : harvestTimePlan[0].net_price;

        const ndviCurve = [0.24, 0.31, 0.46, 0.59, 0.68, 0.72, 0.67, 0.61];
        const ndviSeries = ndviCurve.map((val, idx) => {
          const dMs = sowingMs + Math.round((durationDays * idx) / (ndviCurve.length - 1)) * 86400000;
          return {
            month: new Date(dMs).toLocaleDateString("en-US", { month: "short", day: "2-digit" }),
            value: val
          };
        });

        const weatherSeries = Array.from({ length: 8 }, (_, idx) => {
          const wMs = expectedMs - (7 - idx) * 7 * 86400000;
          const rainBase = [24, 38, 19, 31, 14, 22, 18, 12][idx];
          const tempBase = [29, 28, 30, 29, 31, 29, 30, 31][idx];
          return {
            week: new Date(wMs).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            rainfall: rainBase,
            temp: tempBase
          };
        });

        const prices30Series = Array.from({ length: 15 }, (_, idx) => {
          const pMs = expectedMs - (14 - idx) * 2 * 86400000;
          const p = [4380, 4420, 4390, 4510, 4470, 4560, 4520, 4610, 4550, 4680, 4610, 4720, 4650, 4690, 4760][idx];
          return {
            day: new Date(pMs).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
            price: p
          };
        });
        const prices7Series = prices30Series.slice(-7);
        const futurePricesSeries = harvestTimePlan.slice(1).map((p) => ({
          month: p.sell_month,
          price: p.expected_price
        }));

        const offlineRes = {
          model_version: "offline-demo",
          request: payload,
          farmer: { ...payload },
          harvest: {
            expected_date: fmtDate(expectedMs),
            window: [fmtDate(expectedMs - 5 * 86400000), fmtDate(expectedMs + 5 * 86400000)],
            duration_days: durationDays,
            days_to_harvest: daysToHarvest,
            days_after_sowing: das,
            crop_stage: cropStage,
            stage_tip: stageTip
          },
          yield_outlook: {
            kg_per_ha: { low: yLow, expected: yExp, high: yHigh },
            production_quintals: { low: qLow, expected: qExp, high: qHigh },
            long_term_avg_kg_ha: 1721.64
          },
          advisory: {
            decision,
            sell_when: sellWhen,
            expected_net_price: expectedNet,
            reason: shouldHold
              ? `Holding until ${bestPlan.sell_month} is estimated to yield +${bestPlan.gain_pct}% net after storage (₹${payload.storage_cost}/q/mo) and interest (${(payload.interest_rate * 100).toFixed(1)}%/mo).`
              : `Immediate sale at harvest avoids ₹${Math.round(payload.storage_cost + priceNow * payload.interest_rate)}/q/mo in storage & interest costs.`,
            revenue_inr: {
              low: Math.round(qLow * expectedNet),
              expected: Math.round(qExp * expectedNet),
              high: Math.round(qHigh * expectedNet)
            }
          },
          market: {
            analysis: {
              price_now: priceNow,
              momentum: "Favorable",
              market_notes: "Offline estimate (start Python backend on port 8000 for live APMC & Open-Meteo data).",
              as_of: fmtDate(nowMs)
            },
            harvest_time_plan: harvestTimePlan
          },
          crop_health: {
            status: "Healthy",
            message: `Estimated crop stage for ${payload.taluka}: ${cropStage}.`,
            now: ndviSeries[ndviSeries.length - 1].value
          },
          weather_summary: { avg_temp: 29, humidity: 68, rainfall_7d: 18 },
          soil: { type: payload.soil, note: soilInfo.note },
          chart_data: {
            ndvi: ndviSeries,
            weather: weatherSeries,
            prices30: prices30Series,
            prices7: prices7Series,
            future_prices: futurePricesSeries
          },
          alerts: ["Offline estimate mode — start the Python backend on port 8000 for live ML, Open-Meteo weather, and APMC mandi data."]
        };

        setRawAdvisory(offlineRes);
        const transformed = transformAdvisoryData(offlineRes);
        setUiData(transformed);
        setLoading(false);
        return transformed;
      }
    } catch (err) {
      console.error("Advisory calculation error:", err);
      setError(err?.detail || err?.message || "Failed to calculate advisory");
      setLoading(false);
      throw err;
    }
  };

  const reportHarvest = async (data) => {
    try {
      const payload = {
        sowing_date: data.sowing_date || "2026-06-20",
        harvest_date: data.harvest_date,
        variety: data.variety || "medium",
        taluka: data.taluka || "Miraj"
      };
      const res = await submitHarvestFeedback(payload);
      return res;
    } catch (err) {
      console.error("Harvest feedback error:", err);
      throw err;
    }
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        options,
        health,
        modelCard,
        marketReport,
        rawAdvisory,
        uiData,
        loading,
        error,
        language,
        setLanguage: (lang) => {
          localStorage.setItem('krishilens_lang', lang);
          setLanguage(lang);
        },
        runAdvisory,
        reportHarvest
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
