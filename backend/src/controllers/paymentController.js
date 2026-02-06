// paymentController.js
const PaymentService = require("../services/PaymentService");
const UserService = require("../services/UserService");
const SellerService = require("../services/SellerService");
const OrderService = require("../services/OrderService");
const SellerReportService = require("../services/SellerReportService");
const TransactionService = require("../services/TransactionService");
const CartService = require("../services/CartService");

const paymentSuccessHandler = async (req, res) => {
  const { paymentId } = req.params;
  const { paymentLinkId, orderId } = req.query;

  try {
    // Get the user from JWT token
    const user = await req.user;

    let paymentOrder = null;
    if (paymentLinkId) {
      paymentOrder = await PaymentService.getPaymentOrderByPaymentId(
        paymentLinkId
      );
    } else if (orderId) {
      paymentOrder = await PaymentService.getPaymentOrderById(orderId);
    } else {
      return res.status(400).json({
        message: "Missing paymentLinkId or orderId",
      });
    }

    const paymentSuccess = await PaymentService.proceedPaymentOrder(
      paymentOrder,
      paymentId,
      paymentLinkId
    );

    if (paymentSuccess) {
      for (let orderId of paymentOrder.orders) {
        const order = await OrderService.findOrderById(orderId);

        // Create transaction for the order
        await TransactionService.createTransaction(order._id);

        // Get seller and update seller report
        const seller = await SellerService.getSellerById(order.seller);
        const sellerReport = await SellerReportService.getSellerReport(seller);

        // Update the seller's report
        sellerReport.totalOrders += 1;
        sellerReport.totalEarnings += order.totalSellingPrice;
        sellerReport.totalSales += order.orderItems.length;

        const updatedReport = await SellerReportService.updateSellerReport(sellerReport);
        console.log("updated report: " + updatedReport)
      }
      await CartService.removeCartItems(user, paymentOrder.cartItemIds || []);

      return res.status(201).json({
        message: "Payment successful",
      });
    } else {
      return res.status(400).json({
        message: "Payment failed",
      });
    }
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  paymentSuccessHandler,
};
