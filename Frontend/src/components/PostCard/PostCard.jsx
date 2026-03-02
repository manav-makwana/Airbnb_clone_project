import "./PostCard.css";

export default function PostCard({ image, title, description, price ,owner }) {
  return (
    <div className="postcard">
      <img src={image} alt={title} className="postcard-img" />

      <div className="postcard-content">
        <h3 className="postcard-title">{title}</h3>
        <p className="postcard-description">{description}</p>
         <div className="postcard-owner">
          Owned by <span>{owner}</span>
        </div>
        <div className="postcard-price">&#8377; {price} /night</div>
      </div>
    </div>
  );
}
