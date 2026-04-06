import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export const BalanceChart = ({ data }) => {
  return (
    <div
      className="bg-white/70 dark:bg-white/10 
      backdrop-blur-xl p-5 rounded-2xl shadow-lg 
      border border-gray-200 dark:border-white/20 animate-fadeIn"
    >
      <h2 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">
        Balance Trend
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />

          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />

          <YAxis
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
          />

          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CategoryChart = ({ data }) => {
  const COLORS = ["#3b82f6", "#22c55e", "#ef4444", "#f59e0b"];

  return (
    <div
      className="bg-white/70 dark:bg-white/10 
      backdrop-blur-xl p-5 rounded-2xl shadow-lg 
      border border-gray-200 dark:border-white/20 animate-fadeIn"
    >
      <h2 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">
        Spending Breakdown
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={80}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
          />

        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};