"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", spent: 24800, received: 42000 },
  { month: "Feb", spent: 19400, received: 41000 },
  { month: "Mar", spent: 28600, received: 46000 },
  { month: "Apr", spent: 22100, received: 43000 },
  { month: "May", spent: 13798, received: 18000 }
];

export function SpendingChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="spent" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#17b877" stopOpacity={0.36} />
              <stop offset="95%" stopColor="#17b877" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e7e7e2" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip formatter={(value) => `INR ${Number(value).toLocaleString("en-IN")}`} />
          <Area type="monotone" dataKey="spent" stroke="#17b877" fill="url(#spent)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
