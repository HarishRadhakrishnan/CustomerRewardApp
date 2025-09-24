import React, { useEffect, useState } from "react";
import CustomerList from "./components/CustomerList";
import RewardSummary from "./components/RewardSummary";
import TransactionTable from "./components/TransactionTable";
import Filters from "./components/Filters";
import { fetchTransactions } from "./api/api";
import { calculateRewardPoints } from "./utils/rewardCalculator";
import { MONTHS } from "./constants/appConstants";
import logger from "./logger";
import { getLastThreeMonths } from "./utils/getLastThreeMonths";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    logger.info("App mounted. Fetching transactions...");
    const loadData = async () => {
      try {
        const data = await fetchTransactions();
        logger.info(`Fetched ${data.length} transactions`);
        setTransactions(data);
        setSelectedCustomerId(data[0]?.customerId || "");

        // Set default month/year only once
        const lastThreeMonths = getLastThreeMonths();
        setSelectedMonth((prev) => prev || lastThreeMonths[0].month);
        setSelectedYear((prev) => prev || lastThreeMonths[0].year);
      } catch (err) {
        logger.error("Failed to fetch transactions", err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const customerTransactions = transactions.filter(
    (transaction) => transaction.customerId === selectedCustomerId
  );

  const filteredTransactions = customerTransactions.filter((transaction) => {
    const date = new Date(transaction.date);
    return (
      MONTHS[date.getMonth()] === selectedMonth &&
      date.getFullYear() === selectedYear
    );
  });

  const lastThreeMonths = getLastThreeMonths();
  const monthlyRewards = {};
  let totalRewards = 0;

  customerTransactions.forEach((transaction) => {
    const date = new Date(transaction.date);
    const month = MONTHS[date.getMonth()];
    const year = date.getFullYear();
    const key = `${month}-${year}`;

    const isRecentMonth = lastThreeMonths.some(
      (m) => m.month === month && m.year === year
    );

    if (isRecentMonth) {
      const points = calculateRewardPoints(transaction.amount);
      if (!monthlyRewards[key]) monthlyRewards[key] = 0;
      monthlyRewards[key] += points;
      totalRewards += points;
    }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const uniqueCustomers = Array.from(
    new Set(transactions.map((transaction) => transaction.customerId))
  ).map((id) => ({ customerId: id }));

  return (
    <>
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
    </>
  );
};

export default App;
