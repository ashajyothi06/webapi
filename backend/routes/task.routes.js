const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const c = require("../controllers/task.controller");

router.use(authRequired);
router.post("/", c.createTask);
router.get("/", c.listTasks);
router.get("/:id", c.getTask);
router.put("/:id", c.updateTask);
router.delete("/:id", c.deleteTask);

module.exports = router;
