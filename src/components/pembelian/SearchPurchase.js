import React from "react";
import { Button, FormGroup, Input, Label } from "reactstrap";

function SearchPurchase({ handleChange, value, searchPurchase }) {
  return (
    <>
      <div className="my-3">
        <FormGroup>
          <Label for="tgl_awal">Tanggal Awal</Label>
          <Input
            id="tgl_awal"
            name="tgl_awal"
            placeholder="YYYY-MM-DD"
            type="text"
            onChange={handleChange}
            value={value.tgl_awal}
            autoComplete="off"
          />
        </FormGroup>
      </div>
      <div className="my-3">
        <FormGroup>
          <Label for="tgl_akhir">Tanggal Akhir</Label>
          <Input
            id="tgl_akhir"
            name="tgl_akhir"
            placeholder="YYYY-MM-DD"
            type="text"
            onChange={handleChange}
            value={value.tgl_akhir}
            autoComplete="off"
          />
        </FormGroup>
      </div>
      <div className="my-3">
        <Button color="info" className="w-100" onClick={searchPurchase}>
          Cari
        </Button>
      </div>
    </>
  );
}

export default SearchPurchase;
