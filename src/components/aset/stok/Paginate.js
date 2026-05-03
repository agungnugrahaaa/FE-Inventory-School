import React, { useState } from "react";
import { PaginationItem, PaginationLink, Pagination } from "reactstrap";

function Paginate({ itemsPerPage, totalItems, paginate }) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalItems / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <>
      <nav style={{ margin: '1rem 50%' }}>
        <ul className="pagination">
          {pageNumbers.map((number) => (
            <PaginationItem key={number} className="page-item">
              <PaginationLink
                onClick={() => {
                  setCurrentPage(number);
                  paginate(number);
                }}
                className={`page-link ${
                  number === currentPage ? "active" : ""
                }`}
              >
                <Pagination>{number}</Pagination>
              </PaginationLink>
            </PaginationItem>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Paginate;
