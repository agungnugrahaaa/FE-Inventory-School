import React, { useEffect, useState } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import PurchaseService from "../../service/PurchaseService";
import Cookies from "js-cookie";

function ModalPurchaseUpd({ open, setOpen, toggle, handleChange, modelPurchase }) {
  const date = new Date();
  const [role, setRole] = useState();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await PurchaseService.editPurchase(modelPurchase);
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
    <>
      <Modal isOpen={open} centered>
        <ModalHeader toggle={toggle}>Edit Kategori Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleEdit}>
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
                <option selected value={modelPurchase.jenis_id}>
                  {modelPurchase.nama_jenis}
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
                <option selected value={modelPurchase.kategori_id}>
                  {modelPurchase.nama_kategori}
                </option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="jumlah">Jumlah</Label>
              <Input
                id="jumlah"
                name="jumlah"
                placeholder="Jumlah"
                // type="number"
                autoComplete="off"
                onChange={handleChange}
                value={modelPurchase.jumlah}
              />
            </FormGroup>
            <FormGroup>
              <Label for="kondisi">Kondisi Aset</Label>
              <Input
                id="kondisi"
                name="kondisi"
                type="select"
                onChange={handleChange}
                // value={modelPurchase.kondisi}
              >
                <option selected value={modelPurchase.kondisi}>{modelPurchase.kondisi}</option>
                <option value="Bagus">Bagus</option>
                <option value="Rusak">Rusak</option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="tgl_beli">Tanggal Pembelian</Label>
              <Input
                id="tgl_beli"
                name="tgl_beli"
                placeholder="Tanggal Pembelian"
                type="date"
                autoComplete="off"
                onChange={handleChange}
                value={modelPurchase.tgl_beli}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateBy"
                onChange={handleChange}
                value={(modelPurchase.updated_by = role)}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateDate"
                onChange={handleChange}
                value={(modelPurchase.updated_date = date)}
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
    </>
  );
}

export default ModalPurchaseUpd;
