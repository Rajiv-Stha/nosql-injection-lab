
const router = require("express").Router();
const User = require("../models/User");

router.post("/vuln-login", async (req, res) => {
  console.log(" Request body:", req.body);

  try {
    const user = await User.findOne(req.body);
    console.log("Query result:", user);

    if (user) {
      return res.json({ login: "success", user });
    }

    return res.json({ login: "failed" });

  } catch (err) {
    console.error("ERROR in route:", err);
    return res.status(500).json({ error: err.message });
  }
});

router.post("/create",async(req,res)=>{
    const user = await User.create(req.body)
    res.json(user)
})

module.exports = router;
