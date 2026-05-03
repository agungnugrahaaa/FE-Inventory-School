import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

const PaginationService = {
  countJenis: (filter) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "paginateaset/jenis", filter, {
        headers: {
          token: token,
        },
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

  countKategori: (filter) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "paginateaset/kategori", filter, {
        headers: {
          token: token,
        },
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

  countStok: () => {
    const result = axios
      .post(config.apiUrl + "paginateaset/stok")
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

export default PaginationService;
