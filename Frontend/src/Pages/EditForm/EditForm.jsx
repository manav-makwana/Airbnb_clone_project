import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import "./EditForm.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../../api/api.js";

export default function AddForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    description: "",
    image: null,
    price: "",
    location: "",
    country: "",
  });
  const [loading, setLoading] = useState(true);
  const [oldImage, setOldImage] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const res = await api.get(`/listings/edit/${id}`);
        const { title, description, image, price, location, country } =
          res.data;

        setData({
          title,
          description,
          image: null,
          price,
          location,
          country,
        });
        setOldImage(image?.url);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    init();
  }, []);

  let handleform = (e) => {
    setData((prevstate) => ({
      ...prevstate,
      [e.target.name]: e.target.value,
    }));
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("image", data.image);
      formData.append("price", data.price);
      formData.append("location", data.location);
      formData.append("country", data.country);

      const res = await api.put(`/listings/edit/${id}`, formData);

      toast.success(res.data.message);
      setTimeout(() => {
        navigate(`/show/${id}`);
        setData({
          title: "",
          description: "",
          image: null,
          price: "",
          location: "",
          country: "",
        });
      }, 1500);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Edit Listing Falied!");
    }
  };

  let handleformimage = (e) => {
    if (e.target.name === "image") {
      setData((prev) => ({
        ...prev,
        image: e.target.files[0],
      }));
    } else {
      setData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  return (
    <>
      <div className="form-container">
        <form className="form-card" onSubmit={handleSubmit}>
          <label htmlFor="title">title : </label>
          <input
            type="text"
            placeholder="enter a tile"
            id="title"
            value={data.title}
            onChange={handleform}
            required
            name="title"
          />
          <label htmlFor="description">description : </label>
          <input
            type="text"
            placeholder="enter a description"
            id="description"
            value={data.description}
            onChange={handleform}
            required
            name="description"
          />
          {oldImage && (
            <div className="image-wrapper">
              <img
                src={oldImage}
                alt="Current Listing"
                className="preview-image"
              />
            </div>
          )}
          <label htmlFor="image">upload image : </label>
          <input
            type="file"
            id="image"
            onChange={handleformimage}
            name="image"
          />
          <label htmlFor="price">price : </label>
          <input
            type="number"
            placeholder="enter a price"
            id="price"
            value={data.price}
            onChange={handleform}
            required
            name="price"
          />
          <label htmlFor="location">location : </label>
          <input
            type="text"
            placeholder="enter a location"
            id="location"
            value={data.location}
            onChange={handleform}
            required
            name="location"
          />
          <label htmlFor="country">country : </label>
          <input
            type="text"
            placeholder="enter a country"
            id="country"
            value={data.country}
            onChange={handleform}
            required
            name="country"
          />
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Editing..." : "Edit Listing"}
          </button>
        </form>
        <p></p>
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
