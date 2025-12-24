import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./src/style.css";

export default function Albums() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    fetch("http://localhost:5000/albums")
      .then(res => {
        if (!res.ok) throw new Error('Failed to load albums');
        return res.json();
      })
      .then(data => setAlbums(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="albums-container">
      <div className="albums-header">
        <h2>Popular albums and singles</h2>
        <span>Show all</span>
      </div>

      <div className="albums-row">
        {loading && <div className="message">Loading albums...</div>}
        {error && <div className="message">Error: {error} <button onClick={fetchData}>Retry</button></div>}
        {!loading && !error && albums.length === 0 && <div className="message">No albums found.</div>}
        {!loading && !error && albums.map(album => (
          <Link
            to={`/album/${album.id}`}
            className="album-card"
            key={album.id}
          >
            <img src={album.image} alt={album.title} />
            <h4>{album.title}</h4>
            <p>{album.artist}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
