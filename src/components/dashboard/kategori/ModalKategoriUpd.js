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
import KategoriAsetService from "../../service/KategoriAsetService";
import Cookies from "js-cookie";

function ModalKategoriUpd({ open, setOpen, toggleOpen, handleChange, modelKategoriAset }) {
  const [role, setRole] = useState();
  const date = new Date();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await KategoriAsetService.editKategoriAset(
        modelKategoriAset
      );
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
        <ModalHeader toggle={toggleOpen}>Edit Kategori Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleEdit}>
            <FormGroup>
              <Label for="nama_kategori">Kategori Aset</Label>
              <Input
                id="nama_kategori"
                name="nama_kategori"
                placeholder="Kategori Aset"
                type="text"
                autoComplete="off"
                onChange={handleChange}
                value={modelKategoriAset.nama_kategori}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="update_by"
                onChange={handleChange}
                value={(modelKategoriAset.updated_by = role)}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="update_date"
                onChange={handleChange}
                value={(modelKategoriAset.updated_date = date)}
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

export default ModalKategoriUpd;
