import BrandLogo from "../../assets/BrandLogo/NikeLogo.png";
import styles from "./NavBar.module.css";

export default function NavBar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src={BrandLogo} alt="" className={styles.brandLogo} />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="/menCollections"
                >
                  Men
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/womenCollections">
                  Women
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Kids
                </a>
              </li>
            </ul>
            <form role="search">
              <input
                className={styles.searchBar}
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <a href='/cart'>
                <i className="bi bi-bag"></i>
              </a>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}
