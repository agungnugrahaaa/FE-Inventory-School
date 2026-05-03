import React from "react";
import FormLogin from "./FormLogin";
import cover from '../../assets/cover.jpg'

function LoginHome() {
  return (
    <div>
      {/* <!-- Section: Design Block --> */}
      <section className="">
        {/* <!-- Background image --> */}
        <div
          className="p-5 bg-image"
          style={{
            backgroundImage:
              // "url('https://mdbootstrap.com/img/new/textures/full/171.jpg')",
              `url(${cover})`,
            height: "300px",
            backgroundSize: 'cover'
          }}
        ></div>
        {/* <!-- Background image --> */}

        <div
          className="card mx-4 mx-md-5 shadow-5-strong"
          style={{
            marginTop: "-100px",
            background: "hsla(0, 0%, 100%, 0.8)",
            backdropFilter: "blur(30px)",
          }}
        >
          <div className="card-body py-5 px-md-5">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-5 text-center">Login</h2>
                <FormLogin />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Section: Design Block --> */}
    </div>
  );
}

export default LoginHome;
