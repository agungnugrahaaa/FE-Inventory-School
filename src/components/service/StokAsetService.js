import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

export const StokAsetService = {
  getAll: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "stok", {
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

  stokById: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "stok/byid/" + id, {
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

  stokByFilter: (filter) => {
    const result = axios
      .post(config.apiUrl + "stok/byfilter", filter)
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

  stokByIdAset: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .post(
        config.apiUrl + "stok/idaset",
        {
          aset_id: id,
        },
        {
          headers: {
            token: token,
          },
          data: {
            aset_id: id,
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

  addStokAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "stok", data, {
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

  editStokAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .put(config.apiUrl + "stok/" + data.id, data, {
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

  deleteSoftStokAset: (id, deleted_by) => {
    const token = Cookies.get("token");
    const result = axios
      .put(
        config.apiUrl + "stokdel/" + id,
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

  deleteHardStokAset: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .delete(config.apiUrl + "stokpermanent/" + id, {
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

export default StokAsetService;
