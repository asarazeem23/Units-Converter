import React, { useMemo, useState } from "react";

// Civil Engineering Unit Converter — modern UI with Tailwind

const CATEGORIES = {
  Length: {
    base: "m",
    units: {
      mm: 1 / 1000,
      cm: 1 / 100,
      m: 1,
      km: 1000,
      inch: 0.0254,
      ft: 0.3048,
      yd: 0.9144,
      mile: 1609.344,
    },
  },
  Area: {
    base: "m²",
    units: {
      "mm²": 1e-6,
      "cm²": 1e-4,
      "m²": 1,
      hectare: 10000,
      "km²": 1e6,
      "ft²": 0.09290304,
      "yd²": 0.83612736,
      acre: 4046.8564224,
    },
  },
  Volume: {
    base: "m³",
    units: {
      "mm³": 1e-9,
      "cm³": 1e-6,
      "m³": 1,
      litre: 0.001,
      millilitre: 1e-6,
      "ft³": 0.028316846592,
      "yd³": 0.764554857984,
      "US gal": 0.003785411784,
      "UK gal": 0.00454609,
    },
  },
  Mass: {
    base: "kg",
    units: {
      g: 0.001,
      kg: 1,
      tonne: 1000,
      lb: 0.45359237,
    },
  },
  Force: {
    base: "N",
    units: {
      N: 1,
      kN: 1000,
      MN: 1_000_000,
      lbf: 4.4482216153,
    },
  },
  Pressure: {
    base: "Pa",
    units: {
      Pa: 1,
      kPa: 1000,
      MPa: 1_000_000,
      bar: 100000,
      psi: 6894.757293168,
      "kgf/cm²": 98_066.5,
    },
  },
  Density: {
    base: "kg/m³",
    units: {
      "kg/m³": 1,
      "g/cm³": 1000,
      "lb/ft³": 16.01846337396,
    },
  },
  "Flow rate": {
    base: "m³/s",
    units: {
      "m³/s": 1,
      "m³/h": 1 / 3600,
      "L/s": 0.001,
      "L/min": 0.001 / 60,
      gpm: 0.003785411784 / 60,
    },
  },
  Speed: {
    base: "m/s",
    units: {
      "m/s": 1,
      "km/h": 1000 / 3600,
      mph: 1609.344 / 3600,
      fps: 0.3048,
    },
  },
  Angle: {
    base: "rad",
    units: {
      deg: Math.PI / 180,
      rad: 1,
      grad: Math.PI / 200,
    },
  },
  Slope: {
    base: "percent",
    units: {
      percent: 1,
      "1:n": NaN,
      deg: NaN,
    },
  },
};

const niceNumber = (x) => {
  if (!isFinite(x)) return "";
  const ax = Math.abs(x);
  if (ax === 0) return "0";
  if (ax >= 1e6 || ax < 1e-3) return x.toExponential(4);
  return parseFloat(x.toPrecision(8)).toString();
};

function convertGeneric(category, value, from, to) {
  const cfg = CATEGORIES[category];
  if (!cfg) return 0;
  if (category === "Slope") return convertSlope(value, from, to);
  const toBase = cfg.units[from];
  const fromBase = cfg.units[to];
  return (value * toBase) / fromBase;
}

function convertSlope(value, from, to) {
  let percent;
  if (from === "percent") percent = value;
  else if (from === "deg") percent = Math.tan((value * Math.PI) / 180) * 100;
  else if (from === "1:n") percent = (1 / value) * 100;
  else percent = value;

  if (to === "percent") return percent;
  if (to === "deg") return (Math.atan(percent / 100) * 180) / Math.PI;
  if (to === "1:n") return 100 / percent;
  return percent;
}

export default function CivilUnitConverter() {
  const categories = Object.keys(CATEGORIES);
  const [category, setCategory] = useState("Length");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");
  const [value, setValue] = useState(1);

  const units = useMemo(() => Object.keys(CATEGORIES[category].units), [category]);

  const result = useMemo(() => {
    const v = parseFloat(String(value).replace(",", "."));
    if (isNaN(v)) return "";
    return niceNumber(convertGeneric(category, v, fromUnit, toUnit));
  }, [category, value, fromUnit, toUnit]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-slate-800 text-center">Civil Engineering Unit Converter</h1>
        <p className="text-slate-500 text-center">Fast conversions for site & design work</p>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-600">Category</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-600">From</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
            >
              {units.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-600">To</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
            >
              {units.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-600">Value</label>
            <input
              type="number"
              className="w-full rounded-lg border px-3 py-2"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-600">Result</label>
            <div className="w-full rounded-lg border px-3 py-2 bg-slate-50 flex justify-between items-center">
              <span className="font-mono text-slate-800">{result}</span>
              <span className="text-slate-500 text-sm">{toUnit}</span>
            </div>
          </div>
        </div>
                <br></br>
        <footer className="text-center text-xs text-slate-400">© {new Date().getFullYear()} Civil Converter | Made for engineers</footer>
      </div>
    </div>
  );
}
