import React from "react";
import document from "../../assets/document.svg";
import { Link } from "react-router-dom";

function LaporanIndex() {
  return (
    <>
      <div className="d-flex justify-content-evenly align-items-center flex-wrap py-5">
        <div
          className="card mb-3"
          style={{ maxWidth: "540px", backgroundColor: "#e7e7e7" }}
        >
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={document}
                className="img-fluid rounded-start p-3"
                alt="document"
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Laporan Aset</h5>
                <p className="card-text">
                  Laporan semua aset sekolah yang dimiliki.
                </p>
                <p className="card-text">
                  <Link style={{ textDecoration: "none" }} to="/laporan/aset">
                    <button className="text-body-secondary btn btn-primary">
                      Lihat Laporan
                    </button>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="card mb-3"
          style={{ maxWidth: "540px", backgroundColor: "#e7e7e7" }}
        >
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={document}
                className="img-fluid rounded-start p-3"
                alt="document"
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Laporan Pemakaian Aset</h5>
                <p className="card-text">
                  Laporan semua aset berdasarkan pemakaian masing-masing.
                </p>
                <p className="card-text">
                  <Link style={{ textDecoration: "none" }} to="/laporan/usage">
                    <button className="text-body-secondary btn btn-primary">
                      Lihat Laporan
                    </button>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="card mb-3"
          style={{ maxWidth: "540px", backgroundColor: "#e7e7e7" }}
        >
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={document}
                className="img-fluid rounded-start p-3"
                alt="document"
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Laporan Summary Aset</h5>
                <p className="card-text">
                  Laporan semua aset sekolah yang dimiliki secara ringkas.
                </p>
                <p className="card-text">
                  <button className="text-body-secondary btn btn-primary">
                    Lihat Laporan
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="card mb-3"
          style={{ maxWidth: "540px", backgroundColor: "#e7e7e7" }}
        >
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={document}
                className="img-fluid rounded-start p-3"
                alt="document"
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Laporan Pembelian Aset</h5>
                <p className="card-text">
                  Laporan semua pembelian aset berdasarkan sekolah.
                </p>
                <p className="card-text">
                  <Link
                    style={{ textDecoration: "none" }}
                    to="/laporan/purchase"
                  >
                    <button className="text-body-secondary btn btn-primary">
                      Lihat Laporan
                    </button>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LaporanIndex;
