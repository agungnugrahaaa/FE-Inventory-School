import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

export const UsageAsetService = {
  getAll: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "usage", {
        headers: {
          token: token,
        },
      })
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

  usageById: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "usage/byid/" + id, {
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

  addUsageAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "usage", data, {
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

  editUsageAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .put(config.apiUrl + "usage/" + data.id, data, {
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

  deleteSoftUsageAset: (id, deleted_by) => {
    const token = Cookies.get("token");
    const result = axios
      .put(
        config.apiUrl + "usagedel/" + id,
        {
          deleted_by: deleted_by,
        },
        {
          headers: {
            token: token,
          },
          data: {
            deleted_by: deleted_by,
          },
        }
      )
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

  deleteHardUsageAset: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .delete(config.apiUrl + "usagepermanent/" + id, {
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

export default UsageAsetService;
