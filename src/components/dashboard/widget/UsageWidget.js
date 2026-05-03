import React, { useEffect, useState } from "react";
import WidgetService from "../../service/WidgetService";

function UsageWidget() {
  const [usageAset, setUsageAset] = useState([]);

  useEffect(() => {
    fetchUsage();
  }, []);

  const fetchUsage = async () => {
    try {
      const response = await WidgetService.widgetUsage();
      if (response.success === true) {
        setUsageAset(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error, "<= error");
    }
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-around", flexWrap: 'wrap' }}>
        {usageAset &&
          usageAset.map((usage, index) => (
            <div
              style={{
                width: "15rem",
                boxShadow:
                  "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                borderRadius: "10px",
              }}
              className="mx-3"
              key={index}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  padding: "18px",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "10px",
                    backgroundColor: "#5F9EA0",
                    borderRadius: "8px",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    fill="currentColor"
                    className="bi bi-journal-check"
                    viewBox="0 0 16 16"
                    style={{color: '#fff'}}
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.854 6.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 8.793l2.646-2.647a.5.5 0 0 1 .708 0z"
                    />
                    <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2z" />
                    <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1z" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <h4>{usage.nama_jenis}</h4>
                  <span style={{ fontSize: "22px" }}>{usage.jumlah_stok}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

export default UsageWidget;
