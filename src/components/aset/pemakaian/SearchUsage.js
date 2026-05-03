import React from "react";
import { Input } from "reactstrap";
import SearchService from "../../service/SearchService";

function SearchUsage({ setUsage, namaJenis, setNamaJenis }) {
  const handleChange = (e) => {
    setNamaJenis(e.target.value);
    searchUsage();
  };

  const searchUsage = async () => {
    try {
      const response = await SearchService.searchUsage(namaJenis);
      console.log(response.result, "sdf");
      if (response.success === true) {
        setUsage(response.result);
      } else {
        console.log(response.error);
      }
    } catch (error) {
      console.log(error + "<== error");
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "4px",
          float: "right",
          margin: "20px 40px",
        }}
      >
        <Input
          type="text"
          placeholder="Find By Jenis Aset"
          value={namaJenis}
          onChange={handleChange}
        />
        {/* <button className="btn btn-success" onClick={findIdAset}>Search</button> */}
      </div>
    </>
  );
}

export default SearchUsage;
