const User = require('../Models/user');

exports.getSavings = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        res.json({ savings: user.savings });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
