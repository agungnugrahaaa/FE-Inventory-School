import React, { useEffect, useState } from "react";
import { Table } from "reactstrap";
import ModalAkun from "./ModalAkun";
import AccountService from "../../service/AccountService";
import Paginate from "./Paginate";

function IndexAkun() {
  const [modal, setModal] = useState(false);
  const [listAccount, setListAccount] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const toggle = () => setModal(!modal);

  useEffect(() => {
    fetchAccount();
  }, []);

  const fetchAccount = async () => {
    try {
      const response = await AccountService.getAccount();
      if (response.success === true) {
        setListAccount(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<= error");
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listAccount.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <div className="mx-4">
        <h1>Account Anggota</h1>
        <button className="btn btn-success" id="akun-aset" onClick={toggle}>
          Add
        </button>
        <Table striped hover responsive style={{ width: "440px" }}>
          <thead>
            <tr>
              {/* <th>No</th> */}
              <th>Username</th>
              <th>NIP</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentItems &&
              currentItems.map((akun, index) => (
                <tr key={index}>
                  {/* <td>{index + 1}</td> */}
                  <td>
                    {akun.nama} ({akun.id})
                  </td>
                  <td>{akun.nip}</td>
                  <td>{akun.role}</td>
                  <td>
                    <button className="btn btn-danger mx-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-trash3-fill"
                        viewBox="0 0 16 16"
                        style={{ marginBottom: "3px", marginRight: "5px" }}
                      >
                        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5Zm-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5ZM4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z" />
                      </svg>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
        <div className="card-footer">
          <div>
            <Paginate
              itemsPerPage={itemsPerPage}
              totalItems={listAccount.length}
              paginate={paginate}
            />
          </div>
        </div>
        <ModalAkun modal={modal} toggle={toggle} />
      </div>
    </>
  );
}

export default IndexAkun;
