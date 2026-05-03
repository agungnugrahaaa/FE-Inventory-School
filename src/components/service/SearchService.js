import axios from "axios";
import { config } from "../config/Config";

const SearchService = {
  searchStok: (namaJenis) => {
    const result = axios
      .post(config.apiUrl + "search/stok", {
        nama_jenis: namaJenis,
      })
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          result: respon.data.result,
        };
      })
      .catch((error) => {
        return {
          success: false,
          error: error,
        };
      });
    return result;
  },

  searchUsage: (namaJenis) => {
    const result = axios
      .post(config.apiUrl + "search/usage", {
        nama_jenis: namaJenis,
      })
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          result: respon.data.result,
        };
      })
      .catch((error) => {
        return {
          success: false,
          error: error,
        };
      });
    return result;
  },

  searchPurchase: (data) => {
    const result = axios
      .post(config.apiUrl + "search/purchase", data)
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          result: respon.data.result,
        };
      })
      .catch((error) => {
        return {
          success: false,
          error: error,
        };
      });
    return result;
  },
};

export default SearchService;
