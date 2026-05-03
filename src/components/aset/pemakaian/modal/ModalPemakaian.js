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
import UsageAsetService from "../../../service/UsageAsetService";
import Cookies from "js-cookie";

function ModalPemakaian({ modal, setModal, toggle }) {
  const date = new Date();
  const [listStok, setListStok] = useState([]);
  const [role, setRole] = useState();

  const formik = useFormik({
    initialValues: {
      aset_id: "",
      nama_jenis: "",
      nama_kategori: "",
      jenis_id: "",
      kategori_id: "",
      tgl_pembelian: "",
      kondisi: "",
      pemakaian: "",
      is_delete: false,
      usage: true,
      created_by: "",
      created_at: date,
    },
    validationSchema: Yup.object({
      aset_id: Yup.string().required("Id aset is required!"),
      pemakaian: Yup.string()
        .required("Pemakaian aset is required!")
        .matches(/^[A-Za-z0-9\s-]+$/, "Pemakaian invalid."),
    }),
    onSubmit: async (values) => {
      try {
        const response = await UsageAsetService.addUsageAset(values);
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
        console.log(error + "<= error");
      }
      // console.log(values);
    },
  });

  useEffect(() => {
    fetchStokAset();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchStokAset = async () => {
    try {
      const response = await StokAsetService.getAll();
      if (response.success === true) {
        setListStok(response.result);
        // console.log(response.result)
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  const getDataAset = async (aset_id) => {
    try {
      const response = await StokAsetService.stokByIdAset(aset_id);
      // console.log(response.result[0]);
      if (response.success === true) {
        const dataAset = response.result[0]; // Ambil data aset pertama dari hasil query
        formik.setValues({
          aset_id: dataAset.aset_id,
          nama_jenis: dataAset.nama_jenis,
          nama_kategori: dataAset.nama_kategori,
          jenis_id: dataAset.jenis_id,
          kategori_id: dataAset.kategori_id,
          tgl_pembelian: dataAset.tgl_pembelian,
          kondisi: dataAset.kondisi,
          pemakaian: dataAset.pemakaian,
          created_by: dataAset.created_by,
        });
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
    // alert(id)
  };

  return (
    <div>
      <Modal isOpen={modal} centered>
        <ModalHeader toggle={toggle}>Input Pemakaian Aset</ModalHeader>
        <ModalBody>
          <Form onSubmit={formik.handleSubmit}>
            <FormGroup>
              <Label for="aset_id">ID Aset</Label>
              <Input
                id="aset_id"
                name="aset_id"
                type="select"
                onChange={(e) => {
                  formik.handleChange(e);
                  const selectedId = e.target.value;
                  getDataAset(selectedId);
                }}
              >
                <option key={"choose"} value={""} disabled selected>
                  choose...
                </option>
                {listStok &&
                  listStok.map((stok) => (
                    <option
                      key={stok.id}
                      value={stok.aset_id}
                      onClick={() => getDataAset(value)}
                    >
                      {stok.aset_id}
                    </option>
                  ))}
              </Input>
              {formik.errors.aset_id && formik.touched.aset_id && (
                <p className="ml-1 text-danger">{formik.errors.aset_id}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="jenis_id">Jenis Aset</Label>
              <Input
                id="jenis_id"
                name="jenis_id"
                type="select"
                onChange={formik.handleChange}
                readOnly
                disabled
              >
                <option
                  key={"choose"}
                  value={formik.values.jenis_id}
                  disabled
                  selected
                >
                  {formik.values.nama_jenis}
                </option>
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="kategori_id">Kategori Aset</Label>
              <Input
                id="kategori_id"
                name="kategori_id"
                type="select"
                onChange={formik.handleChange}
                readOnly
                disabled
              >
                <option
                  key={"choose"}
                  value={formik.values.kategori_id}
                  disabled
                  selected
                >
                  {formik.values.nama_kategori}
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
                value={formik.values.tgl_pembelian}
                onChange={formik.handleChange}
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
                onChange={formik.handleChange}
                readOnly
                disabled
              >
                <option
                  key={"choose"}
                  value={formik.values.kondisi}
                  disabled
                  selected
                >
                  {formik.values.kondisi}
                </option>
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
                value={formik.values.pemakaian}
                onChange={formik.handleChange}
              />
              {formik.errors.pemakaian && formik.touched.pemakaian && (
                <p className="ml-1 text-danger">{formik.errors.pemakaian}</p>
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

export default ModalPemakaian;
