import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

const KategoriAsetService = {
  getAll: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "kategori", {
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

  kategoriById: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "kategori/byid/" + id, {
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

  kategoriByFilter: (filter) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "kategori/byfilter", filter, {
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

  addKategoriAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "kategori-create", data, {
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

  editKategoriAset: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .put(config.apiUrl + "kategori-upd/" + data.id, data, {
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

  deleteSoftKategoriAset: (id, deleted_by) => {
    const token = Cookies.get("token");
    const result = axios
      .put(
        config.apiUrl + "kategori-soft-del/" + id,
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

  deleteHardKategoriAset: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .delete(config.apiUrl + "kategori-permanent-del/" + id, {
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

export default KategoriAsetService;
