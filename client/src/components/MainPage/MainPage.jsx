// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css"; // Import carousel styles

// import "../MainPage/MainPage.css";
// import img1 from "../../../src/assets/RG.avif";
// import img2 from "../../../src/assets/Meta_Mark.avif";
// import img3 from "../../../src/assets/SC.avif";
// import img4 from "../../../src/assets/SS2.avif";
// import img5 from "../../../src/assets/Modi.avif";
// import img6 from "../../../src/assets/L&T.avif";

// const HomePage = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="homepage-container">
//       <h1 className="homepage-heading">Welcome to ChitChat World News</h1>
//       <p className="homepage-subheading">Please LOGIN or SIGNUP</p>
//       <div className="homepage-buttons">
//         <button className="homepage-button" onClick={() => navigate("/login")}>
//           LOGIN
//         </button>
//         <button className="homepage-button" onClick={() => navigate("/signup")}>
//           SIGNUP
//         </button>
//       </div>

//       {/* Carousel Section */}
//       <div className="homepage-carousel">
//         <Carousel
//           showArrows={true}
//           showIndicators={false}
//           showThumbs={false}
//           infiniteLoop={true}
//           autoPlay={true}
//           interval={1000}
//           stopOnHover={true}
//           swipeable={true}
//           dynamicHeight={true}
//           centerMode={true}
//           centerSlidePercentage={33.33} // Show 3 images at once
//         >
//           <div>
//             <img src={img1} alt="Image 1" />
//           </div>
//           <div>
//             <img src={img2} alt="Image 2" />
//           </div>
//           <div>
//             <img src={img3} alt="Image 3" />
//           </div>
//           <div>
//             <img src={img4} alt="Image 4" />
//           </div>
//           <div>
//             <img src={img5} alt="Image 5" />
//           </div>
//           <div>
//             <img src={img6} alt="Image 6" />
//           </div>
//         </Carousel>
//       </div>
//     </div>
//   );
// };

// export default HomePage;


import React from "react";
import { useNavigate } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./MainPage.css";

import img1 from "../../../src/assets/RG.avif";
import img2 from "../../../src/assets/Meta_Mark.avif";
import img3 from "../../../src/assets/SC.avif";
import img4 from "../../../src/assets/SS2.avif";
import img5 from "../../../src/assets/Modi.avif";
import img6 from "../../../src/assets/L&T.avif";

