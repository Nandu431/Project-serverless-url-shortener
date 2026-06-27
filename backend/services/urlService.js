const fs = require("fs");
const path = require("path");
const { nanoid } = require("nanoid");

const filePath = path.join(__dirname, "../data/urls.json");

function createShortUrl(longUrl) {
  const urls = JSON.parse(fs.readFileSync(filePath));

  const shortCode = nanoid(6);

  const newUrl = {
  shortCode,
  longUrl,
  clicks: 0,
};
  

  urls.push(newUrl);

  fs.writeFileSync(filePath, JSON.stringify(urls, null, 2));

  return newUrl;
}
function getUrl(shortCode) {
  const urls = JSON.parse(fs.readFileSync(filePath));

  return urls.find((url) => url.shortCode === shortCode);
}

function getAllUrls() {
  return JSON.parse(fs.readFileSync(filePath));
}

function incrementClicks(shortCode) {
  const urls = JSON.parse(fs.readFileSync(filePath));

  const url = urls.find(
    (u) => u.shortCode === shortCode
  );

  if (!url) return null;

  url.clicks += 1;

  fs.writeFileSync(
    filePath,
    JSON.stringify(urls, null, 2)
  );

  return url;
}

module.exports = {
  createShortUrl,
  getUrl,
  getAllUrls,
  incrementClicks,
};