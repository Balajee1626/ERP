import React, { useEffect, useState } from "react";
import axios from "axios";

const BACKEND_URL = "http://localhost:3000"; // backend port


export default function WhatsappDashboard() {
  const [logs, setLogs] = useState([]);
  const [manufacturerId, setManufacturerId] = useState(1);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000); // refresh every 5 sec
    return () => clearInterval(interval);
  }, [manufacturerId]);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/logs/${manufacturerId}`);
      setLogs(res.data);
    } catch (err) {
      console.error("❌ Error fetching logs:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="bg-surface rounded-xl shadow-lg p-8 border border-secondary">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary flex items-center gap-2">📲 WhatsApp Chat Logs</h2>
          <select
            value={manufacturerId}
            onChange={(e) => setManufacturerId(Number(e.target.value))}
            className="bg-background border border-secondary text-text-main rounded px-3 py-1 focus:outline-none"
          >
            <option value={1}>Manufacturer 1</option>
            <option value={2}>Manufacturer 2</option>
          </select>
        </div>
        <div className="overflow-y-auto max-h-[500px]">
          {logs.length === 0 ? (
            <div className="text-text-secondary text-center py-8">No query interactions found.</div>
          ) : (
            <ul className="space-y-6">
              {logs.map((log) => (
                <li key={log.id} className="bg-background rounded-lg p-4 border border-secondary shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold">
                      {log.query_type === "order" && "📝 Order"}
                      {log.query_type === "stock" && "📦 Stock Check"}
                      {log.query_type === "track" && "🚚 Track Order"}
                    </span>
                    <span className="text-text-main">{log.user_message}</span>
                  </div>
                  <div className="mb-1">
                    <span className="text-primary font-semibold">Bot Reply:</span> {log.bot_reply}
                  </div>
                  <div>
                    <em className="text-text-secondary text-xs">{new Date(log.created_at).toLocaleString()}</em>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
