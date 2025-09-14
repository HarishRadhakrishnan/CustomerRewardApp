import React, { useEffect, useState } from "react";
import CustomerList from "./components/CustomerList";
import RewardSummary from "./components/RewardSummary";
import TransactionTable from "./components/TransactionTable";
import Filters from "./components/Filters";
import { fetchTransactions } from "./api/api";
import { calculateRewardPoints } from "./utils/rewardCalculator";
import { MONTHS } from "./constants/appConstants";
import logger from "./logger";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(
    MONTHS[new Date().getMonth()]
  );
  const [selectedYear, setSelectedYear] = useState(2025);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data
  useEffect(() => {
    logger.info("App mounted. Fetching transactions...");
    const loadData = async () => {
      try {
        const data = await fetchTransactions();
        logger.info(`Fetched ${data.length} transactions`);
        setTransactions(data);
        setSelectedCustomerId(data[0]?.customerId || "");
      } catch (err) {
        logger.error("Failed to fetch transactions", err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter transactions for selected customer
  const customerTransactions = transactions.filter(
    (tx) => tx.customerId === selectedCustomerId
  );

  // Monthly reward calculation
  const monthlyRewards = {};
  let totalRewards = 0;

  customerTransactions.forEach((tx) => {
    const date = new Date(tx.date);
    const month = MONTHS[date.getMonth()];
    const year = date.getFullYear();
    const key = `${month}-${year}`;
    const points = calculateRewardPoints(tx.amount);

    if (!monthlyRewards[key]) monthlyRewards[key] = 0;
    monthlyRewards[key] += points;
    totalRewards += points;
  });

  // Filter for selected month/year
  const filteredTransactions = customerTransactions.filter((tx) => {
    const date = new Date(tx.date);
    return (
      MONTHS[date.getMonth()] === selectedMonth &&
      date.getFullYear() === selectedYear
    );
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  // Extract unique customers for dropdown
  const uniqueCustomers = Array.from(
    new Set(transactions.map((tx) => tx.customerId))
  ).map((id) => ({ customerId: id }));

  return (
    <div>
      <h1
        style={{
          backgroundColor: "rebeccapurple",
          textAlign: "center",
          color: "white",
          paddingBottom: "5px",
        }}
      >
        Customer Reward Application
      </h1>
      <CustomerList
        customers={uniqueCustomers}
        selectedCustomerId={selectedCustomerId}
        onSelectCustomer={setSelectedCustomerId}
      />

      <RewardSummary
        monthlyRewards={monthlyRewards}
        totalRewards={totalRewards}
      />

      <Filters
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
      />

      <TransactionTable transactions={filteredTransactions} />
    </div>
  );
};

export default App;
