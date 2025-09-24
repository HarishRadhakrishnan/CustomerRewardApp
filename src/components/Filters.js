import React from "react";
import PropTypes from "prop-types";
import { Container } from "../styles/styledComponents";
import { MONTHS, YEARS } from "../constants/appConstants";

const Filters = ({
  selectedMonth,
  selectedYear,
  onMonthChange,
  onYearChange,
}) => {
  return (
    <Container>
      <label>Month: </label>
      <select
        value={selectedMonth}
        onChange={(e) => onMonthChange(e.target.value)}
      >
        {MONTHS.map((month) => (
          <option key={month} value={month}>
            {month}
          </option>
        ))}
      </select>{" "}
      &nbsp;
      <label>Year: </label>
      <select
        value={selectedYear}
        onChange={(e) => onYearChange(parseInt(e.target.value))}
      >
        {YEARS.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </Container>
  );
};

Filters.propTypes = {
  selectedMonth: PropTypes.string.isRequired,
  selectedYear: PropTypes.number.isRequired,
  onMonthChange: PropTypes.func.isRequired,
  onYearChange: PropTypes.func.isRequired,
};

export default Filters;
