import Cookies from "js-cookie";
import { config } from "../config/Config";
import axios from "axios";

const AccountService = {
  getAccount: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "account", {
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

  getRole: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "role", {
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
};

export default AccountService;
