import { useApp } from "../context/AppContext";
import { useState } from "react";

const TransactionTable = () => {
  const {
    transactions,
    setTransactions,
    filter,
    setFilter,
    typeFilter,
    setTypeFilter,
    role,
  } = useApp();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
  });

  // ADD
  const addTransaction = () => {
    if (!form.amount || !form.category) return;

    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTx]);
  };

  // DELETE
  const deleteTx = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // EDIT
  const editTx = (id) => {
    const newAmount = prompt("Enter new amount:");
    if (!newAmount) return;

    setTransactions(
      transactions.map((t) =>
        t.id === id ? { ...t, amount: Number(newAmount) } : t
      )
    );
  };

  //  FILTER
  const filtered = transactions.filter((t) => {
    return (
      t.category.toLowerCase().includes(filter.toLowerCase()) &&
      (typeFilter === "all" || t.type === typeFilter)
    );
  });

  const exportCSV = () => {
    const headers = ["Date", "Amount", "Category", "Type"];
    const rows = transactions.map((t) => [
      t.date,
      t.amount,
      t.category,
      t.type,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "transactions.csv";
    link.click();
  };

  const exportJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(transactions, null, 2));

    const link = document.createElement("a");
    link.href = dataStr;
    link.download = "transactions.json";
    link.click();
  };

  return (
    <div
      className="bg-white/70 dark:bg-white/10 
      backdrop-blur-xl p-6 rounded-2xl shadow-lg 
      border border-gray-200 dark:border-white/20 animate-fadeIn"
    >
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          placeholder="Search category..."
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setFilter(e.target.value)}
        />

        <select
          className="border border-gray-300 dark:border-gray-600 
          bg-white dark:bg-gray-700 
          p-2 rounded-lg focus:outline-none"
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="flex gap-3 mb-4">
        <button
          onClick={exportCSV}
          className="px-4 py-2 rounded-lg bg-gradient-to-r 
          from-green-500 to-green-600 text-white shadow 
          hover:scale-105 active:scale-95"
        >
          CSV
        </button>

        <button
          onClick={exportJSON}
          className="px-4 py-2 rounded-lg bg-gradient-to-r 
          from-purple-500 to-purple-600 text-white shadow 
          hover:scale-105 active:scale-95"
        >
          JSON
        </button>
      </div>

      {role === "admin" && (
        <div className="flex flex-wrap gap-2 mb-4">
          <input
            placeholder="Amount"
            className="border p-2 rounded-lg"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            placeholder="Category"
            className="border p-2 rounded-lg"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            className="border p-2 rounded-lg"
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={addTransaction}
            className="px-4 py-2 rounded-lg bg-gradient-to-r 
            from-blue-500 to-indigo-500 text-white shadow 
            hover:scale-105 active:scale-95"
          >
            Add
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">No transactions found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">

            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400 border-b">
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6 text-right">Amount</th>
                <th className="py-3 px-6">Category</th>
                <th className="py-3 px-6">Type</th>
                {role === "admin" && <th className="py-3 px-6 text-center">Actions</th>}
              </tr>
            </thead>

            <tbody>
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-gray-200 dark:border-white/10 
                  hover:bg-gray-100 dark:hover:bg-white/10 
                  transition duration-200"
                >
                  <td className="py-3 px-6">{t.date}</td>

                  <td className="py-3 px-6 text-right font-medium">
                    ₹{t.amount}
                  </td>

                  <td className="py-3 px-6">{t.category}</td>

                  <td
                    className={`py-3 px-6 font-semibold ${
                      t.type === "income"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {t.type}
                  </td>

                  {role === "admin" && (
                    <td className="py-3 px-6 text-center space-x-2">
                      <button
                        onClick={() => editTx(t.id)}
                        className="text-blue-400 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTx(t.id)}
                        className="text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;