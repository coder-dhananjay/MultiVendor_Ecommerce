const User = require('../models/User');
const Address = require('../models/Address');
const Order = require('../models/Order');
const jwtProvider = require('../utils/jwtProvider');
const UserError = require('../exceptions/UserError');

class UserService {
   

    async findUserProfileByJwt(jwt) {
        const email = jwtProvider.getEmailFromJwt(jwt)
        
        const user = await User.findOne({ email }).populate("addresses");
        if (!user) {
            throw new UserError(`User does not exist with email ${email}`);
        }
        return user;
    }



    async findUserByEmail(email) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new UserException(`User does not exist with email ${email}`);
        }
        return user;
    }

    async deleteUserAddress(userId, addressId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new UserError("User not found");
        }

        const hasAddress = user.addresses.some(
            (id) => id.toString() === addressId.toString()
        );
        if (!hasAddress) {
            throw new UserError("Address not found for user");
        }

        user.addresses.pull(addressId);
        await user.save();

        const isUsedInOrders = await Order.exists({ shippingAddress: addressId });
        if (!isUsedInOrders) {
            await Address.findByIdAndDelete(addressId);
        }

        return { message: "Address deleted successfully", addressId };
    }

  async addUserAddress(userId, addressData) {
        const user = await User.findById(userId);
        if (!user) {
            throw new UserError("User not found");
        }

        const address = await Address.create(addressData);
        await User.findByIdAndUpdate(
            userId,
            { $addToSet: { addresses: address._id } },
            { new: true }
        );

    return address;
  }

  async updateUserProfile(userId, updateData) {
    const user = await User.findById(userId);
    if (!user) {
      throw new UserError("User not found");
    }

    const nextData = {};
    if (typeof updateData.fullName === "string") {
      const name = updateData.fullName.trim();
      if (name.length < 3) {
        throw new UserError("Name must be at least 3 characters");
      }
      nextData.fullName = name;
    }
    if (typeof updateData.mobile === "string") {
      const mobile = updateData.mobile.trim();
      if (!/^\d{10}$/.test(mobile)) {
        throw new UserError("Mobile must be exactly 10 digits");
      }
      nextData.mobile = mobile;
    }
    if (typeof updateData.email === "string") {
      const email = updateData.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new UserError("Invalid email format");
      }
      const existing = await User.findOne({ email });
      if (existing && existing._id.toString() !== userId.toString()) {
        throw new UserError("Email already in use");
      }
      nextData.email = email;
    }

    if (Object.keys(nextData).length === 0) {
      throw new UserError("Nothing to update");
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: nextData },
      { new: true, runValidators: true }
    ).populate("addresses");

    return updatedUser;
  }
  
}

module.exports = new UserService();
