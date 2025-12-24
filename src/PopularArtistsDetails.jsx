import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./artistDetails.css";

export default function ArtistDetails() {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/artists/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch artist ${id}`);
        return res.json();
      })
      .then((data) => setArtist(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!artist) return <p>Loading...</p>;

  return (
    <div className="artist-details">
      <img src={artist.image} alt={artist.name} />
      <h1>{artist.name}</h1>
      <p>{artist.description}</p>
    </div>
  );
}
