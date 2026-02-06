const Coupon = require('../models/Coupon');
const User = require('../models/User');
const Cart = require('../models/Cart');
const mongoose = require('mongoose');
const CouponNotValidException = require('../exceptions/CouponNotValidException');
const CartService = require('./CartService');

const couponService = {
 
  async applyCoupon(code, orderValue, user) {
    try {
      // Find coupon by code
      const coupon = await Coupon.findOne({ code });
      const cart = await Cart.findOne({ user: user._id });

      if (!coupon) {
        throw new CouponNotValidException('Coupon not found');
      }

      if (user.usedCoupons.includes(coupon._id)) {
        throw new CouponNotValidException('Coupon already used');
      }

      if (orderValue <= coupon.minimumOrderValue) {
        throw new CouponNotValidException(
          `Valid for minimum order value ${coupon.minimumOrderValue}`
        );
      }

      const currentDate = new Date();

      if (
        coupon.isActive &&
        currentDate >= coupon.validityStartDate &&
        currentDate <= coupon.validityEndDate
      ) {
        // Add the coupon to user's used coupons
        user.usedCoupons.push(coupon._id);
        await user.save();

        // Calculate discounted price and update cart
        const discount = Math.round(
          (orderValue * coupon.discountPercentage) / 100
        );
        cart.totalSellingPrice = orderValue - discount;
        cart.couponCode = code;
        cart.couponPrice = discount;

        await cart.save();

        return await CartService.findUserCart(user);
      }

      throw new CouponNotValidException('Coupon not valid');
    } catch (error) {
      throw new Error(error.message);
    }
  },

 
  async removeCoupon(code, user) {
    try {
      const coupon = await Coupon.findOne({ code });

      if (!coupon) {
        throw new Error('Coupon not found');
      }

      user.usedCoupons = user.usedCoupons.filter((usedCoupon) => !usedCoupon.equals(coupon._id));
      await user.save();

      const cart = await Cart.findOne({ user: user._id });
      cart.totalSellingPrice += cart.couponPrice; // Add the discount back to the cart's total
      cart.couponCode = null;
      cart.couponPrice = 0;

      await cart.save();

      return await CartService.findUserCart(user);
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /**
   * Create a new coupon (admin only)
   * @param {Object} couponData - Coupon data (mongoose document)
   * @returns {Object} - Newly created coupon
   */
  async createCoupon(couponData) {
    try {
      const newCoupon = new Coupon(couponData);
      return await newCoupon.save();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /**
   * Delete a coupon by ID (admin only)
   * @param {String} couponId - Coupon ID
   */
  async deleteCoupon(couponId) {
    try {
      await Coupon.findByIdAndDelete(couponId);
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /**
   * Get all coupons (admin only)
   * @returns {Array} - List of all coupons
   */
  async getAllCoupons() {
    try {
      return await Coupon.find();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /**
   * Get a coupon by ID
   * @param {String} couponId - Coupon ID
   * @returns {Object|null} - Coupon object or null if not found
   */
  async getCouponById(couponId) {
    try {
      return await Coupon.findById(couponId);
    } catch (error) {
      throw new Error('Coupon not found');
    }
  }
};

module.exports = couponService;
