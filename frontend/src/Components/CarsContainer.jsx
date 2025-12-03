import CarCard from "./CarCard";

export default function CarsContainer({ cars }) {
  return (
    <div className="CarsContainer">
      {cars.map((car) => (
        <CarCard key={car._id} {...car} />
      ))}
    </div>
  );
}
