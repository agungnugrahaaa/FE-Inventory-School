import React, { useState, useEffect } from "react";
import { Button, Form, FormGroup, Input, Label } from "reactstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import JenisAsetService from "../../service/JenisAsetService";
import KategoriAsetService from "../../service/KategoriAsetService";
import PurchaseService from "../../service/PurchaseService";
import Cookies from "js-cookie";

function FormPurchase() {
  const [listJenis, setListJenis] = useState([]);
  const [listKategori, setListKategori] = useState([]);
  const [role, setRole] = useState();
  const date = new Date();

  const formik = useFormik({
    initialValues: {
      jenis_id: "",
      kategori_id: "",
      jumlah: "",
      tgl_beli: "",
      kondisi: "",
      created_by: "",
      created_at: date,
    },
    validationSchema: Yup.object({
      jenis_id: Yup.string().required("Jenis is required"),
      kategori_id: Yup.string().required("Kategori is required"),
      jumlah: Yup.string().required("Jumlah is required"),
      tgl_beli: Yup.string().required("Tanggal Beli is required"),
      kondisi: Yup.string().required("Kondisi is required"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await PurchaseService.addPurchase(values);
        if (response.success === true) {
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
      console.log(values);
    },
  });

  useEffect(() => {
    fetchJenis();
    fetchKategori();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchJenis = async () => {
    try {
      const response = await JenisAsetService.getAll();
      if (response.success === true) {
        setListJenis(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const fetchKategori = async () => {
    try {
      const response = await KategoriAsetService.getAll();
      if (response.success === true) {
        setListKategori(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  return (
    <>
      <Form onSubmit={formik.handleSubmit}>
        <h2 style={{ marginBottom: "2rem" }} className="text-center">
          Form Input Pembelian
        </h2>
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
            {listJenis &&
              listJenis.map((jenis) => (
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
            {listKategori &&
              listKategori.map((kategori) => (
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
          <Label for="jumlah">Jumlah</Label>
          <Input
            id="jumlah"
            name="jumlah"
            placeholder="Jumlah"
            // type="number"
            onChange={formik.handleChange}
            value={formik.values.jumlah}
          />
          {formik.errors.jumlah && formik.touched.jumlah && (
            <p className="ml-1 text-danger">{formik.errors.jumlah}</p>
          )}
        </FormGroup>
        <FormGroup>
          <Label for="tgl_beli">Tanggal Pembelian</Label>
          <Input
            id="tgl_beli"
            name="tgl_beli"
            placeholder="Tanggal Beli"
            type="date"
            onChange={formik.handleChange}
            value={formik.values.tgl_beli}
          />
          {formik.errors.tgl_beli && formik.touched.tgl_beli && (
            <p className="ml-1 text-danger">{formik.errors.tgl_beli}</p>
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
            <option key={"choose"} value={""} disabled selected>
              choose...
            </option>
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
        <div>
          <Button color="primary" style={{ width: "100%" }} type="submit">
            Submit
          </Button>
        </div>
      </Form>
    </>
  );
}

export default FormPurchase;
