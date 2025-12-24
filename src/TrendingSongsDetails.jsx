import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TrendingSongsDetails() {
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    setItem(null);
    setError(null);
    fetch(`http://localhost:5000/trendingSongs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch item ${id}`);
        return res.json();
      })
      .then((data) => setItem(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div style={{ padding: "20px", color: "white" }}>Error: {error}</div>;
  if (!item) return <div style={{ padding: "20px", color: "white" }}>Loading...</div>;

  return (
    <div style={{ padding: "20px", color: "white" }}>
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          width="300"
          style={{ borderRadius: "10px" }}
        />
      )}

      <h2>{item.title}</h2>
      <p>{item.artist}</p>

      
      {item.audio && <audio controls src={item.audio} style={{ marginTop: "10px" }} />}
    </div>
  );
}

export default TrendingSongsDetails;
