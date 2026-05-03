import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

const JenisAsetService = {
  getAll: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "jenis", {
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

  jenisById: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "jenis/byid/" + id, {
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

  jenisByFilter: (filter) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "jenis/byfilter", filter, {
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

  addJenisAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "jenis-create", data, {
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

  editJenisAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .put(config.apiUrl + "jenis-upd/" + data.id, data, {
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

  deleteSoftJenisAset: (id, deleted_by) => {
    const token = Cookies.get("token");
    const result = axios
      .put(
        config.apiUrl + "jenis-soft-del/" + id,
        {
          deleted_by: deleted_by,
        },
        {
          headers: {
            token: token,
          },
          data: {
            deleted_by: deleted_by, // data yang ingin dikirimkan dimasukkan pada opsi data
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

  deleteHardJenisAset: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .delete(config.apiUrl + "jenis-permanent-del/" + id, {
        headers: {
          token: token,
        },
      })
      .then((respon) => {
        console.log(respon)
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

export default JenisAsetService;
