import axios from "axios";
import { config } from "../config/Config";
import Cookies from "js-cookie";

const PurchaseService = {
  getAll: () => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "purchase", {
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

  purchaseById: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .get(config.apiUrl + "purchase/byid/" + id, {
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

  addPurchase: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .post(config.apiUrl + "purchase", data, {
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

  editPurchase: (data) => {
    const token = Cookies.get("token");
    const result = axios
      .put(config.apiUrl + "purchase/" + data.id, data, {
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

  deleteSoftPurchase: (id, deleted_by) => {
    const token = Cookies.get("token");
    const result = axios
      .put(
        config.apiUrl + "purchasedel/" + id,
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

  deleteHardPurchase: (id) => {
    const token = Cookies.get("token");
    const result = axios
      .delete(config.apiUrl + "purchasepermanent/" + id, {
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

export default PurchaseService;
