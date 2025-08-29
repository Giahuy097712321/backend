import { createPayment, returnPayment } from "../services/paymentService";
import { VNPay } from "vn-payments";
require("dotenv").config();
const querystring = require("qs");
const crypto = require("crypto");
import { Buffer } from "buffer";


const vnpay = new VNPay({
  paymentGateway: "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html",
  merchant: "S6ANVFJP",
  secureSecret: "JNOGWVTOCUVPAKBWKWTPOIRQJRSVPVIJ",
});

const handleCreatePayment = (req, res) => {
  // console.log("check data: ", req.body);
  const checkoutData = {
    amount: parseInt(req.body.amount, 10),
    orderInfo: req.body.orderInfo,
    orderId: req.body.orderId,
    orderType: "210000",
    clientIp: req.body.clientIp,
    // orderId: req.body.orderId,
    returnUrl: process.env.RETURN_URL,
    transactionId: req.body.transactionId, 
    bankCode: "NCB",

  };
  vnpay.buildCheckoutUrl(checkoutData).then((checkoutUrl) => {
    res.send({ checkoutUrl });
  });
};

const handleReturnPayment = (req, res) => {
  const query = req.query;
  console.log("check query: ", query);
  vnpay.verifyReturnUrl(query).then((results) => {
    if (results) {
      // Lưu thông tin đơn hàng vào cơ sở dữ liệu của bạn ở đây
      res.redirect("http://localhost:3000/payment/success");
    } else {
      res.redirect("http://localhost:3000/payment/cancel");
    }
  });
};

module.exports = {
  handleCreatePayment,
  handleReturnPayment,
};
