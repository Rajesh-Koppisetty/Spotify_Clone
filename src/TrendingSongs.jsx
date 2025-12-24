import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./style.css";

export default function TrendingSongs() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/trendingSongs")
      .then((res) => res.json())
      .then((data) => setItems(data))
      
  }, []);
  const fetchData = () => {
    setLoading(true);
    setError(null);
    fetch("http://localhost:5000/trendingSongs")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load trending songs`);
        return res.json();
      })
      .then((data) => setItems(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="trending-container">
      <div className="trending-header">
        <h2>Trending songs</h2>
        
      </div>

      <div className="songs-row">
          {loading && <div className="message">Loading trending songs...</div>}
          {error && (
            <div className="message">Error: {error} <button onClick={fetchData}>Retry</button></div>
          )}
          {!loading && !error && items.length === 0 && (
            <div className="message">No trending songs found.</div>
          )}
          {!loading && !error && items.map((song) => (
            <div className="song-card" key={song.id}>
              <Link
                to={`/trendingSongs/${song.id}`}
                style={{ textDecoration: "none" }}
              >
                <img src={song.image} alt={song.title} />
                <h4 className="text-white">{song.title}</h4>
                <p>{song.artist}</p>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
