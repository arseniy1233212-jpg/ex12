"use client";

import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartData } from "@/lib/mock-data";

export function ChartPanel() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="glass scanline h-[340px] rounded-lg p-4">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="btc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,.08)" />
            <XAxis dataKey="day" stroke="rgba(255,255,255,.45)" />
            <YAxis stroke="rgba(255,255,255,.45)" />
            <Tooltip contentStyle={{ background: "#101322", border: "1px solid rgba(255,255,255,.16)", borderRadius: 8 }} />
            <Area type="monotone" dataKey="btc" stroke="#00e5ff" fill="url(#btc)" strokeWidth={3} />
            <Area type="monotone" dataKey="eth" stroke="#ff3df2" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="skeleton h-full rounded-lg" />
      )}
    </div>
  );
}
