import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import "./Show.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../../api/api.js";
import { useSelector } from "react-redux";
import Book from "../Book/Book.jsx";

export default function Show() {
  const auth = useSelector((state) => state.auth.status);
  const userdata = useSelector((state) => state.auth.userData) || "";
  const location = useLocation();

  const [listing, setListing] = useState({});
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState({
    comment: "",
    rating: 5,
  });
  const [fillter, setFillter] = useState("0");

  const { id } = useParams();
  const navigate = useNavigate();

  const fetchListing = async () => {
    try {
      const res = await api.get(`/listings/show/${id}`);
      setListing(res.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load listing");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListing();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // handle delete listing
  const handleDelete = () => {
    if (auth) {
      const init = async () => {
        try {
          const res = await api.delete(`/listings/delete/${id}`);
          toast.success(res.data.message);
          setTimeout(() => {
            navigate("/listings");
          }, 1500);
        } catch (error) {
          console.log(error);
          toast.error(error.response?.data?.message || "Delete failed");
        }
      };
      init();
    } else {
      toast.error("Please Login First after access");
      setTimeout(() => {
        navigate("/auth/login", {
          state: { from: { pathname: `/show/${id}` } },
        });
      }, 1500);
    }
  };

  // handle edit button

  const handleedit = (id) => {
    if (auth) {
      navigate(`/edit/${id}`);
    } else {
      toast.error("Please Login First after access");
      setTimeout(() => {
        navigate("/auth/login", {
          state: { from: { pathname: `/edit/${id}` } },
        });
      }, 1500);
    }
  };

  // handle back button
  const handleback = () => {
    navigate("/listings");
  };

  // handle comment form input
  let handleform = (e) => {
    setComment((prevstate) => ({
      ...prevstate,
      [e.target.name]: e.target.value,
    }));
  };

  //add comment

  let handlecomment = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/listings/${id}/review`, comment);
      toast.success(res.data.message);
      setComment({
        comment: "",
        rating: 5,
      });
      await fetchListing();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // comment delete

  let handlereviewdelete = async (id, reviewid) => {
    try {
      const res = await api.delete(`/listings/${id}/review/${reviewid}`);
      toast.success(res.data.message);
      await fetchListing();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // fillter review
  const filteredReviews =
    fillter === "0"
      ? listing.reviews
      : listing.reviews?.filter((review) => review.rating === Number(fillter));

  return (
    <>
      <div className="show-container">
        <div className="show-card">
          <div className="image-section">
            <img src={listing.image?.url} alt={listing.title} />
          </div>

          <div className="details-section">
            <h2 className="title">{listing.title}</h2>
            <p className="description">{listing.description}</p>

            <div className="info">
              <p>
                <strong>Owned By:</strong> <i>{listing.owner?.username}</i>
              </p>
              <p>
                <strong>Price:</strong> ₹{listing.price}
              </p>
              <p>
                <strong>Location:</strong> {listing.location}
              </p>
              <p>
                <strong>Country:</strong> {listing.country}
              </p>
            </div>
          </div>
          <div className="button-group">
            {userdata.id === listing.owner._id && (
              <>
                <button
                  className="edit-btn"
                  onClick={() => handleedit(listing._id)}
                >
                  Edit
                </button>
                <button className="delete-btn" onClick={handleDelete}>
                  Delete
                </button>
              </>
            )}
            <button className="edit-btn" onClick={() => handleback()}>
              Back
            </button>
          </div>
          <div className="button-group">
              <Book listing={listing}/>
          </div>
        </div>
        <hr />
        {/* comment box */}
        {auth && (
          <div className="comment-container">
            <h3>Leave a Comment</h3>
            <div className="comment-section">
              <form onSubmit={handlecomment}>
                <div className="form-group">
                  <label htmlFor="rating">Rating :</label>
                  <select
                    id="rating"
                    name="rating"
                    value={comment.rating}
                    onChange={handleform}
                    required
                  >
                    <option value="5">★★★★★ (5)</option>
                    <option value="4">★★★★☆ (4)</option>
                    <option value="3">★★★☆☆ (3)</option>
                    <option value="2">★★☆☆☆ (2)</option>
                    <option value="1">★☆☆☆☆ (1)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="comment">Comment :</label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows="4"
                    placeholder="Enter a comment for review"
                    value={comment.comment}
                    onChange={handleform}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="comment-btn">
                  Add Comment
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      <hr />
      {/* all comments  */}
      <div className="commentshow-contaniter">
        <div className="commentshow-header">
          <h3>All Comments</h3>
          <select value={fillter} onChange={(e) => setFillter(e.target.value)}>
            <option value="0">fillter by rating</option>
            <option value="5">5</option>
            <option value="4">4</option>
            <option value="3">3</option>
            <option value="2">2</option>
            <option value="1">1</option>
          </select>
        </div>
        <div className="commentshow-section">
          {filteredReviews && filteredReviews.length > 0 ? (
            filteredReviews.map((review) => (
              <div className="commentshow-body" key={review._id}>
                <p className="review-author">By: @{review.author?.username}</p>
                <h4>{review.comment}</h4>
                <p>Rating: {review.rating} ⭐</p>

                {review.author?._id === userdata?.id && (
                  <button
                    className="delete-btn2"
                    onClick={() => handlereviewdelete(id, review._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))
          ) : (
            <p>No reviews found</p>
          )}
        </div>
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
