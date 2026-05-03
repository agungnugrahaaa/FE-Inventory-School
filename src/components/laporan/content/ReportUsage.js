import React, { useEffect, useState } from "react";
import { Table } from "reactstrap";
import ReportService from "../../service/ReportService";

function ReportUsage() {
  const [usageReport, setUsageReport] = useState([]);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const response = await ReportService.getAsetUsage();
      if (response.success === true && response.status_code === "00") {
        setUsageReport(response.data);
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
          <th>Pemakaian</th>
          <th>Kondisi</th>
          <th>Jumlah</th>
        </tr>
      </thead>
      <tbody>
        {usageReport &&
          usageReport.map((usage, index) => (
            <tr key={index}>
              <th scope="row" style={{ paddingLeft: "1rem" }}>
                {index + 1}
              </th>
              <td>{usage.nama_jenis}</td>
              <td>{usage.nama_kategori}</td>
              <td>{usage.pemakaian}</td>
              <td>{usage.kondisi}</td>
              <td style={{ paddingLeft: "2rem" }}>{usage.jumlah}</td>
            </tr>
          ))}
      </tbody>
    </Table>
  );
}

export default ReportUsage;
