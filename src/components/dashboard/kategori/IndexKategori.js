import React, { useEffect, useState } from "react";
import { Pagination, PaginationItem, PaginationLink, Table } from "reactstrap";
import ModalKategori from "./ModalKategori";
import KategoriAsetService from "../../service/KategoriAsetService";
import ModalKategoriUpd from "./ModalKategoriUpd";
import PaginationService from "../../service/PaginationService";
import Cookies from "js-cookie";

function IndexKategori() {
  const [modal, setModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [listKategoriAset, setListKategoriAset] = useState([]);
  const [totalPage, setTotalPage] = useState();
  const [role, setRole] = useState();
  const [filter, setFilter] = useState({
    page: 1,
    pageSize: 5,
  });
  const [modelKategoriAset, setModelKategoriAset] = useState({
    nama_kategori: "",
    created_by: "",
    created_at: "",
    updated_by: "",
    updated_at: "",
    deleted_by: "",
    deleted_at: "",
    is_delete: false,
  });

  const toggle = () => setModal(!modal);
  const toggleOpen = () => setOpen(!open)

  useEffect(() => {
    fetchKategoriAset();
    setRole(Cookies.get("role_id"));
  }, [filter, role]);

  const fetchKategoriAset = async () => {
    try {
      const response = await KategoriAsetService.kategoriByFilter(filter);
      const responseCount = await PaginationService.countKategori(filter);
      if (response.success === true && responseCount.success === true) {
        let count = responseCount.result.count;
        setTotalPage(Math.ceil(count / filter.pageSize));
        setListKategoriAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const editKategoriAset = async (id) => {
    try {
      const response = await KategoriAsetService.kategoriById(id);
      console.log(response.result[0])
      if (response.success === true) {
        setModelKategoriAset(response.result[0]);
        setOpen(!open);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const softKategoriAset = async (id) => {
    try {
      const response = await KategoriAsetService.deleteSoftKategoriAset(
        id,
        (modelKategoriAset.deleted_by = role)
      );
      if (response.success === true) {
        alert(response.result);
        window.location.reload();
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const handleChange = (e) => {
    setModelKategoriAset({
      ...modelKategoriAset,
      [e.target.name]: e.target.value,
    });
  };

  const changePageFunction = (number) => {
    setFilter({
      ...filter,
      page: number,
    });
    fetchKategoriAset();
    // console.log(filter)
  };

  const showPagination = () => {
    let item = [];
    // console.log(this.state.TotalPage)
    for (let number = 1; number <= totalPage; number++) {
      item.push(
        <PaginationItem key={number} active={number === filter.page}>
          <PaginationLink onClick={() => changePageFunction(number)}>
            {number}
          </PaginationLink>
        </PaginationItem>
      );
    }
    return <Pagination>{item}</Pagination>;
  };

  const hardKategoriAset = async (id) => {
    try {
      const response = await KategoriAsetService.deleteHardKategoriAset(id);
      // console.log(response);
      if (response.success === true) {
        alert(response.result);
        window.location.reload();
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<= error");
    }
  };

  return (
    <>
      <div className="mx-4">
        <h1>Kategori Aset</h1>
        <button className="btn btn-success" id="kategori-aset" onClick={toggle}>
          Add
        </button>
        <Table striped hover responsive style={{ width: "500px" }}>
          <thead>
            <tr>
              <th>No</th>
              <th>Kategori Aset</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {listKategoriAset &&
              listKategoriAset.map((kategori, index) => (
                <tr key={index}>
                  <th scope="row">{index + 1}</th>
                  <td>{kategori.nama_kategori}</td>
                  <td>
                    {parseInt(role) === 1 ? (
                      <>
                        <button
                          className="btn mx-1"
                          // className="btn btn-light mx-1"
                          onClick={() => editKategoriAset(kategori.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-pencil-square"
                            viewBox="0 0 16 16"
                            style={{ marginBottom: "3px", marginRight: "5px" }}
                          >
                            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                            <path
                              fillRule="evenodd"
                              d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"
                            />
                          </svg>
                          {/* Edit */}
                        </button>
                        <button
                          className="btn mx-1"
                          // className="btn btn-warning mx-1"
                          onClick={() => softKategoriAset(kategori.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-recycle"
                            viewBox="0 0 16 16"
                            style={{ marginBottom: "3px", marginRight: "5px" }}
                          >
                            <path d="M9.302 1.256a1.5 1.5 0 0 0-2.604 0l-1.704 2.98a.5.5 0 0 0 .869.497l1.703-2.981a.5.5 0 0 1 .868 0l2.54 4.444-1.256-.337a.5.5 0 1 0-.26.966l2.415.647a.5.5 0 0 0 .613-.353l.647-2.415a.5.5 0 1 0-.966-.259l-.333 1.242-2.532-4.431zM2.973 7.773l-1.255.337a.5.5 0 1 1-.26-.966l2.416-.647a.5.5 0 0 1 .612.353l.647 2.415a.5.5 0 0 1-.966.259l-.333-1.242-2.545 4.454a.5.5 0 0 0 .434.748H5a.5.5 0 0 1 0 1H1.723A1.5 1.5 0 0 1 .421 12.24l2.552-4.467zm10.89 1.463a.5.5 0 1 0-.868.496l1.716 3.004a.5.5 0 0 1-.434.748h-5.57l.647-.646a.5.5 0 1 0-.708-.707l-1.5 1.5a.498.498 0 0 0 0 .707l1.5 1.5a.5.5 0 1 0 .708-.707l-.647-.647h5.57a1.5 1.5 0 0 0 1.302-2.244l-1.716-3.004z" />
                          </svg>
                          {/* Soft */}
                        </button>
                        <button
                          className="btn mx-1"
                          // className="btn btn-danger mx-1"
                          onClick={() => hardKategoriAset(kategori.id)}
                        >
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
                          {/* Delete */}
                        </button>
                      </>
                    ) : parseInt(role) === 2 ? (
                      <>
                        <button
                          className="btn mx-1"
                          // className="btn btn-light mx-1"
                          onClick={() => editKategoriAset(kategori.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-pencil-square"
                            viewBox="0 0 16 16"
                            style={{ marginBottom: "3px", marginRight: "5px" }}
                          >
                            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                            <path
                              fillRule="evenodd"
                              d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"
                            />
                          </svg>
                          {/* Edit */}
                        </button>
                        <button
                          className="btn mx-1"
                          // className="btn btn-danger mx-1"
                          onClick={() => softKategoriAset(kategori.id)}
                        >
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
                          {/* Delete */}
                        </button>
                      </>
                    ) : null}
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
        <div className="card-footer">
          <div className="float-right">{showPagination()}</div>
        </div>
        <ModalKategori modal={modal} toggle={toggle} setModal={setModal} />
        <ModalKategoriUpd
          open={open}
          setOpen={setOpen}
          toggleOpen={toggleOpen}
          handleChange={handleChange}
          modelKategoriAset={modelKategoriAset}
        />
      </div>
    </>
  );
}

export default IndexKategori;
