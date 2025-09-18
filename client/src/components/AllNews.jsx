// import {  useState, useEffect } from "react";
// import EverythingCard from "./EverythingCard";
// import Loader from "./Loader";

// function AllNews() {
//   const [data, setData] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   function handlePrev() {
//     setPage(page - 1);
//   }

//   function handleNext() {
//     setPage(page + 1);
//   }

//   let pageSize = 12;

//   useEffect(() => {
//     setIsLoading(true);
//     setError(null);
//     fetch(
//       `https://news-aggregator-dusky.vercel.app/all-news?page=${page}&pageSize=${pageSize}`
      
//     )
//       .then((response) => {
//         if (response.ok) {
//           return response.json();
//         }
//         throw new Error("Network response was not ok");
//       })
//       .then((myJson) => {
//         if (myJson.success) {
//           setTotalResults(myJson.data.totalResults);
//           setData(myJson.data.articles);
//         } else {
//           setError(myJson.message || "An error occurred");
//         }
//       })
//       .catch((error) => {
//         console.error("Fetch error:", error);
//         setError("Failed to fetch news. Please try again later.");
//       })
//       .finally(() => {
//         setIsLoading(false);
//       });
//   }, [page]);

//   return (
//     <>
//       {error && <div className="text-red-500 mb-4">{error}</div>}

//       <div className="my-10 cards grid lg:place-content-center md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 xs:grid-cols-1 xs:gap-4 md:gap-10 lg:gap-14 md:px-16 xs:p-3 ">
//         {!isLoading ? (
//           data.map((element, index) => (
//             <EverythingCard
//               title={element.title}
//               description={element.description}
//               imgUrl={element.urlToImage}
//               publishedAt={element.publishedAt}
//               url={element.url}
//               author={element.author}
//               source={element.source.name}
//               key={index}
//             />
//           ))
//         ) : (
//           <Loader />
//         )}
//       </div>
//       {!isLoading && data.length > 0 && (
//         <div className="pagination flex justify-center gap-14 my-10 items-center">
//           <button
//             disabled={page <= 1}
//             className="pagination-btn text-center"
//             onClick={handlePrev}
//           >
//             &larr; Prev
//           </button>
//           <p className="font-semibold opacity-80">
//             {page} of {Math.ceil(totalResults / pageSize)}
//           </p>
//           <button
//             className="pagination-btn text-center"
//             disabled={page >= Math.ceil(totalResults / pageSize)}
//             onClick={handleNext}
//           >
//             Next &rarr;
//           </button>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllNews;



import { useState, useEffect } from "react";
import EverythingCard from "./EverythingCard";
import Loader from "./Loader";
import "./AllNews.css";

function AllNews() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const pageSize = 12;
  const totalPages = Math.ceil(totalResults / pageSize);

  function handlePrev() {
    if (page > 1) {
      setPage(page - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleNext() {
    if (page < totalPages) {
      setPage(page + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    if (query) {
      const filtered = data.filter(item => 
        item.title?.toLowerCase().includes(query) || 
        item.description?.toLowerCase().includes(query) ||
        item.source?.name?.toLowerCase().includes(query)
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(data);
    }
  }

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://news-aggregator-dusky.vercel.app/all-news?page=${page}&pageSize=${pageSize}`
        );
        
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        
        const myJson = await response.json();
        
        if (myJson.success) {
          setTotalResults(myJson.data.totalResults);
          setData(myJson.data.articles);
          setFilteredData(myJson.data.articles);
        } else {
          setError(myJson.message || "An error occurred");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setError("Failed to fetch news. Please check your connection and try again.");
      } finally {
        setIsLoading(false);
      }
    };

    // Add a small delay to show loading animation
    const timer = setTimeout(fetchData, 500);
    return () => clearTimeout(timer);
  }, [page]);

  return (
    <div className="all-news-container">
      {/* Header Section */}
      <div className="all-news-header">
        <h1 className="all-news-title">Latest News</h1>
        <p className="all-news-subtitle">Stay updated with the latest happenings around the world</p>
        
        {/* Search Bar */}
        <div className="search-container">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search news..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <i className="fas fa-exclamation-circle error-icon"></i>
          <span>{error}</span>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-button"
          >
            <i className="fas fa-redo"></i> Retry
          </button>
        </div>
      )}

      {/* News Grid */}
      <div className="news-grid">
        {isLoading ? (
          <Loader />
        ) : filteredData.length > 0 ? (
          filteredData.map((element, index) => (
            <EverythingCard
              title={element.title}
              description={element.description}
              imgUrl={element.urlToImage}
              publishedAt={element.publishedAt}
              url={element.url}
              author={element.author}
              source={element.source.name}
              key={index}
            />
          ))
        ) : (
          <div className="no-results">
            <i className="fas fa-newspaper no-results-icon"></i>
            <h3>No news found</h3>
            <p>Try adjusting your search or check back later for updates.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!isLoading && data.length > 0 && filteredData.length > 0 && (
        <div className="pagination-container">
          <button
            disabled={page <= 1}
            className={`pagination-button prev ${page <= 1 ? "disabled" : ""}`}
            onClick={handlePrev}
          >
            <i className="fas fa-chevron-left"></i> Previous
          </button>
          
          <div className="pagination-info">
            <span className="current-page">Page {page}</span>
            <span className="page-divider">of</span>
            <span className="total-pages">{totalPages}</span>
          </div>
          
          <button
            className={`pagination-button next ${page >= totalPages ? "disabled" : ""}`}
            disabled={page >= totalPages}
            onClick={handleNext}
          >
            Next <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default AllNews;