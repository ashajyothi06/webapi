const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const { getProfile, updateProfile } = require("../controllers/user.controller");

router.get("/profile", authRequired, getProfile);
router.put("/profile", authRequired, updateProfile);

module.exports = router;
