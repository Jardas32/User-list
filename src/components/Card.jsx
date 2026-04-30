import "../css/card.css";

function Card() {
  return (
    <div className="wrapper-grid">
      <div className="wrapper-card">
        <img src="..." alt="img" className="img-card" />
        <h3 className="title-card">Title</h3>
        <span className="price-card">34455</span>
        <button className="btn-add">Add to cart</button>
      </div>
    </div>
  );
}

export default Card;
