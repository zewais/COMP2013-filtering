export default function CarCard({ make, model, price, color, image }) {
  return (
    <div className="CarCard">
      <h3>{make}</h3>
      <h4>{model}</h4>
      <img src={image} alt="" width="100px" />
      <p>
        <i>{price}</i>
      </p>
      <p>{color}</p>
    </div>
  );
}
