import React, { useEffect, useState } from "react";
import { Button, Input } from "reactstrap";
import ReportService from "../../service/ReportService";
import PurchaseTabel from "../tabel/PurchaseTabel";

function ReportPurchase() {
  const [purchaseReport, setPurchaseReport] = useState([]);
  const [search, setSearch] = useState(false);
  const [value, setValue] = useState({
    tgl_awal: "",
    tgl_akhir: "",
  });

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setSearch(false);
      const response = await ReportService.getAsetPurchase();
      if (response.success === true && response.status_code === "00") {
        setPurchaseReport(response.data);
      } else {
        console.log(error);
      }
    } catch (error) {
      console.log(error + "<== error");
    }
  };

  const handleChangeSearch = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          margin: "2rem auto",
          width: "30%",
        }}
      >
        <Button color="success" style={{ marginRight: "2px" }}>
          Search
        </Button>
        <Input
          type="text"
          name="tgl_awal"
          style={{ marginLeft: "2px" }}
          placeholder="Tanggal Awal"
          autoComplete="off"
          onChange={handleChangeSearch}
        />
        <Input
          type="text"
          name="tgl_akhir"
          style={{ marginLeft: "2px" }}
          placeholder="Tanggal Akhir"
          autoComplete="off"
          onChange={handleChangeSearch}
        />
      </div>
      <PurchaseTabel purchaseReport={purchaseReport} />
    </>
  );
}

export default ReportPurchase;
