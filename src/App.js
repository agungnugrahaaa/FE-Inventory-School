import React, { useEffect, useState } from "react";
import TopNav from "./components/navbar/TopNav";
import { Route, Routes } from "react-router-dom";
import DashIndex from "./components/dashboard/DashIndex";
import IndexStok from "./components/aset/stok/IndexStok";
import IndexPemakaian from "./components/aset/pemakaian/IndexPemakaian";
import BuyIndex from "./components/pembelian/BuyIndex";
import LoginHome from "./components/auth/LoginHome";
import Cookies from "js-cookie";
import IndexStaff from "./components/IndexStaff";
import LaporanIndex from "./components/laporan/LaporanIndex";
import ReportAset from "./components/laporan/content/ReportAset";
import ReportUsage from "./components/laporan/content/ReportUsage";
import ReportPurchase from "./components/laporan/content/ReportPurchase";

function App() {
  const [role, setRole] = useState();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  return (
    <div>
      {/* <Routes>
        <Route path="/" element={<LoginHome />} />
      </Routes> */}
      {parseInt(role) === 1 ? (
        <>
          <TopNav />
          <Routes>
            {/* <Route path="/" element={<LoginHome />} /> */}
            <Route path="/dashboard" element={<DashIndex />} />
            <Route path="/stok" element={<IndexStok />} />
            <Route path="/pemakaian" element={<IndexPemakaian />} />
            <Route path="/pembelian" element={<BuyIndex />} />
            <Route path="/laporan" element={<LaporanIndex />} />
            <Route path="/laporan/aset" element={<ReportAset />} />
            <Route path="/laporan/usage" element={<ReportUsage />} />
            <Route path="/laporan/purchase" element={<ReportPurchase />} />
          </Routes>
        </>
      ) : parseInt(role) === 2 ? (
        <>
          <TopNav />
          <Routes>
            <Route path="/dash/staff" element={<IndexStaff />} />
            <Route path="/stok" element={<IndexStok />} />
            <Route path="/pemakaian" element={<IndexPemakaian />} />
            <Route path="/pembelian" element={<BuyIndex />} />
            <Route path="/laporan" element={<LaporanIndex />} />
          </Routes>
        </>
      ) : (
        // redirect("/")
        <LoginHome />
      )}
    </div>
  );
}

export default App;
