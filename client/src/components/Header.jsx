// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import countries from "./countries";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faCircleArrowDown } from "@fortawesome/free-solid-svg-icons";

// function Header() {
//   const [active, setActive] = useState(false);
//   const [Logout, setLogout] = useState(false);
//   const [showCountryDropdown, setShowCountryDropdown] = useState(false);
//   const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

//   const [theme, setTheme] = useState("light-theme");
//   let category = [
//     "business",
//     "entertainment",
//     "general",
//     "health",
//     "science",
//     "sports",
//     "technology",
//     "politics",
//   ];
//   useEffect(() => {
//     document.body.className = theme;
//   }, [theme]);
//   function toggleTheme() {
//     if (theme === "light-theme") {
//       setTheme("dark-theme");
//     } else {
//       setTheme("light-theme");
//     }
//   }
//   return (
//     <header className="">
//       <nav className=" top-0 left-0 w-full h-auto bg-gray-800 z-10 flex items-center justify-around">
//         <h3 className="relative heading font-bold md:basis-1/6 text-2xl xs:basis-4/12 z-50 mb-5 mt-5">
//           ChitChat World
//         </h3>

//         <ul
//           className={
//             active
//               ? "nav-ul flex gap-11 md:gap-14 xs:gap-12 lg:basis-3/6 md:basis-4/6 md:justify-end active"
//               : " nav-ul flex gap-14 lg:basis-3/6 md:basis-4/6 justify-end"
//           }
//         >
//           <li>
//             <Link
//               className="no-underline font-semibold"
//               to="/home"
//               onClick={() => {
//                 setActive(!active);
//               }}
//             >
//               All News
//             </Link>
//           </li>
//           <li className="dropdown-li">
//             <Link
//               className="no-underline font-semibold flex items-center gap-2"
//               onClick={() => {
//                 setShowCategoryDropdown(!showCategoryDropdown);
//                 setShowCountryDropdown(false);
//               }}
//             >
//               Top-Headlines{" "}
//               <FontAwesomeIcon
//                 className={
//                   showCategoryDropdown
//                     ? "down-arrow-icon down-arrow-icon-active"
//                     : "down-arrow-icon"
//                 }
//                 icon={faCircleArrowDown}
//               />
//             </Link>

//             <ul
//               className={
//                 showCategoryDropdown
//                   ? "dropdown p-2 show-dropdown"
//                   : "dropdown p-2"
//               }
//             >
//               {category.map((element, index) => {
//                 return (
//                   <li
//                     key={index}
//                     onClick={() => {
//                       setShowCategoryDropdown(!showCategoryDropdown);
//                     }}
//                   >
//                     <Link
//                       to={"/top-headlines/" + element}
//                       className="flex gap-3 capitalize"
//                       type="btn"
//                       onClick={() => {
//                         setActive(!active);
//                       }}
//                     >
//                       {element}
//                     </Link>
//                   </li>
//                 );
//               })}
//             </ul>
//           </li>
//           <li className="dropdown-li">
//             <Link
//               className="no-underline font-semibold flex items-center gap-2"
//               onClick={() => {
//                 setShowCountryDropdown(!showCountryDropdown);
//                 setShowCategoryDropdown(false);
//               }}
//             >
//               Country{" "}
//               <FontAwesomeIcon
//                 className={
//                   showCountryDropdown
//                     ? "down-arrow-icon down-arrow-icon-active"
//                     : "down-arrow-icon"
//                 }
//                 icon={faCircleArrowDown}
//               />
//             </Link>
//             <ul
//               className={
//                 showCountryDropdown
//                   ? "dropdown p-2 show-dropdown"
//                   : "dropdown p-2"
//               }
//             >
//               {countries.map((element, index) => {
//                 return (
//                   <li
//                     key={index}
//                     onClick={() => {
//                       setShowCountryDropdown(!showCountryDropdown);
//                     }}
//                   >
//                     <Link
//                       to={"/country/" + element?.iso_2_alpha}
//                       className="flex gap-3"
//                       type="btn"
//                       onClick={() => {
//                         setActive(!active);
//                       }}
//                     >
//                       <img
//                         src={element?.png}
//                         srcSet={`https://flagcdn.com/32x24/${element?.iso_2_alpha}.png 2x`}
//                         alt={element?.countryName}
//                       />
//                       <span>{element?.countryName}</span>
//                     </Link>
//                   </li>
//                 );
//               })}
//             </ul>
//           </li>

//           <li>
//             <Link
//               className="no-underline font-semibold"
//               to="https://feedly.com/i/top/news-blogs"
//             >
//               News Blog
//             </Link>
//           </li>

//           <li>
//             <Link
//               className="no-underline font-semibold"
//               to="https://www.nature.com/siteindex"
//             >
//               Research
//             </Link>
//           </li>

//           <li>
//             <Link
//               className="no-underline font-semibold"
//               to="/"
//               onClick={() => {
//                 setActive(!Logout);
//               }}
//             >
//               Logout
//             </Link>
//           </li>

