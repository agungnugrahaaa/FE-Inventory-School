import React, { useEffect, useState } from "react";
import { Table } from "reactstrap";
import ReportService from "../../service/ReportService";

function ReportAset() {
  const [asetReport, setAsetReport] = useState([]);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const response = await ReportService.getAsetReport();
      if (response.success === true && response.status_code === "00") {
        setAsetReport(response.data);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<== error");
    }
  };

  return (
    <Table hover style={{ width: "85%", margin: "3rem auto" }}>
      <thead>
        <tr>
          <th>No</th>
          <th>Jenis Aset</th>
          <th>Kategori Aset</th>
          <th>Kondisi</th>
          <th>Jumlah</th>
        </tr>
      </thead>
      <tbody>
        {asetReport &&
          asetReport.map((aset, index) => (
            <tr key={index}>
              <th scope="row" style={{ paddingLeft: "1rem" }}>
                {index + 1}
              </th>
              <td>{aset.nama_jenis}</td>
              <td>{aset.nama_kategori}</td>
              <td>{aset.kondisi}</td>
              <td style={{ paddingLeft: "2rem" }}>{aset.jumlah}</td>
            </tr>
          ))}
      </tbody>
    </Table>
  );
}

export default ReportAset;
