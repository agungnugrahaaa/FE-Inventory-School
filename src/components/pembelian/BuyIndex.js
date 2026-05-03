import React, { useEffect, useState } from "react";
import FormPurchase from "./form/FormPurchase";
import TablePurchase from "./tabel/TablePurchase";
import PurchaseService from "../service/PurchaseService";
import Cookies from "js-cookie";
import Paginate from "./Paginate";
import SearchPurchase from "./SearchPurchase";
import TableSearch from "./tabel/TableSearch";
import SearchService from "../service/SearchService";

function BuyIndex() {
  const [listPurchase, setListPurchase] = useState([]);
  const [role, setRole] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [form, setForm] = useState(true);
  const [cari, setCari] = useState(false);
  const [aset, setAset] = useState([]);
  const [value, setValue] = useState({
    tgl_awal: "",
    tgl_akhir: "",
  });
  const [modelPurchase, setModelPurchase] = useState({
    nama_jenis: "",
    nama_kategori: "",
    jumlah: "",
    kondisi: "",
    tgl_beli: "",
    created_by: "",
    created_at: "",
    updated_by: "",
    updated_at: "",
    deleted_by: "",
    deleted_at: "",
    is_delete: false,
  });
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen(!open)

  const editPurchase = async (id) => {
    try {
      const response = await PurchaseService.purchaseById(id);
      if (response.success === true) {
        setOpen(!open);
        setModelPurchase(response.result[0]);
      } else {
        console.log(response.error);
      }
      // console.log(response.result)
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const softPurchase = async (id) => {
    try {
      const response = await PurchaseService.deleteSoftPurchase(
        id,
        (modelPurchase.deleted_by = role)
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

  const hardPurchase = async (id) => {
    try {
      const response = await PurchaseService.deleteHardPurchase(id)
      if (response.success === true) {
        alert(response.result)
        window.location.reload()
      } else {
        console.log(response.error)
      }
    } catch (error) {
      console.log(error, "<= error")
    }
  }

  useEffect(() => {
    fetchPurchase();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchPurchase = async () => {
    try {
      const response = await PurchaseService.getAll();
      if (response.success === true) {
        setListPurchase(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const changeTab = () => {
    setForm(!form);
    setCari(!cari);
  };

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const searchPurchase = async () => {
    try {
      const response = await SearchService.searchPurchase(value);
      // console.log(response.result, "res");
      if (response.success === true) {
        setAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<== error");
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listPurchase.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="container" style={{ marginTop: "1rem" }}>
      <div className="row">
        <div
          className="col-4"
          style={{
            // padding: "3rem",
            boxShadow:
              "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          }}
        >
          <div className="card">
            <div className="card-header">
              <ul className="nav nav-tabs card-header-tabs">
                <li className="nav-item">
                  <span
                    className={form ? "nav-link active" : "nav-link"}
                    aria-current="true"
                    onClick={changeTab}
                    style={{ cursor: "pointer" }}
                  >
                    Form
                  </span>
                </li>
                <li className="nav-item">
                  <span
                    className={cari ? "nav-link active" : "nav-link"}
                    aria-current="true"
                    onClick={changeTab}
                    style={{ cursor: "pointer" }}
                  >
                    Search
                  </span>
                </li>
              </ul>
            </div>
            <div className="card-body">
              {form ? (
                <FormPurchase />
              ) : (
                <SearchPurchase
                  handleChange={handleChange}
                  value={value}
                  searchPurchase={searchPurchase}
                />
              )}
            </div>
          </div>
        </div>
        <div className="col-8">
          {value.tgl_awal === "" && value.tgl_akhir === "" ? (
            <TablePurchase
              currentItems={currentItems}
              role={role}
              modelPurchase={modelPurchase}
              setModelPurchase={setModelPurchase}
              toggle={toggle}
              open={open}
              setOpen={setOpen}
              editPurchase={editPurchase}
              softPurchase={softPurchase}
              hardPurchase={hardPurchase}
            />
          ) : (
            <TableSearch
              aset={aset}
              role={role}
              modelPurchase={modelPurchase}
              setModelPurchase={setModelPurchase}
              toggle={toggle}
              open={open}
              setOpen={setOpen}
              editPurchase={editPurchase}
              softPurchase={softPurchase}
            />
          )}
          <div
            className={
              value.tgl_awal === "" && value.tgl_awal === ""
                ? "card-footer"
                : "d-none"
            }
          >
            <div>
              <Paginate
                itemsPerPage={itemsPerPage}
                totalItems={listPurchase.length}
                paginate={paginate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyIndex;
