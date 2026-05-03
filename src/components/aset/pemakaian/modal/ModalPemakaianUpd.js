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
import Cookies from "js-cookie";
import UsageAsetService from "../../../service/UsageAsetService";

function ModalPemakaianUpd({
  handleChange,
  setOpen,
  toggleOpen,
  open,
  modelUsage,
}) {
  const date = new Date();
  const [role, setRole] = useState();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const handleEdit = async (e) => {
    e.preventDefault();
    const validRegex = /^[A-Za-z0-9\s-]+$/;

    if (
      !validRegex.test(modelUsage.pemakaian)
    ) {
      Swal.fire({
        icon: "error",
        title: "Input tidak valid",
      });
      return;
    }

    try {
      const response = await UsageAsetService.editUsageAset(modelUsage);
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
        <ModalHeader toggle={toggleOpen}>Edit Pemakaian Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleEdit}>
            <FormGroup>
              <Label for="aset_id">ID Aset</Label>
              <Input
                id="aset_id"
                name="aset_id"
                type="select"
                onChange={handleChange}
                readOnly
                disabled
              >
                <option value={modelUsage.aset_id} disabled selected>
                  {modelUsage.aset_id}
                </option>
              </Input>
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
                <option value={modelUsage.jenis_id} disabled selected>
                  {modelUsage.nama_jenis}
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
                <option value={modelUsage.kategori_id} disabled selected>
                  {modelUsage.nama_kategori}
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
                value={modelUsage.tgl_pembelian}
                readOnly
                disabled
              />
            </FormGroup>
            <FormGroup>
              <Label for="kondisi">Kondisi Aset</Label>
              <Input
                id="kondisi"
                name="kondisi"
                type="select"
                onChange={handleChange}
                value={modelUsage.kondisi}
              >
                <option value="Bagus">Bagus</option>
                <option value="Rusak">Rusak</option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="pemakaian">Pemakaian Aset</Label>
              <Input
                id="pemakaian"
                name="pemakaian"
                placeholder="Pemakaian Aset"
                type="text"
                autoComplete="off"
                onChange={handleChange}
                value={modelUsage.pemakaian}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateBy"
                onChange={handleChange}
                value={(modelUsage.updated_by = role)}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="updateDate"
                onChange={handleChange}
                value={(modelUsage.updated_at = date)}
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

export default ModalPemakaianUpd;
