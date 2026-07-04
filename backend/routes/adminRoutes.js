const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {

    res.json({
        module: "Admin API",
        status: "Working"
    });

});

module.exports = router;