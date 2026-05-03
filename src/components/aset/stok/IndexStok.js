import React, { useEffect, useState } from "react";
import ModalStok from "./modal/ModalStok";
import SearchStok from "./SearchStok";
import StokAsetService from "../../service/StokAsetService";
import ModalStokUpd from "./modal/ModalStokUpd";
import Cookies from "js-cookie";
import Paginate from "./Paginate";
import TabelStok from "./tabel/TabelStok";
import TabelSearch from "./tabel/TabelSearch";

function IndexStok() {
  const [modal, setModal] = useState(false);
  const [listStokAset, setListStokAset] = useState([]);
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState();
  const [aset, setAset] = useState([]);
  const [namaJenis, setNamaJenis] = useState("");
  const [modelStok, setModelStok] = useState({
    aset_id: "",
    nama_jenis: "",
    nama_kategori: "",
    tgl_pembelian: "",
    kondisi: "",
    is_delete: false,
    usage: false,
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
    fetchStokAset();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchStokAset = async () => {
    try {
      const response = await StokAsetService.getAll();
      if (response.success === true) {
        setListStokAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const editStokAset = async (id) => {
    try {
      const response = await StokAsetService.stokById(id);
      if (response.success === true) {
        setModelStok(response.result[0]);
        setOpen(!open);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const softStokAset = async (id) => {
    try {
      const response = await StokAsetService.deleteSoftStokAset(
        id,
        (modelStok.deleted_by = role)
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

  const hardStokAset = async (id) => {
    try {
      const response = await StokAsetService.deleteHardStokAset(id)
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
    setModelStok({
      ...modelStok,
      [e.target.name]: e.target.value,
    });
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listStokAset.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <SearchStok
        setAset={setAset}
        namaJenis={namaJenis}
        setNamaJenis={setNamaJenis}
      />
      <button
        className="btn btn-success"
        id="tambah-stok"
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
            <TabelStok
              currentItems={currentItems}
              role={role}
              editStokAset={editStokAset}
              softStokAset={softStokAset}
              hardStokAset={hardStokAset}
            />
            <div className="card-footer">
              <div>
                <Paginate
                  itemsPerPage={itemsPerPage}
                  totalItems={listStokAset.length}
                  paginate={paginate}
                />
              </div>
            </div>
          </>
        ) : (
          <TabelSearch
            aset={aset}
            role={role}
            editStokAset={editStokAset}
            softStokAset={softStokAset}
            hardStokAset={hardStokAset}
          />
        )}
      </div>
      <ModalStok modal={modal} toggle={toggle} setModal={setModal} />
      <ModalStokUpd
        open={open}
        setOpen={setOpen}
        toggleOpen={toggleOpen}
        modelStok={modelStok}
        handleChange={handleChange}
      />
    </div>
  );
}

export default IndexStok;
