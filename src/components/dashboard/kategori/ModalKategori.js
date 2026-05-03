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
import KategoriAsetService from "../../service/KategoriAsetService";
import Cookies from "js-cookie";

function ModalKategori({ modal, setModal, toggle }) {
  const [role, setRole] = useState();
  const date = new Date();

  useEffect(() => {
    setRole(Cookies.get("role_id"));
  }, [role]);

  const formik = useFormik({
    initialValues: {
      nama_kategori: "",
      created_by: "",
      created_at: date,
      is_delete: false,
    },
    validationSchema: Yup.object({
      nama_kategori: Yup.string()
        .required("Kategori aset is required!")
        .matches(
          /^[A-Za-z\s]+$/,
          "Kategori hanya boleh berisi huruf dan spasi!"
        )
        .max(50, "Maksimal 50 karakter"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await KategoriAsetService.addKategoriAset(values);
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
        <ModalHeader toggle={toggle}>Input Kategori Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={formik.handleSubmit}>
            <FormGroup>
              <Label for="nama_kategori">Kategori Aset</Label>
              <Input
                id="nama_kategori"
                name="nama_kategori"
                placeholder="Kategori Aset"
                type="text"
                autoComplete="off"
                value={formik.values.nama_kategori}
                onChange={formik.handleChange}
              />
              {formik.errors.nama_kategori && formik.touched.nama_kategori && (
                <p className="ml-1 text-danger">
                  {formik.errors.nama_kategori}
                </p>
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

export default ModalKategori;
