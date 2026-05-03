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
import JenisAsetService from "../../service/JenisAsetService";
import Cookies from "js-cookie";

function ModalJenisUpd({ open, setOpen, toggleOpen, handleChange, modelJenisAset }) {
  const [role, setRole] = useState();
  const date = new Date();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const response = await JenisAsetService.editJenisAset(modelJenisAset);
      console.log(response)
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
        <ModalHeader toggle={toggleOpen}>Edit Jenis Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleEdit}>
            <FormGroup>
              <Label for="nama_jenis">Jenis Aset</Label>
              <Input
                id="nama_jenis"
                name="nama_jenis"
                placeholder="Jenis Aset"
                type="text"
                autoComplete="off"
                onChange={handleChange}
                value={modelJenisAset.nama_jenis}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="update_by"
                onChange={handleChange}
                value={(modelJenisAset.updated_by = role)}
              />
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="update_date"
                onChange={handleChange}
                value={(modelJenisAset.updated_at = date)}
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

export default ModalJenisUpd;
