import { useApp } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useApp();

  const categoryMap = {};
  const monthlyMap = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7);

    if (t.type === "expense") {
      monthlyMap[month] = (monthlyMap[month] || 0) + t.amount;
    }

    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const highestCategory = Object.entries(categoryMap).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const months = Object.entries(monthlyMap).sort();

  let comparisonText = "";

  if (months.length >= 2) {
    const last = months[months.length - 1];
    const prev = months[months.length - 2];

    const diff = last[1] - prev[1];

    if (diff > 0) {
      comparisonText = `📈 Spending increased by ₹${diff} compared to last month`;
    } else if (diff < 0) {
      comparisonText = `📉 Spending decreased by ₹${Math.abs(diff)} compared to last month`;
    } else {
      comparisonText = `➡️ Spending remained the same as last month`;
    }
  }

  let observation = "";
  if (highestCategory) {
    observation = `💡 You spend most on ${highestCategory[0]}. Consider optimizing this category.`;
  }

  return (
    <div className="relative overflow-hidden p-6 rounded-2xl 
    bg-gradient-to-r from-blue-500/80 to-purple-600/80 
    text-white shadow-xl animate-fadeIn">

      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-3xl opacity-30" />

      <div className="relative z-10 space-y-3">

        <h2 className="text-lg font-semibold">Insights</h2>

        {highestCategory && (
          <p>
            💡 Highest spending:{" "}
            <b>{highestCategory[0]}</b> (₹{highestCategory[1]})
          </p>
        )}

        {comparisonText && <p>{comparisonText}</p>}

        {observation && <p>{observation}</p>}

      </div>
    </div>
  );
};

export default Insights;