const HomePage = () => {
  const navigate = useNavigate();

  // Sample data for news ticker
  const newsTickerItems = [
    "Breaking: Global tech summit announces groundbreaking AI innovations",
    "Market update: Stocks reach all-time high as economy rebounds",
    "New climate agreement signed by 150 nations",
    "Sports: National team qualifies for world championship finals"
  ];

  // Sample celebrity news
  const celebrityNews = [
    { id: 1, name: "Tom Cruise", role: "Actor", trend: "+25%", image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSk_sJRSXHh7ir-aJ4x5hbuYNLJ8mxrc9Hx-e_8O8N7rzghsFB6HbKf8spuj62cuBq4aSA_nX-njV2F_GYkGhqlr9L6FMFdOSoGc3iwb_g0-Q" },
    { id: 2, name: "Taylor Swift", role: "Singer", trend: "+18%", image: "data:image/jpeg;base64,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" },
    { id: 3, name: "Elon Musk", role: "Entrepreneur", trend: "+32%", image: "data:image/jpeg;base64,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" },
    { id: 4, name: "Serena Williams", role: "Athlete", trend: "+12%", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgLa1KYTwU6B7RQ3Ok0yegtxZsbtsLHjZLtg&s" }
  ];

  // Sample trending topics
  const trendingTopics = [
    { id: 1, title: "Space Exploration", tweets: "125K" },
    { id: 2, title: "Sustainable Energy", tweets: "98K" },
    { id: 3, title: "AI Ethics", tweets: "87K" },
    { id: 4, title: "Global Economy", tweets: "76K" },
    { id: 5, title: "Health Tech", tweets: "64K" }
  ];

  return (
    <div className="enhanced-homepage">
      {/* News Ticker */}
      <div className="news-ticker">
        <div className="ticker-label">LATEST:</div>
        <div className="ticker-content">
          {newsTickerItems.map((item, index) => (
            <div key={index} className="ticker-item">{item}</div>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <h1 className="main-heading">Welcome to ChitChat World News</h1>
        <p className="main-subheading">Your gateway to global conversations</p>
      </div>

      <div className="content-wrapper">
        {/* Left Sidebar - Celebrity News */}
        <div className="sidebar-left">
          <div className="section-title">Trending Personalities</div>
          <div className="celebrities-list">
            {celebrityNews.map(celeb => (
              <div key={celeb.id} className="celeb-card">
                <div className="celeb-image">
                  <img src={celeb.image} alt={celeb.name} />
                  <span className="trend-indicator">{celeb.trend}</span>
                </div>
                <div className="celeb-info">
                  <h4>{celeb.name}</h4>
                  <p>{celeb.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="quick-news-section">
            <div className="section-title">Quick Updates</div>
            <div className="news-items">
              <div className="news-item">
                <div className="news-bullet"></div>
                <p>New policy changes affect international markets</p>
              </div>
              <div className="news-item">
                <div className="news-bullet"></div>
                <p>Tech giant announces breakthrough in quantum computing</p>
              </div>
              <div className="news-item">
                <div className="news-bullet"></div>
                <p>Global conference on climate change sets new targets</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="auth-section">
            <p className="auth-prompt">Please LOGIN or SIGNUP</p>
            <div className="auth-buttons">
              <button className="auth-button login-btn" onClick={() => navigate("/login")}>
                LOGIN
              </button>
              <button className="auth-button signup-btn" onClick={() => navigate("/signup")}>
                SIGNUP
              </button>
            </div>
          </div>

          {/* Carousel Section */}
          <div className="carousel-section">
            <Carousel
              showArrows={true}
              showIndicators={true}
              showThumbs={false}
              infiniteLoop={true}
              autoPlay={true}
              interval={3000}
              stopOnHover={true}
              swipeable={true}
              dynamicHeight={false}
              centerMode={true}
              centerSlidePercentage={33.33}
              className="enhanced-carousel"
            >
              <div className="carousel-slide">
                <img src={img1} alt="Image 1" />
                <div className="carousel-caption">Tech Innovations</div>
              </div>
              <div className="carousel-slide">
                <img src={img2} alt="Image 2" />
                <div className="carousel-caption">Social Media Trends</div>
              </div>
              <div className="carousel-slide">
                <img src={img3} alt="Image 3" />
                <div className="carousel-caption">Business Insights</div>
              </div>
              <div className="carousel-slide">
                <img src={img4} alt="Image 4" />
                <div className="carousel-caption">Global Events</div>
              </div>
              <div className="carousel-slide">
                <img src={img5} alt="Image 5" />
                <div className="carousel-caption">Political Updates</div>
              </div>
              <div className="carousel-slide">
                <img src={img6} alt="Image 6" />
                <div className="carousel-caption">Economic Growth</div>
              </div>
            </Carousel>
          </div>
        </div>

        {/* Right Sidebar - Trending Topics */}
        <div className="sidebar-right">
          <div className="section-title">Trending Topics</div>
          <div className="trending-topics">
            {trendingTopics.map(topic => (
              <div key={topic.id} className="topic-item">
                <div className="topic-rank">{topic.id}</div>
                <div className="topic-info">
                  <h4>{topic.title}</h4>
                  <p>{topic.tweets} tweets</p>
                </div>
              </div>
            ))}
          </div>

          <div className="weather-widget">
            <div className="section-title">Global Weather</div>
            <div className="weather-content">
              <div className="weather-item">
                <span className="city">New York</span>
                <span className="temp">22°C</span>
              </div>
              <div className="weather-item">
                <span className="city">London</span>
                <span className="temp">15°C</span>
              </div>
              <div className="weather-item">
                <span className="city">Tokyo</span>
                <span className="temp">25°C</span>
              </div>
              <div className="weather-item">
                <span className="city">Sydney</span>
                <span className="temp">20°C</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;