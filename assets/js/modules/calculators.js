// Cẩm Nang Kỹ Năng Sống v16.4.0 — Pure Financial Calculators Module (2026)
(function (global) {
  'use strict';

  function getDefaultRegionMin(legalCfg, nowDate) {
    const nowMs = nowDate != null ? (nowDate instanceof Date ? nowDate.getTime() : Date.parse(nowDate)) : Date.now();
    const is2027Plus = nowMs >= Date.parse('2027-01-01T00:00:00+07:00');
    const L = legalCfg || {};
    if (is2027Plus) {
      return (L.regionalMinWages2027 && L.regionalMinWages2027[0] && L.regionalMinWages2027[0].amount) || 5700000;
    }
    return (L.regionalMinWages && L.regionalMinWages[0] && L.regionalMinWages[0].amount) || 5310000;
  }

  const DEFAULT_PIT_BRACKETS_2026 = [
    { upTo: 10000000, rate: 0.05, quickSub: 0 },
    { upTo: 30000000, rate: 0.10, quickSub: 500000 },
    { upTo: 60000000, rate: 0.20, quickSub: 3500000 },
    { upTo: 100000000, rate: 0.30, quickSub: 9500000 },
    { upTo: null, rate: 0.35, quickSub: 14500000 }
  ];

  function calcFromGross2026(legalCfg, gross, deps, insMode, regionMin, customInsBase = 8000000, exemptAllowance = 0, extraTaxDeduction = 0) {
    const L = legalCfg || {};
    const rates = L.insuranceRates || { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 };
    const deducts = L.deductions || { personal: 15500000, dependent: 6200000 };
    const brackets = (Array.isArray(L.pitBrackets) && L.pitBrackets.length) ? L.pitBrackets : DEFAULT_PIT_BRACKETS_2026;

    const safeGross = Math.max(0, Number(gross) || 0);
    const safeDeps = Math.max(0, Math.min(20, Math.round(Number(deps) || 0)));
    const safeExempt = Math.max(0, Math.min(safeGross, Number(exemptAllowance) || 0));
    const salaryForTaxAndIns = Math.max(0, safeGross - safeExempt);
    const effRegionMin = Number(regionMin) || getDefaultRegionMin(L);
    const bhtnCap = effRegionMin * (L.bhtnCapMultiplier || 20);
    const bhxhCap = (L.baseReferenceSalary || 2530000) * (L.bhxhCapMultiplier || 20);

    let baseRef = salaryForTaxAndIns;
    if (insMode === 'base5') baseRef = Math.min(salaryForTaxAndIns, effRegionMin);
    else if (insMode === 'custom') baseRef = Math.min(salaryForTaxAndIns, Math.max(0, Number(customInsBase) || 0));

    const insBase = Math.min(baseRef, bhxhCap);
    const bhtnBase = Math.min(baseRef, bhtnCap);
    const bhxh = insBase * (rates.bhxh || 0.08);
    const bhyt = insBase * (rates.bhyt || 0.015);
    const bhtn = bhtnBase * (rates.bhtn || 0.01);
    const totalIns = bhxh + bhyt + bhtn;

    // Mức quy đổi/tháng (y tế-giáo dục NĐ 253/2026 tối đa 47tr/năm ≈ 3,92tr/tháng + từ thiện hợp lệ), không vượt thu nhập chịu thuế
    const safeExtraDeduct = Math.max(0, Math.min(salaryForTaxAndIns, Number(extraTaxDeduction) || 0));
    const deduct = (deducts.personal || 15500000) + safeDeps * (deducts.dependent || 6200000) + safeExtraDeduct;
    const taxable = Math.max(0, salaryForTaxAndIns - totalIns - deduct);
    let pit = 0;
    for (const b of brackets) {
      if (b.upTo === null || taxable <= b.upTo) {
        pit = taxable * b.rate - b.quickSub;
        break;
      }
    }
    pit = Math.max(0, pit);
    return {
      gross: safeGross,
      net: Math.max(0, safeGross - totalIns - pit),
      bhxh, bhyt, bhtn, pit, taxable, deduct,
      exemptAllowance: safeExempt
    };
  }

  function calcNetToGross2026(legalCfg, targetNet, deps, insMode, regionMin, customInsBase, exemptAllowance, extraTaxDeduction = 0) {
    const val = Math.max(0, Number(targetNet) || 0);
    let lo = val;
    let hi = val * 1.8 + 5000000;
    for (let i = 0; i < 45; i++) {
      const mid = (lo + hi) / 2;
      if (calcFromGross2026(legalCfg, mid, deps, insMode, regionMin, customInsBase, exemptAllowance, extraTaxDeduction).net < val) lo = mid;
      else hi = mid;
    }
    return calcFromGross2026(legalCfg, (lo + hi) / 2, deps, insMode, regionMin, customInsBase, exemptAllowance, extraTaxDeduction);
  }

  function calcBHTN2026(avgSal, paidMonths, minRegion) {
    const safeSal = Math.max(0, Number(avgSal) || 0);
    const safeMonths = Math.max(0, Math.round(Number(paidMonths) || 0));
    const safeMin = Number(minRegion) || getDefaultRegionMin();
    const cap = safeMin * 5;
    const monthly = safeMonths >= 12 ? Math.min(safeSal * 0.6, cap) : 0;
    let dur = 0;
    if (safeMonths >= 12) {
      dur = safeMonths <= 36 ? 3 : Math.min(12, 3 + Math.floor((safeMonths - 36) / 12));
    }
    return { cap, monthly, duration: dur, total: monthly * dur, eligible: safeMonths >= 12 };
  }

  function calcCompoundSeries(principal, monthly, annualRatePct, years) {
    const p0 = Math.max(0, Number(principal) || 0);
    const m0 = Math.max(0, Number(monthly) || 0);
    const rate = Math.max(0, Math.min(40, Number(annualRatePct) || 0)) / 100;
    const yrs = Math.max(1, Math.min(40, Math.round(Number(years) || 10)));
    const labels = [];
    const contribSeries = [];
    const totalSeries = [];
    let balance = p0;
    let totalContrib = p0;
    const monthlyRate = rate / 12;
    for (let y = 1; y <= yrs; y++) {
      for (let m = 0; m < 12; m++) {
        balance = (balance + m0) * (1 + monthlyRate);
        totalContrib += m0;
      }
      labels.push(`Năm ${y}`);
      contribSeries.push(Math.round(totalContrib / 1e6));
      totalSeries.push(Math.round(balance / 1e6));
    }
    return { labels, contribSeries, totalSeries, totalContrib, finalBalance: balance, totalInterest: Math.max(0, balance - totalContrib) };
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.calculators = {
    getDefaultRegionMin,
    calcFromGross2026,
    calcNetToGross2026,
    calcBHTN2026,
    calcCompoundSeries
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.calculators;
  }
})(typeof window !== 'undefined' ? window : globalThis);
