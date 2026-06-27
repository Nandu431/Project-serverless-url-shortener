import { useState, useEffect } from "react";
import "../styles/Dashboard.css";
import API from "../services/api";

function Dashboard() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    try {
      const response = await API.get("/urls");
      setUrls(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUrls();

    const interval = setInterval(fetchUrls, 5000);

    return () => clearInterval(interval);
  }, []);

  const generateUrl = async () => {
    try {
      if (!longUrl.trim()) {
        alert("Please enter a URL");
        return;
      }

      let validatedUrl = longUrl.trim();

      if (
        !validatedUrl.startsWith("http://") &&
        !validatedUrl.startsWith("https://")
      ) {
        validatedUrl = `https://${validatedUrl}`;
      }

      if (!validatedUrl.includes(".")) {
        alert("Please enter a valid URL");
        return;
      }

      try {
        new URL(validatedUrl);
      } catch {
        alert("Please enter a valid URL");
        return;
      }

      const response = await API.post("/shorten", {
        longUrl: validatedUrl,
      });

      setShortUrl(
        `http://localhost:5000/api/redirect/${response.data.shortCode}`,
      );

      setLongUrl("");

      fetchUrls();
    } catch (error) {
      console.error(error);
      alert("Failed to generate URL");
    }
  };
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>URL Shortener Dashboard</h1>

          <button className="logout-btn">Logout</button>
        </div>

        <input
          type="text"
          placeholder="Enter Long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          className="url-input"
        />

        <button onClick={generateUrl} className="generate-btn">
          Generate Short URL
        </button>

        <div className="result-box">
          <h3>Generated URL</h3>

          {shortUrl ? (
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              className="generated-link"
            >
              {shortUrl}
            </a>
          ) : (
            <p>No URL generated yet</p>
          )}
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <h3>URLs Created</h3>
            <p>{urls.length}</p>
          </div>

          <div className="stat-card">
            <h3>Total Clicks</h3>
            <p>{urls.reduce((total, url) => total + (url.clicks || 0), 0)}</p>
          </div>
        </div>

        <div className="history-section">
          <h2>Recent URLs</h2>

          <table>
            <thead>
              <tr>
                <th>Short URL</th>
                <th>Original URL</th>
                <th>Clicks</th>
              </tr>
            </thead>

            <tbody>
              {urls.length > 0 ? (
                urls.map((url, index) => (
                  <tr key={index}>
                    <td>{url.shortCode}</td>

                    <td>
                      <a href={url.longUrl} target="_blank" rel="noreferrer">
                        {url.longUrl}
                      </a>
                    </td>

                    <td>{url.clicks || 0}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No URLs Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
