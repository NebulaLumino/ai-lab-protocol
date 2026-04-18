'use client';
import { useState } from "react";
export default function Home() {
  const [original_protocol, setOriginalProtocol] = useState("");
  const [available_equipment, setAvailableEquipment] = useState("");
  const [budget, setBudget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(235, 55%, 55%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ original_protocol, available_equipment, budget }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Lab Protocol Optimizer</h1>
          <p className="text-gray-400 mb-8">Adapt and optimize laboratory protocols for your available equipment and budget.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Original Protocol</label>
              <textarea value={original_protocol} onChange={e => setOriginalProtocol(e.target.value)} rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 resize-none" placeholder="Paste the original protocol: steps, reagents, timing, temperatures..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Available Equipment</label>
              <textarea value={available_equipment} onChange={e => setAvailableEquipment(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 resize-none" placeholder="e.g., basic PCR machine, -80 freezer, microcentrifuge, no fume hood..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Budget Range</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400">
                <option value="">Select budget...</option>
                <option value="under_500">Under $500</option>
                <option value="500_2000">$500 - $2,000</option>
                <option value="2000_10000">$2,000 - $10,000</option>
                <option value="10000_50000">$10,000 - $50,000</option>
                <option value="above_50000">Above $50,000</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Optimizing Protocol..." : "Optimize Lab Protocol"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}