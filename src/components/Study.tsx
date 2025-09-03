
"use client";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
interface MetricProps {
  value: string;
  label: string;
  color?: "primary" | "accent" | "success";
}

interface CaseStudyProps {
  title: string;
  industry: string;
  mainMetric: MetricProps;
  additionalMetrics?: MetricProps[];
  background: string;
  challenges?: string[];
  results: string[];
  whatWeDid: string[];
}

const parseMetricValue = (value: string) => {
  const match = value.match(/(\d+)\s*→\s*(\d+)/);
  if (match) {
    return { start: parseInt(match[1]), end: parseInt(match[2]) };
  }

  const revenueMatch = value.match(/₹(\d+)\s*→\s*₹(\d+)/);
  if (revenueMatch) {
    return { start: parseInt(revenueMatch[1]), end: parseInt(revenueMatch[2]) };
  }

  return null;
};

const GrowthChart = ({ value, color }: { value: string; color: string }) => {
  const parsed = parseMetricValue(value);

  if (!parsed) {
    return <div className={`text-2xl font-bold text-green-600`}>{value}</div>;
  }

  const growthRate = Math.pow(parsed.end / parsed.start, 1 / 5); // Distribute growth over 5 intervals
  const data = [
    { month: "Month 1", value: parsed.start },
    { month: "Month 2", value: Math.round(parsed.start * growthRate) },
    {
      month: "Month 3",
      value: Math.round(parsed.start * Math.pow(growthRate, 2)),
    },
    {
      month: "Month 4",
      value: Math.round(parsed.start * Math.pow(growthRate, 3)),
    },
    {
      month: "Month 5",
      value: Math.round(parsed.start * Math.pow(growthRate, 4)),
    },
    { month: "Month 6", value: parsed.end },
  ];

  const strokeColor = "#52db42";

  return (
    <div className="space-y-3">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="h-44 w-full bg-white/5 rounded-lg p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--muted-foreground))"
              opacity={0.3}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              interval={1}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              width={30}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={'#3D74B6'}
              strokeWidth={2}
              dot={{ fill: strokeColor, strokeWidth: 2, r: 3 }}
              activeDot={{ r: 1, stroke: strokeColor, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const MetricDisplay = ({ value, label, color  }: MetricProps) => {
  const colorClass =
    color === "accent"
      ? "#32a852"
      : color === "success"
        ? "#32a852"
        : "#3D74B6";

  return (
    <div className="text-center">
      <GrowthChart value={value} color={colorClass} />
      <p className="text-sm text-muted-foreground mt-2">{label}</p>
    </div>
  );
};
export default function Study({
  title,
  industry,
  mainMetric,
  additionalMetrics = [],
  background,
  challenges = [],
  results,
  whatWeDid,
}: CaseStudyProps) {
  return (
    <div className="lg:p-8 bg-white shadow-md rounded-md hover:shadow-hover transition-all duration-300 border-0">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:justify-normal lg:items-start justify-center items-center p-4">
          <div className="inline-block px-3 py-1 border border-black text-black text-sm font-medium rounded-full mb-3">
            {industry}
          </div>
          <h3 className="text-4xl font-bold text-zapier-blue mb-3 text-center">{title}</h3>

          {/* Main Metric */}
          <div className=" p-6 rounded-xl text-center mb-4 w-full">
            <MetricDisplay {...mainMetric} />
          </div>

          {/* Additional Metrics */}
          {additionalMetrics.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {additionalMetrics.map((metric, index) => (
                <div key={index} className="bg-secondary/50 p-4 rounded-lg">
                  <MetricDisplay {...metric} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Background */}
        <div className="p-2">
          <h4 className="font-semibold text-foreground mb-2">Background</h4>
          <p className="text-muted-foreground leading-relaxed">{background}</p>
        </div>

        {/* Challenges */}
        {challenges.length > 0 && (
          <div className="p-2">
            <h4 className="font-semibold text-foreground mb-2">Challenges</h4>
            <ul className="space-y-1">
              {challenges.map((challenge, index) => (
                <li
                  key={index}
                  className="text-muted-foreground flex items-start"
                >
                  <span className="text-red-500 mr-2">•</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Results */}
        <div className="p-2">
          <h4 className="font-semibold text-foreground mb-2">
            Results Achieved
          </h4>
          <ul className="space-y-1">
            {results.map((result, index) => (
              <li
                key={index}
                className="text-muted-foreground flex items-start"
              >
                <span className="text-green-500 mr-2">✓</span>
                {result}
              </li>
            ))}
          </ul>
        </div>

        {/* What We Did */}
        <div className="p-2">
          <h4 className="font-semibold text-foreground mb-2">What We Did</h4>
          <ul className="space-y-1">
            {whatWeDid.map((item, index) => (
              <li
                key={index}
                className="text-muted-foreground flex items-start"
              >
                <span className="text-blue-400 mr-2">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
