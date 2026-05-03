import axios from "axios";
import { config } from "../config/Config";

const AuthService = {
  registered: (data) => {
    const result = axios
      .post(config.apiUrl + "register", data)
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

  login: (data) => {
    const result = axios
      .post(config.apiUrl + "login", data)
      .then((respon) => {
        return {
          status_code: respon.data.status_code,
          success: respon.data.success,
          message: respon.data.message,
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

export default AuthService;
