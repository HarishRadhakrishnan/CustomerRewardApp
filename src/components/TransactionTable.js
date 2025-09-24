import React, { useState } from "react";
import Pagination from "./Pagination";
import { calculateRewardPoints } from "../utils/rewardCalculator";
import { Container, Table, TableRow } from "../styles/styledComponents";
import PropTypes from "prop-types";

const ITEMS_PER_PAGE = 10;

const TransactionTable = ({ transactions }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE);
  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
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

TransactionTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      customerId: PropTypes.string,
    })
  ).isRequired,
};

export default TransactionTable;
