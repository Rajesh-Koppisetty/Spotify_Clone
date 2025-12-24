import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./src/style.css";

export default function AlbumDetails() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`http://localhost:5000/albums/${id}`)
      .then(res => {
        if (!res.ok) throw new Error(`Failed to load album ${id}`);
        return res.json();
      })
      .then(data => setAlbum(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const playTrack = (audio) => {
    audioRef.current.src = audio;
    audioRef.current.play();
  };

  if (loading) return <p>Loading album...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!album) return <p>Album not found.</p>;

  return (
    <div className="album-details">
      <div className="album-header">
        <img src={album.image} alt={album.title} />
        <div>
          <h1>{album.title}</h1>
          <p>{album.artist}</p>
        </div>
      </div>

      <div className="track-list">
        {Array.isArray(album.tracks) && album.tracks.length > 0 ? (
          album.tracks.map(track => (
            <div
              key={track.id}
              className="track-row"
              onClick={() => playTrack(track.audio)}
            >
              ▶ {track.name}
            </div>
          ))
        ) : (
          <div className="message">No tracks available for this album.</div>
        )}
      </div>

      <audio ref={audioRef} controls />
    </div>
  );
}
