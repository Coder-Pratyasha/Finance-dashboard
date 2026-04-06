import { AppProvider, useApp } from "./context/AppContext";
import Layout from "./components/Layout";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import { getSummary, getBalanceData, getCategoryData } from "./utils/calculations";
import { BalanceChart, CategoryChart } from "./components/Charts";
import Insights from "./components/Insights";

const Dashboard = () => {
  const { transactions } = useApp();

  const summary = getSummary(transactions);
  const balanceData = getBalanceData(transactions);
  const categoryData = getCategoryData(transactions);

  return (
    <Layout>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <SummaryCard title="Balance" value={summary.balance} color="bg-blue-400" />
        <SummaryCard title="Income" value={summary.income} color="bg-green-400" />
        <SummaryCard title="Expenses" value={summary.expense} color="bg-red-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <BalanceChart data={balanceData} />
        <CategoryChart data={categoryData} />
      </div>

      <div className="mb-6">
        <Insights />
      </div>

      <TransactionTable />

    </Layout>
  );
};

function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

export default App;