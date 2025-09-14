import React, { useState } from "react";
import Pagination from "./Pagination";
import { calculateRewardPoints } from "../utils/rewardCalculator";
import { Container, Table, TableRow } from "../styles/styledComponents";

const itemsPerPage = 10;

const TransactionTable = ({ transactions }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (transactions.length === 0) {
    return <div>No transactions</div>;
  }

  return (
    <Container>
      <Table>
        <thead>
          <TableRow>
            <th>Date</th>
            <th>Amount</th>
            <th>Points</th>
          </TableRow>
        </thead>
        <tbody style={{ textAlign: "center" }}>
          {paginatedTransactions.map((tx) => (
            <TableRow key={tx.transactionId}>
              <td>{tx.date}</td>
              <td>${tx.amount.toFixed(2)}</td>
              <td>{calculateRewardPoints(tx.amount)}</td>
            </TableRow>
          ))}
        </tbody>
      </Table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </Container>
  );
};

export default TransactionTable;
