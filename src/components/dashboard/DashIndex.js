import React from "react";
import IndexAkun from "./akun/IndexAkun";
import IndexJenis from "./jenis/IndexJenis";
import IndexKategori from "./kategori/IndexKategori";
import StokWidget from "./widget/StokWidget";
import UsageWidget from "./widget/UsageWidget";
import Footer from "../footer/Footer";

function DashIndex() {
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
        <IndexAkun />
        <IndexKategori />
        <IndexJenis />
      </div>
      <div style={{marginTop: '50px', marginBottom: '20px'}}>
        <h2
          style={{
            textAlign: "center",
            border: "1px solid #B0C4DE",
            padding: "8px 16px",
            borderRadius: "20px",
            width: '26%',
            margin: 'auto'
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
          margin: '10px 0px'
        }}
      >
        <StokWidget />
      </div>
      <div style={{marginTop: '50px', marginBottom: '20px'}}>
        <h2
          style={{
            textAlign: "center",
            border: "1px solid #B0C4DE",
            padding: "8px 16px",
            borderRadius: "20px",
            width: '26%',
            margin: 'auto'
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
          margin: '10px 0px'
        }}
      >
        <UsageWidget />
      </div>
      <Footer />
    </>
  );
}

export default DashIndex;