//           <li>
//             <Link
//               className="no-underline font-semibold"
//               to="#"
//               onClick={() => {
//                 toggleTheme();
//               }}
//             >
//               <input type="checkbox" className="checkbox" id="checkbox" />
//               <label htmlFor="checkbox" className="checkbox-label">
//                 <i className="fas fa-moon"></i>
//                 <i className="fas fa-sun"></i>
//                 <span className="ball"></span>
//               </label>
//             </Link>
//           </li>
//         </ul>
//         <div
//           className={
//             active
//               ? "ham-burger z-index-100 ham-open"
//               : "ham-burger z-index-100"
//           }
//           onClick={() => {
//             setActive(!active);
//           }}
//         >
//           <span className="lines line-1"></span>
//           <span className="lines line-2"></span>
//           <span className="lines line-3"></span>
//         </div>
//       </nav>
//     </header>
//   );
// }

// export default Header;



import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import countries from "./countries";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowDown } from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

function Header() {
  const [active, setActive] = useState(false);
  const [Logout, setLogout] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const [theme, setTheme] = useState("light-theme");
  let category = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
    "politics",
  ];
  
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  function toggleTheme() {
    if (theme === "light-theme") {
      setTheme("dark-theme");
    } else {
      setTheme("light-theme");
    }
  }

  return (
    <header className="header">
      <nav className="nav-container">
        <h3 className="brand-title">ChitChat World</h3>

        <ul className={active ? "nav-ul active" : "nav-ul"}>
          <li>
            <Link
              className="nav-link"
              to="/home"
              onClick={() => {
                setActive(!active);
              }}
            >
              All News
            </Link>
          </li>
          
          {/* Category Dropdown - Preserved */}
          <li className="dropdown-li">
            <Link
              className="nav-link dropdown-toggle"
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown);
                setShowCountryDropdown(false);
              }}
            >
              Top-Headlines{" "}
              <FontAwesomeIcon
                className={
                  showCategoryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
                icon={faCircleArrowDown}
              />
            </Link>

            <ul
              className={
                showCategoryDropdown
                  ? "dropdown show-dropdown"
                  : "dropdown"
              }
            >
              {category.map((element, index) => {
                return (
                  <li
                    key={index}
                    onClick={() => {
                      setShowCategoryDropdown(!showCategoryDropdown);
                    }}
                  >
                    <Link
                      to={"/top-headlines/" + element}
                      className="dropdown-link"
                      onClick={() => {
                        setActive(!active);
                      }}
                    >
                      {element}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
          
          {/* Country Dropdown - Preserved */}
          <li className="dropdown-li">
            <Link
              className="nav-link dropdown-toggle"
              onClick={() => {
                setShowCountryDropdown(!showCountryDropdown);
                setShowCategoryDropdown(false);
              }}
            >
              Country{" "}
              <FontAwesomeIcon
                className={
                  showCountryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
                icon={faCircleArrowDown}
              />
            </Link>
            <ul
              className={
                showCountryDropdown
                  ? "dropdown show-dropdown"
                  : "dropdown"
              }
            >
              {countries.map((element, index) => {
                return (
                  <li
                    key={index}
                    onClick={() => {
                      setShowCountryDropdown(!showCountryDropdown);
                    }}
                  >
                    <Link
                      to={"/country/" + element?.iso_2_alpha}
                      className="dropdown-link"
                      onClick={() => {
                        setActive(!active);
                      }}
                    >
                      <img
                        src={element?.png}
                        srcSet={`https://flagcdn.com/32x24/${element?.iso_2_alpha}.png 2x`}
                        alt={element?.countryName}
                        className="country-flag"
                      />
                      <span>{element?.countryName}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>

          <li>
            <Link
              className="nav-link"
              to="https://feedly.com/i/top/news-blogs"
              target="_blank"
              rel="noopener noreferrer"
            >
              News Blog
            </Link>
          </li>

          <li>
            <Link
              className="nav-link"
              to="https://www.nature.com/siteindex"
              target="_blank"
              rel="noopener noreferrer"
            >
              Research
            </Link>
          </li>

          <li>
            <Link
              className="nav-link"
              to="/"
              onClick={() => {
                setActive(!Logout);
              }}
            >
              Logout
            </Link>
          </li>

          <li>
            <div className="theme-toggle">
              <input 
                type="checkbox" 
                className="checkbox" 
                id="checkbox" 
                checked={theme === "dark-theme"}
                onChange={toggleTheme}
              />
              <label htmlFor="checkbox" className="checkbox-label">
                <i className="fas fa-moon"></i>
                <i className="fas fa-sun"></i>
                <span className="ball"></span>
              </label>
            </div>
          </li>
        </ul>
        
        <div
          className={active ? "hamburger active" : "hamburger"}
          onClick={() => {
            setActive(!active);
          }}
        >
          <span className="line line-1"></span>
          <span className="line line-2"></span>
          <span className="line line-3"></span>
        </div>
      </nav>
    </header>
  );
}

export default Header;