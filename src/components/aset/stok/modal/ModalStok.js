import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Button,
  Form,
  FormGroup,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
} from "reactstrap";
import StokAsetService from "../../../service/StokAsetService";
import JenisAsetService from "../../../service/JenisAsetService";
import KategoriAsetService from "../../../service/KategoriAsetService";
import Cookies from "js-cookie";

function ModalStok({ modal, setModal, toggle }) {
  const date = new Date();
  const [jenisAset, setJenisAset] = useState([]);
  const [kategoriAset, setKategoriAset] = useState([]);
  const [role, setRole] = useState();

  const formik = useFormik({
    initialValues: {
      aset_id: "",
      jenis_id: "",
      kategori_id: "",
      tgl_pembelian: "",
      kondisi: "",
      created_by: "",
      created_date: date,
      is_delete: false,
    },
    validationSchema: Yup.object({
      aset_id: Yup.string()
        .required("Id aset is required!")
        .matches(
          /^(?!.*--)[A-Za-z0-9-]+$/,
          "ID Aset tidak valid!"
        )
        .max(10, "Maksimal 10 karakter"),
      jenis_id: Yup.string().required("Jenis aset is required!"),
      kategori_id: Yup.string().required("Kategori aset is required!"),
      tgl_pembelian: Yup.string().required(
        "Tanggal Pembelian aset is required!"
      ),
      kondisi: Yup.string().required("Kondisi aset is required!"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await StokAsetService.addStokAset(values);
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

  useEffect(() => {
    getJenisAset();
    getKategoriAset();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const getJenisAset = async () => {
    try {
      const response = await JenisAsetService.getAll();
      if (response.success === true) {
        setJenisAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const getKategoriAset = async () => {
    try {
      const response = await KategoriAsetService.getAll();
      if (response.success === true) {
        setKategoriAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  return (
    <div>
      <Modal isOpen={modal} centered>
        <ModalHeader toggle={toggle}>Input Stok Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={formik.handleSubmit}>
            <FormGroup>
              <Label for="jenis_id">Jenis Aset</Label>
              <Input
                id="jenis_id"
                name="jenis_id"
                type="select"
                onChange={formik.handleChange}
              >
                <option key={"choose"} value={""} disabled selected>
                  choose...
                </option>
                {jenisAset &&
                  jenisAset.map((jenis) => (
                    <option key={jenis.id} value={jenis.id}>
                      {jenis.nama_jenis}
                    </option>
                  ))}
              </Input>
              {formik.errors.jenis_id && formik.touched.jenis_id && (
                <p className="ml-1 text-danger">{formik.errors.jenis_id}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="kategori_id">Kategori Aset</Label>
              <Input
                id="kategori_id"
                name="kategori_id"
                type="select"
                onChange={formik.handleChange}
              >
                <option key={"choose"} value={""} disabled selected>
                  choose...
                </option>
                {kategoriAset &&
                  kategoriAset.map((kategori) => (
                    <option key={kategori.id} value={kategori.id}>
                      {kategori.nama_kategori}
                    </option>
                  ))}
              </Input>
              {formik.errors.kategori_id && formik.touched.kategori_id && (
                <p className="ml-1 text-danger">{formik.errors.kategori_id}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="aset_id">ID Aset</Label>
              <Input
                id="aset_id"
                name="aset_id"
                placeholder="ID Aset"
                type="text"
                autoComplete="off"
                value={formik.values.aset_id}
                onChange={formik.handleChange}
              />
              {formik.errors.aset_id && formik.touched.aset_id && (
                <p className="ml-1 text-danger">{formik.errors.aset_id}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="tgl_pembelian">Tanggal Pembelian</Label>
              <Input
                id="tgl_pembelian"
                name="tgl_pembelian"
                placeholder="Tanggal Pembelian"
                type="date"
                autoComplete="off"
                value={formik.values.tgl_pembelian}
                onChange={formik.handleChange}
              />
              {formik.errors.tgl_pembelian && formik.touched.tgl_pembelian && (
                <p className="ml-1 text-danger">
                  {formik.errors.tgl_pembelian}
                </p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="kondisi">Kondisi Aset</Label>
              <Input
                id="kondisi"
                name="kondisi"
                type="select"
                onChange={formik.handleChange}
              >
                <option selected>choose...</option>
                <option value="Bagus">Bagus</option>
                <option value="Rusak">Rusak</option>
              </Input>
              {formik.errors.kondisi && formik.touched.kondisi && (
                <p className="ml-1 text-danger">{formik.errors.kondisi}</p>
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

export default ModalStok;
