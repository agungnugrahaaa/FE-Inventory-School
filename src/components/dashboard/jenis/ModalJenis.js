import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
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

function ModalJenis({ modal, setModal, toggle }) {
  const [role, setRole] = useState();
  const date = new Date();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const formik = useFormik({
    initialValues: {
      nama_jenis: "",
      created_by: "",
      created_at: date,
      is_delete: false,
    },
    validationSchema: Yup.object({
      nama_jenis: Yup.string()
        .required("Jenis aset is required!")
        .matches(
          /^[A-Za-z\s]+$/,
          "Jenis hanya boleh berisi huruf dan spasi!"
        )
        .max(50, "Maksimal 50 karakter"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await JenisAsetService.addJenisAset(values);
        if (response.success === true) {
          // alert(response.result);
          setModal(!modal);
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
      // console.log(values);
    },
  });

  return (
    <div>
      <Modal isOpen={modal} centered>
        <ModalHeader toggle={toggle}>Input Jenis Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={formik.handleSubmit}>
            <FormGroup>
              <Label for="nama_jenis">Jenis Aset</Label>
              <Input
                id="nama_jenis"
                name="nama_jenis"
                placeholder="Jenis Aset"
                type="text"
                autoComplete="off"
                value={formik.values.nama_jenis}
                onChange={formik.handleChange}
              />
              {formik.errors.nama_jenis && formik.touched.nama_jenis && (
                <p className="ml-1 text-danger">{formik.errors.nama_jenis}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="create_by"
                onChange={formik.handleChange}
                value={(formik.values.created_by = role)}
              />
            </FormGroup>
            <div style={{ float: "right" }}>
              <Button color="primary" type="submit">
                Submit
              </Button>{" "}
              <Button color="secondary" onClick={toggle}>
                Cancel
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
}

export default ModalJenis;
