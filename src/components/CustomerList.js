import React, { useState, useEffect } from "react";
import Pagination from "./Pagination";
import PropTypes from "prop-types";

const ITEMS_PER_PAGE = 5;

const CustomerList = ({ customers, selectedCustomerId, onSelectCustomer }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(customers.length / ITEMS_PER_PAGE);

  // Automatically jump to the page containing the selected customer
  useEffect(() => {
    const selectedIndex = customers.findIndex(
      (c) => c.customerId === selectedCustomerId
    );
    const page = Math.floor(selectedIndex / ITEMS_PER_PAGE) + 1;
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  }, [selectedCustomerId, customers, currentPage]);

  return (
    <>
      <div style={{ margin: "auto", width: "185px", padding: "10px 0 0" }}>
        <label>Select Customer: </label>
        <select
          value={selectedCustomerId}
          onChange={(e) => onSelectCustomer(e.target.value)}
        >
          {customers.map((customer) => (
            <option key={customer.customerId} value={customer.customerId}>
              {customer.customerId}
            </option>
          ))}
        </select>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => {
          setCurrentPage(page);

          // Ensure selected customer remains visible on new page
          const paginated = customers.slice(
            (page - 1) * ITEMS_PER_PAGE,
            page * ITEMS_PER_PAGE
          );

          const stillVisible = paginated.some(
            (c) => c.customerId === selectedCustomerId
          );

          if (!stillVisible && paginated.length > 0) {
            onSelectCustomer(paginated[0].customerId);
          }
        }}
      />
    </>
  );
};

CustomerList.propTypes = {
  customers: PropTypes.arrayOf(
    PropTypes.shape({
      customerId: PropTypes.string.isRequired,
    })
  ).isRequired,
  selectedCustomerId: PropTypes.string.isRequired,
  onSelectCustomer: PropTypes.func.isRequired,
};

export default CustomerList;
