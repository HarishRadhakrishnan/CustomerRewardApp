import React, { useState } from "react";
import Pagination from "./Pagination";

const itemsPerPage = 5;

const CustomerList = ({ customers, selectedCustomerId, onSelectCustomer }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(customers.length / itemsPerPage);
  const paginatedCustomers = customers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div>
      <div style={{ margin: "auto", width: "185px", padding: "10px 0 0" }}>
        <label>Select Customer: </label>
        <select
          value={selectedCustomerId}
          onChange={(e) => onSelectCustomer(e.target.value)}
        >
          {paginatedCustomers.map((customer) => (
            <option key={customer.customerId} value={customer.customerId}>
              {customer.customerId}
            </option>
          ))}
        </select>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default CustomerList;
