const bcrypt = require('bcryptjs');

exports.encryptPassword = async (password) => {
    const salt = await bcrypt.genSaltSync(10);
    const hash = await bcrypt.hashSync(password, salt);

    return hash;
};

exports.comparePassword = async (password, hashPassword) => {
    const salt = await bcrypt.genSaltSync(10);
    const status = await bcrypt.compareSync(password.toString(), hashPassword);

    return status;
};