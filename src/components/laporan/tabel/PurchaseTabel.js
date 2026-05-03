import moment from "moment";
import React from "react";
import { Table } from "reactstrap";

function PurchaseTabel({ purchaseReport }) {
  return (
    <Table hover style={{ width: "85%", margin: "3rem auto" }}>
      <thead>
        <tr>
          <th>No</th>
          <th>Jenis Aset</th>
          <th>Kategori Aset</th>
          <th>Tanggal Beli</th>
          <th>Kondisi</th>
          <th>Jumlah</th>
        </tr>
      </thead>
      <tbody>
        {purchaseReport &&
          purchaseReport.map((purchase, index) => (
            <tr key={index}>
              <th scope="row" style={{ paddingLeft: "1rem" }}>
                {index + 1}
              </th>
              <td>{purchase.nama_jenis}</td>
              <td>{purchase.nama_kategori}</td>
              <td>{moment(purchase.tgl_beli).format("LL")}</td>
              <td>{purchase.kondisi}</td>
              <td style={{ paddingLeft: "2rem" }}>{purchase.jumlah}</td>
            </tr>
          ))}
      </tbody>
    </Table>
  );
}

export default PurchaseTabel;
