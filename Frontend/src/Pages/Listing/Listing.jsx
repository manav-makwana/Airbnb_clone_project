import { PostCard } from "../../components/index";
import { useEffect, useState } from "react";
import "./Listing.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../../api/api";
import { useSearchParams } from "react-router-dom";

function Listing() {
  const [listing, setListing] = useState([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const url = search ? "/listings?search=" + search : "/listings";

        const res = await api.get(url);
        if (res.data && res.data.length > 0) {
          setListing(res.data);
        } else {
          setListing([]);
        }
      } catch (error) {
        console.log(error);
        setListing([]);
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(() => {
      fetchData();
    }, 500);
    setLoading(false);
    return () => clearTimeout(delay);
  }, [search]);

  let handleshow = (id) => {
    navigate(`/show/${id}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <>
      <h1 className="listingH">All Listings</h1>
      <div className="listing">
        {listing.length === 0 ? (
          <h1>No Result Found</h1>
        ) : (
          listing.map((list) => (
            <div key={list._id} onClick={() => handleshow(list._id)}>
              <PostCard
                image={list.image.url}
                title={list.title}
                description={list.description}
                price={list.price}
                owner={list.owner.username}
              />
            </div>
          ))
        )}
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
    </>
  );
}

export default Listing;
