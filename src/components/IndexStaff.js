import React from "react";
import IndexJenis from "../components/dashboard/jenis/IndexJenis";
import IndexKategori from "../components/dashboard/kategori/IndexKategori";
import StokWidget from "../components/dashboard/widget/StokWidget";
import UsageWidget from "../components/dashboard/widget/UsageWidget";
import Footer from "./footer/Footer";

function IndexStaff() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          margin: "20px 0",
          flexWrap: "wrap",
        }}
      >
        <IndexJenis />
        <IndexKategori />
      </div>
      <div style={{ marginTop: "50px", marginBottom: "20px" }}>
        <h2
          style={{
            textAlign: "center",
            border: "1px solid #B0C4DE",
            padding: "8px 16px",
            borderRadius: "20px",
            width: "26%",
            margin: "auto",
          }}
        >
          Penyimpanan Stok Aset
        </h2>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          gap: "2rem",
          flexWrap: "wrap",
          margin: "10px 0px",
        }}
      >
        <StokWidget />
      </div>
      <div style={{ marginTop: "50px", marginBottom: "20px" }}>
        <h2
          style={{
            textAlign: "center",
            border: "1px solid #B0C4DE",
            padding: "8px 16px",
            borderRadius: "20px",
            width: "26%",
            margin: "auto",
          }}
        >
          Aset Dalam Pemakaian
        </h2>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          gap: "2rem",
          flexWrap: "wrap",
          margin: "10px 0px",
        }}
      >
        <UsageWidget />
      </div>
      <Footer />
    </>
  );
}

export default IndexStaff;
