import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Header";
import TrendingSongs from "./TrendingSongs";
import TrendingSongsDetails from "./TrendingSongsDetails";
import PopularArtists from "./PopularArtists";
import ArtistDetails from "./PopularArtistsDetails";
import Albums from "../Albums";
import AlbumDetails from "../AlbumDetails";
import Footer from "./Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <TrendingSongs />
              <PopularArtists />
              <Albums />
              <Footer/>
            </>
          }
        />
        <Route path="/trendingSongs" element={<TrendingSongs />} />
        <Route path="/trendingSongs/:id" element={<TrendingSongsDetails />} />
        <Route path="/popularartists" element={<PopularArtists />} />
        <Route path="/popularartists/:id" element={<ArtistDetails />} />
        <Route path="/albums" element={<Albums />} />
        <Route path="/album/:id" element={<AlbumDetails />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
