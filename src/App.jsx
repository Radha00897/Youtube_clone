import "./App.css";
import { useState } from "react";
import {
  FaYoutube,
  FaSearch,
  FaHome,
  FaFire,
  FaMusic,
  FaGamepad,
} from "react-icons/fa";

function App() {
  const allVideos = [
    {
      title: "React JS Full Course",
      channel: "CodeWithHarry",
      category: "Coding",
      image:
        "https://i.ytimg.com/vi/bMknfKXIFA8/maxresdefault.jpg",
    },

    {
      title: "JavaScript Tutorial",
      channel: "Apna College",
      category: "Coding",
      image:
        "https://i.ytimg.com/vi/VlPiVmYuoqw/maxresdefault.jpg",
    },

    {
      title: "Top Gaming Highlights",
      channel: "Gaming World",
      category: "Gaming",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e",
    },

    {
      title: "Best Music Mix 2026",
      channel: "Music Beats",
      category: "Music",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
    },

    {
      title: "Trending News Today",
      channel: "India News",
      category: "Trending",
      image:
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredVideos = allVideos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-section">
          <FaYoutube className="yt-icon" />
          <h2>YouTube</h2>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>
            <FaSearch />
          </button>
        </div>
      </nav>

      <div className="main-container">

        {/* Sidebar */}
        <aside className="sidebar">

          <div className="sidebar-item active">
            <FaHome />
            <span>Home</span>
          </div>

          <div className="sidebar-item">
            <FaFire />
            <span>Trending</span>
          </div>

          <div className="sidebar-item">
            <FaMusic />
            <span>Music</span>
          </div>

          <div className="sidebar-item">
            <FaGamepad />
            <span>Gaming</span>
          </div>

        </aside>

        {/* Videos */}
        <div className="videos">

          {filteredVideos.map((video, index) => (
            <div className="video-card" key={index}>

              <img src={video.image} alt="" />

              <div className="video-info">
                <h3>{video.title}</h3>

                <p>{video.channel}</p>

                <span>{video.category}</span>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default App;