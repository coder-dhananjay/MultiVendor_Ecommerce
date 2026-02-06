const UserService = require('../services/UserService');
const UserError = require('../exceptions/UserError');

const getUserProfileByJwt = async (req, res) => {
    try {
        
        const user = await req.user;
        return res.status(200).json(user);
    } catch (err) {
        handleErrors(err, res);
    }
};

const getUserByEmail = async (req, res) => {
    const { email } = req.query; 
    try {
        const user = await UserService.findUserByEmail(email);
        return res.status(200).json(user);
    } catch (err) {
        handleErrors(err, res);
    }
};

const deleteUserAddress = async (req, res) => {
    try {
        const user = await req.user;
        const { addressId } = req.params;
        const result = await UserService.deleteUserAddress(user._id, addressId);
        return res.status(200).json(result);
    } catch (err) {
        handleErrors(err, res);
    }
};

const addUserAddress = async (req, res) => {
    try {
        const user = await req.user;
        const address = await UserService.addUserAddress(user._id, req.body);
        return res.status(201).json(address);
    } catch (err) {
        handleErrors(err, res);
    }
};

const updateUserProfile = async (req, res) => {
    try {
        const user = await req.user;
        const { fullName, mobile, email } = req.body || {};

        if (
            typeof fullName !== "string" &&
            typeof mobile !== "string" &&
            typeof email !== "string"
        ) {
            return res.status(400).json({ message: "Nothing to update" });
        }

        const updatedUser = await UserService.updateUserProfile(user._id, {
            fullName,
            mobile,
            email,
        });
        return res.status(200).json(updatedUser);
    } catch (err) {
        handleErrors(err, res);
    }
};


const handleErrors = (err, res) => {
    if (err instanceof UserError) {
        return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Internal Server Error' });
};

// Export the controller methods
module.exports = {
    getUserProfileByJwt,
    getUserByEmail,
    deleteUserAddress,
    addUserAddress,
    updateUserProfile,
};
