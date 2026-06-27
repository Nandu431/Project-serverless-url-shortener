const {
  shortenUrl,
  getOriginalUrl,
  redirectUrl,
  getUrls,
} = require("../controllers/urlController");

const express = require("express");

const router = express.Router();

//const { shortenUrl } = require("../controllers/urlController");

router.post("/shorten", shortenUrl);
router.get("/urls", getUrls);
router.get("/:shortCode", getOriginalUrl);
router.get("/redirect/:shortCode", redirectUrl);

module.exports = router;