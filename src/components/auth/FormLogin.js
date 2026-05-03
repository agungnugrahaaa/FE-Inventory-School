import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import { Button, Form, FormGroup, Input, Label } from "reactstrap";
import AuthService from "../service/AuthService";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

function FormLogin() {
  const navigate = useNavigate();
  const [notif, setNotif] = useState(false);
  const [msg, setMsg] = useState();

  const date = new Date();
  const formik = useFormik({
    initialValues: {
      nip: "",
      password_hash: "",
      create_by: 1,
      create_date: date,
    },
    validationSchema: Yup.object({
      nip: Yup.string().required("NIP is required!").max(12, "NIP harus dibawah 12 karakter."),
      password_hash: Yup.string().required("Password is required!"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await AuthService.login(values);
        if (response.success === true && response.status_code === "01") {
          // alert(response.message);
          Cookies.set("username", response.result.username);
          Cookies.set("role_id", response.result.role_id);
          Cookies.set("token", response.result.token);
          if (parseInt(response.result.role_id) === 1) {
            navigate("/dashboard");
          }
          if (parseInt(response.result.role_id) == 2) {
            navigate("/dash/staff");
          }
          window.location.reload();
          setNotif(false);
        } else {
          setNotif(true);
          setMsg(response.error.response.data.result);
        }
      } catch (error) {
        console.log(error + "<== error");
      }
      //   console.log(values);
    },
  });
  return (
    <>
      {notif ? (
        <div className="alert alert-danger" id="alert" role="alert">
          {msg}
        </div>
      ) : null}
      <Form
        style={{ width: "80%", margin: "auto" }}
        onSubmit={formik.handleSubmit}
      >
        {/* <!-- Email input --> */}
        <div className="form-outline mb-4">
          <FormGroup>
            <Label className="form-label" htmlFor="nip">
              NIP
            </Label>
            <Input
              type="number"
              id="nip"
              className="form-control"
              name="nip"
              autoComplete="off"
              value={formik.values.nip}
              onChange={formik.handleChange}
            />
            {formik.errors.nip && formik.touched.nip && (
              <p className="ml-1 text-danger">{formik.errors.nip}</p>
            )}
          </FormGroup>
        </div>

        {/* <!-- Password input --> */}
        <div className="form-outline mb-4">
          <FormGroup>
            <Label className="form-label" htmlFor="password_hash">
              Password
            </Label>
            <Input
              type="password"
              id="password_hash"
              className="form-control"
              name="password_hash"
              autoComplete="off"
              value={formik.values.password_hash}
              onChange={formik.handleChange}
            />
            {formik.errors.password_hash && formik.touched.password_hash && (
              <p className="ml-1 text-danger">{formik.errors.password_hash}</p>
            )}
          </FormGroup>
        </div>

        {/* <!-- Submit button --> */}
        <Button
          type="submit"
          color="primary"
          className=" mb-4"
          style={{ width: "100%" }}
        >
          Login
        </Button>
      </Form>
    </>
  );
}

export default FormLogin;
