import { useNavigate, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Header.css";
import api from "../../api/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { logout } from "../../../context/authSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { persistor } from "../../../context/store";
import SearchBox from "../../components/Search/SearchBox";

export default function Header() {
  const auth = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  let handlelogout = async () => {
    try {
      const res = await api.post("/auth/logout");
      toast.success(res.data.message || "Logged out successfully");
      localStorage.removeItem("userid");
      dispatch(logout());
      persistor.purge(); // clears redux-persist storage
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Logout failed");
    }
  };

  let handleAddListing = (e) => {
    e.preventDefault();
    if (auth) {
      navigate("/addlisting");
    } else {
      toast.error("Please Login first after access");
      setTimeout(() => {
        navigate("/auth/login", {
          state: { from: { pathname: "/addlisting" } },
        });
      }, 1500);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            MyHotels
          </Link>
          <ul className="nav-list">
            <li>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/listings" className="nav-link">
                All Listings
              </Link>
            </li>
          </ul>
        </nav>

        <div className="search-item">
          <SearchBox />
        </div>

        <nav className="nav">
          <ul className="nav-list">
            <li>
              <Link
                to="/addlisting"
                className="nav-link"
                onClick={handleAddListing}
              >
                Add Listing
              </Link>
            </li>
            {!auth && (
              <>
                <li>
                  <Link to="/auth/login" className="nav-link">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/auth/signup" className="nav-link">
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
          {auth && (
            <button className="logout-btn" onClick={handlelogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        className="custom-toast-container"
        toastClassName="custom-toast"
        bodyClassName="custom-toast-body"
      />
    </header>
  );
}
