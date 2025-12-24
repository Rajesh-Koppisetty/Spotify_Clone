import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./style.css";

export default function PopularArtists() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    fetch("http://localhost:5000/artists")
      .then(res => {
        if (!res.ok) throw new Error('Failed to load artists');
        return res.json();
      })
      .then(data => setArtists(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="artists-container">
      <div className="artists-header">
        <h2>Popular artists</h2>
        
      </div>

      <div className="artists-row">
        {loading && <div className="message">Loading artists...</div>}
        {error && <div className="message">Error: {error} <button onClick={fetchData}>Retry</button></div>}
        {!loading && !error && artists.length === 0 && <div className="message">No artists found.</div>}
        {!loading && !error && artists.map(artist => (
          <Link
            to={`/popularartists/${artist.id}`}
            className="artist-card"
            key={artist.id}
          >
            <img src={artist.image} alt={artist.name} />
            <h4>{artist.name}</h4>
            <p>{artist.type}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
