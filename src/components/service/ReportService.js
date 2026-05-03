import axios from "axios";
import Cookies from "js-cookie";
import { config } from "../config/Config";

const ReportService = {
  getAsetReport: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "report/aset", {
        headers: {
          token: token,
        },
      })
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          message: respon.data.message,
          data: respon.data.result,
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

  getAsetUsage: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "report/usage", {
        headers: {
          token: token,
        },
      })
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          message: respon.data.message,
          data: respon.data.result,
        };
      });
    return result;
  },

  getAsetPurchase: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "report/purchase", {
        headers: {
          token: token,
        },
      })
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          message: respon.data.message,
          data: respon.data.result,
        };
      });
    return result;
  },
};

export default ReportService;
