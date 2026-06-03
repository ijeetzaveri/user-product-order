const { registerUser, loginUser } = require("../services/auth");

exports.register = async (req, res, next) => {
    try {
       const user = await registerUser(req.body);

       return res.status(200).json({
            status: true,
            message: "User registered successfully.",
            data: user
       })
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message,
            error
        });
    }
}

exports.login = async (req, res, next) => {
    try {
        const userDetails = await loginUser(req.body);

        return res.status(200).json({
            status: true,
            message: "User logged in successfully.",
            data: userDetails
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message,
            error
        });
    }
}