import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import StokAsetService from "../../../service/StokAsetService";
import Cookies from "js-cookie";

function ModalStokUpd({ open, setOpen, toggleOpen, modelStok, handleChange }) {
  const date = new Date();
  const [role, setRole] = useState();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await StokAsetService.editStokAset(modelStok);
      if (response.success === true) {
        // alert(response.result);
        setOpen(!open);
        let timerInterval;
        Swal.fire({
          title: `${response.result}`,
          html: "I will close in <b></b> milliseconds.",
          timer: 1000,
          timerProgressBar: true,
          didOpen: () => {
            Swal.showLoading();
            const b = Swal.getHtmlContainer().querySelector("b");
            timerInterval = setInterval(() => {
              b.textContent = Swal.getTimerLeft();
            }, 100);
          },
          willClose: () => {
            clearInterval(timerInterval);
            window.location.reload();
          },
        }).then((result) => {
          /* Read more about handling dismissals below */
          if (result.dismiss === Swal.DismissReason.timer) {
            console.log("I was closed by the timer");
          }
        });
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  return (
    <div>
      <Modal isOpen={open} centered>
        <ModalHeader toggle={toggleOpen}>Edit Stok Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleEdit}>
            <FormGroup>
              <Label for="aset_id">ID Aset</Label>
              <Input
                id="aset_id"
                name="aset_id"
                placeholder="ID Aset"
                type="text"
                autoComplete="off"
                onChange={handleChange}
                value={modelStok.aset_id}
              />
            </FormGroup>
            <FormGroup>
              <Label for="jenis_id">Jenis Aset</Label>
              <Input
                id="jenis_id"
                name="jenis_id"
                type="select"
                onChange={handleChange}
                readOnly
                disabled
              >
                <option selected value={modelStok.jenis_id}>
                  {modelStok.nama_jenis}
                </option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="kategori_id">Kategori Aset</Label>
              <Input
                id="kategori_id"
                name="kategori_id"
                type="select"
                onChange={handleChange}
                readOnly
                disabled
              >
                <option selected value={modelStok.kategori_id}>
                  {modelStok.nama_kategori}
                </option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="tgl_pembelian">Tanggal Pembelian</Label>
              <Input
                id="tgl_pembelian"
                name="tgl_pembelian"
                placeholder="Tanggal Pembelian"
                type="date"
                autoComplete="off"
                onChange={handleChange}
                value={modelStok.tgl_pembelian}
              />
            </FormGroup>
            <FormGroup>
              <Label for="kondisi">Kondisi Aset</Label>
              <Input
                id="kondisi"
                name="kondisi"
                type="select"
                onChange={handleChange}
                // value={modelStok.kondisi}
              >
                <option selected value={modelStok.kondisi}>{modelStok.kondisi}</option>
                <option value="Bagus">Bagus</option>
                <option value="Rusak">Rusak</option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateBy"
                onChange={handleChange}
                value={(modelStok.updated_by = role)}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateDate"
                onChange={handleChange}
                value={(modelStok.updated_date = date)}
              />
            </FormGroup>
            <div style={{ float: "right" }}>
              <Button color="primary" type="submit">
                Submit
              </Button>{" "}
              <Button color="secondary" onClick={() => setOpen(!open)}>
                Cancel
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default ModalStokUpd;
