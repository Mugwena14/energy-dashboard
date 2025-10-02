import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockData = [
  { date: "2025-09-25", kWh: 12 },
  { date: "2025-09-26", kWh: 15 },
  { date: "2025-09-27", kWh: 10 },
  { date: "2025-09-28", kWh: 20 },
  { date: "2025-09-29", kWh: 14 },
  { date: "2025-09-30", kWh: 18 },
  { date: "2025-10-01", kWh: 22 }
];

const RATE_PER_KWH = 2.5;

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setData(mockData);
    }, 500);
  }, []);

  const totalConsumption = data.reduce((sum, d) => sum + d.kWh, 0);
  const estimatedCost = (totalConsumption * RATE_PER_KWH).toFixed(2);
  const chartData = data.map(d => ({ ...d, cost: (d.kWh * RATE_PER_KWH).toFixed(2) }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">⚡ Energy Consumption Dashboard (Demo)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Total Consumption</h2>
          <p className="text-3xl font-bold text-blue-600">{totalConsumption} kWh</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Estimated Cost</h2>
          <p className="text-3xl font-bold text-green-600">R{estimatedCost}</p>
        </div>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Weekly Usage (kWh)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value, name) => {
                if (name === "kWh") return [`${value} kWh`, "Usage"];
                if (name === "cost") return [`R${value}`, "Daily Cost"];
                return [value, name];
              }}
            />
            <Line type="monotone" dataKey="kWh" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} />
            <Line type="monotone" dataKey="cost" stroke="#16a34a" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Repo Link Section */}
      <div className="w-full max-w-4xl text-center">
        <p className="mb-2 text-gray-600">Check out the full project repository:</p>
        <a
          href="https://github.com/Mugwena14/energy-dashboard" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-blue-700 transition"
        >
          View Repository
        </a>
      </div>
    </div>
  );
}
