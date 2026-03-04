import { useSelector } from "react-redux";
import { useState } from "react";
import "./CommentBox.css";
import api from "../../api/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CommentBox({ listingid,onComplete }) {

  const auth = useSelector((state) => state.auth.status);

  const [comment, setComment] = useState({
    comment: "",
    rating: 5,
  });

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
      const res = await api.post(`/listings/${listingid}/review`, comment);
      toast.success(res.data.message);
      setComment({
        comment: "",
        rating: 5,
      });
      onComplete();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    auth && (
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
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          closeButton
          theme="colored"
          className="custom-toast-container"
          toastClassName="custom-toast"
          bodyClassName="custom-toast-body"
        />
      </div>
    )
  );
}
