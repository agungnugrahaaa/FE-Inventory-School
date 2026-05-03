import React, { useEffect, useState } from "react";
import ModalPemakaian from "./modal/ModalPemakaian";
import UsageAsetService from "../../service/UsageAsetService";
import ModalPemakaianUpd from "./modal/ModalPemakaianUpd";
import Cookies from "js-cookie";
import Paginate from "./Paginate";
import SearchUsage from "./SearchUsage";
import TabelUsage from "./tabel/TabelUsage";
import TabelSearch from "./tabel/TabelSearch";

function IndexPemakaian() {
  const [modal, setModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [listUsage, setListUsage] = useState([]);
  const [role, setRole] = useState();
  const [usage, setUsage] = useState([]);
  const [namaJenis, setNamaJenis] = useState("");
  const [modelUsage, setModelUsage] = useState({
    aset_id: "",
    nama_jenis: "",
    nama_kategori: "",
    jenis_id: "",
    kategori_id: "",
    tgl_pembelian: "",
    kondisi: "",
    pemakaian: "",
    is_delete: false,
    usage: true,
    created_by: "",
    created_at: "",
    updated_by: "",
    updated_at: "",
    deleted_by: "",
    deleted_at: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const toggle = () => setModal(!modal);
  const toggleOpen = () => setOpen(!open)

  useEffect(() => {
    fetchUsageAset();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchUsageAset = async () => {
    try {
      const response = await UsageAsetService.getAll();
      if (response.success === true && response.status_code === "00") {
        setListUsage(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const editUsaegAset = async (id) => {
    try {
      const response = await UsageAsetService.usageById(id);
      // console.log(response.result)
      if (response.success === true) {
        setModelUsage(response.result[0]);
        setOpen(!open);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
    // alert(id);
  };

  const softUsageAset = async (id) => {
    try {
      const response = await UsageAsetService.deleteSoftUsageAset(
        id,
        (modelUsage.deleted_by = role)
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

  const hardUsagekAset = async (id) => {
      try {
        const response = await UsageAsetService.deleteHardUsageAset(id)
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

  const handleChange = (e) => {
    setModelUsage({
      ...modelUsage,
      [e.target.name]: e.target.value,
    });
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listUsage.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <SearchUsage
        setUsage={setUsage}
        namaJenis={namaJenis}
        setNamaJenis={setNamaJenis}
      />
      <button
        className="btn btn-success"
        id="tambah-usage"
        onClick={toggle}
        style={{
          marginTop: "60px",
          marginBottom: "20px",
          marginLeft: "9.5rem",
        }}
      >
        Tambah
      </button>
      <div>
        {namaJenis === "" ? (
          <>
            <TabelUsage
              currentItems={currentItems}
              editUsaegAset={editUsaegAset}
              softUsageAset={softUsageAset}
              hardUsagekAset={hardUsagekAset}
              role={role}
            />
            <div className="card-footer">
              <div>
                <Paginate
                  itemsPerPage={itemsPerPage}
                  totalItems={listUsage.length}
                  paginate={paginate}
                />
              </div>
            </div>
          </>
        ) : (
          <TabelSearch
            usages={usage}
            editUsaegAset={editUsaegAset}
            softUsageAset={softUsageAset}
            hardUsagekAset={hardUsagekAset}
            role={role}
          />
        )}
      </div>
      <ModalPemakaian modal={modal} setModal={setModal} toggle={toggle} />
      <ModalPemakaianUpd
        open={open}
        setOpen={setOpen}
        toggleOpen={toggleOpen}
        handleChange={handleChange}
        modelUsage={modelUsage}
      />
    </>
  );
}

export default IndexPemakaian;
