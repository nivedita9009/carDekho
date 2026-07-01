import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function ScoreRadar({ breakdown }) {
  const data = [
    { subject: "Budget", value: breakdown.budget },
    { subject: "Safety", value: breakdown.safety },
    { subject: "Mileage", value: breakdown.mileage },
    { subject: "Purpose", value: breakdown.purpose },
    { subject: "Reviews", value: breakdown.reviews },
    { subject: "Features", value: breakdown.features },
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "currentColor", fontSize: 12 }}
          className="text-slate-600 dark:text-slate-300"
        />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
        <Radar
          name="Score"
          dataKey="value"
          stroke="#3d5bff"
          fill="#3d5bff"
          fillOpacity={0.35}
        />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
