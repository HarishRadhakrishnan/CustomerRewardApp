import React from "react";
import PropTypes from "prop-types";
import { Container, Table, TableRow } from "../styles/styledComponents";

const RewardSummary = ({ monthlyRewards, totalRewards }) => {
  return (
    <Container>
      <h3>Reward Summary</h3>
      <Table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody style={{ textAlign: "center" }}>
          {Object.entries(monthlyRewards).map(([month, points]) => (
            <TableRow key={month}>
              <td>{month}</td>
              <td>{points}</td>
            </TableRow>
          ))}
        </tbody>
      </Table>
      <h4>Total Points: {totalRewards}</h4>
    </Container>
  );
};

RewardSummary.propTypes = {
  monthlyRewards: PropTypes.objectOf(PropTypes.number).isRequired,
  totalRewards: PropTypes.number.isRequired,
};

export default RewardSummary;
