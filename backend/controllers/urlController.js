//const { createShortUrl } = require("../services/urlService");
const {
  createShortUrl,
  getUrl,
  getAllUrls,
  incrementClicks,
} = require("../services/urlService");

const shortenUrl = (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({
      message: "Long URL is required",
    });
  }

  const result = createShortUrl(longUrl);

  res.status(201).json(result);
};
const getOriginalUrl = (req, res) => {
  const { shortCode } = req.params;

  const url = getUrl(shortCode);

  if (!url) {
    return res.status(404).json({
      message: "URL not found",
    });
  }

  res.status(200).json(url);
};

const redirectUrl = (req, res) => {
  const { shortCode } = req.params;

  const url = incrementClicks(shortCode);

  if (!url) {
    return res.status(404).json({
      message: "URL not found",
    });
  }

  res.redirect(url.longUrl);
};

const getUrls = (req, res) => {
  const urls = getAllUrls();
  res.status(200).json(urls);
};

module.exports = {
  shortenUrl,
  getOriginalUrl,
  redirectUrl,
  getUrls,
};