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
import AccountService from "../../service/AccountService";
import AuthService from "../../service/AuthService";
import Cookies from "js-cookie";

function ModalAkun({ modal, toggle }) {
  const [listRole, setListRole] = useState([]);
  const date = new Date();
  const [role, setRole] = useState();

  const formik = useFormik({
    initialValues: {
      id_role: "",
      password: "",
      confirm_password: "",
      nama: "",
      nip: "",
      no_hp: "",
      create_by: "",
      create_date: date,
    },
    validationSchema: Yup.object({
      nama: Yup.string()
        .min(2, "Minimum 2 characters")
        .required("Nama cannot be empty"),
      nip: Yup.string()
        .required("Nip cannot be empty")
        .min(4, "Minimum 4 number")
        .max(12, "Maximum 12 number"),
      id_role: Yup.string().required("Role cannot be empty"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Required!"),
      confirm_password: Yup.string()
        .oneOf([Yup.ref("password")], "Password's not match")
        .required("Required!"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await AuthService.registered(values);
        if (response.success === true) {
          alert(response.result);
          window.location.reload();
          toggle();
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
    fetchRole();
    setRole(Cookies.get("role_id"));
  }, [role]);

  const fetchRole = async () => {
    try {
      const response = await AccountService.getRole();
      if (response.success === true) {
        setListRole(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<= error");
    }
  };

  return (
    <div>
      <Modal isOpen={modal} centered>
        <ModalHeader toggle={toggle}>Daftar Akun Anggota</ModalHeader>
        <ModalBody>
          <Form onSubmit={formik.handleSubmit}>
            <FormGroup>
              <Label for="nama">Nama</Label>
              <Input
                id="nama"
                name="nama"
                placeholder="Nama"
                type="text"
                autoComplete="off"
                value={formik.values.nama}
                onChange={formik.handleChange}
              />
              {formik.errors.nama && formik.touched.nama && (
                <p className="ml-1 text-danger">{formik.errors.nama}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="nip">NIP</Label>
              <Input
                id="nip"
                name="nip"
                placeholder="NIP"
                type="number"
                value={formik.values.nip}
                onChange={formik.handleChange}
              />
              {formik.errors.nip && formik.touched.nip && (
                <p className="ml-1 text-danger">{formik.errors.nip}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="id_role">Role</Label>
              <Input
                id="id_role"
                name="id_role"
                placeholder="Role"
                type="select"
                onChange={formik.handleChange}
              >
                <option key={"choose"} value={""} disabled selected>
                  choose...
                </option>
                {listRole &&
                  listRole.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.role}
                    </option>
                  ))}
              </Input>
              {formik.errors.id_role && formik.touched.id_role && (
                <p className="ml-1 text-danger">{formik.errors.id_role}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="no_hp">No Handphone</Label>
              <Input
                id="no_hp"
                name="no_hp"
                placeholder="No Handphone"
                type="number"
                value={formik.values.no_hp}
                onChange={formik.handleChange}
              />
              {formik.errors.no_hp && formik.touched.no_hp && (
                <p className="ml-1 text-danger">{formik.errors.no_hp}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="password">Password</Label>
              <Input
                id="password"
                name="password"
                placeholder="Password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              {formik.errors.password && formik.touched.password && (
                <p className="ml-1 text-danger">{formik.errors.password}</p>
              )}
            </FormGroup>
            <FormGroup>
              <Label for="confirm_password">Confirm Password</Label>
              <Input
                id="confirm_password"
                name="confirm_password"
                placeholder="Confirm Password"
                type="password"
                value={formik.values.confirm_password}
                onChange={formik.handleChange}
              />
              {formik.errors.confirm_password &&
                formik.touched.confirm_password && (
                  <p className="ml-1 text-danger">
                    {formik.errors.confirm_password}
                  </p>
                )}
            </FormGroup>
            <FormGroup>
              <Input
                type="hidden"
                name="create_by"
                onChange={formik.handleChange}
                value={(formik.values.create_by = role)}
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

export default ModalAkun;
