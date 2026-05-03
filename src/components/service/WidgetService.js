import axios from "axios";
import { config } from "../config/Config";

const WidgetService = {
  widgetStok: () => {
    const result = axios
      .get(config.apiUrl + "display/stok")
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

  widgetUsage: () => {
    const result = axios
      .get(config.apiUrl + "display/usage")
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

export default WidgetService;
