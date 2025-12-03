import { useState, useEffect } from "react";
import axios from "axios";
import FilterPricesForm from "./FilterPricesForm";
import CarsContainer from "./CarsContainer";
import FilterColorsForm from "./FilterColorsForm";

export default function CarApp() {
  //States
  const [carsFromDB, setCarsFromDB] = useState([]);
  const [carsDisplay, setCarsDisplay] = useState([]);
  const [carColors, setCarColors] = useState([]);

  //Handlers
  const handleGetCarsFromDB = async () => {
    await axios.get("http://localhost:3000/cars").then((response) => {
      setCarsFromDB(response.data);
      setCarsDisplay(response.data);
      setCarColors([...new Set(response.data.map((car) => car.color))]);
    });
  };

  const [selectedColors, setSelectedColors] = useState([]);

  //helper function to sanitize prices
  const priceSanitizer = (price) => {
    return Number(price.replace("$", "").replace(",", ""));
  };

  const handleFilterPrices = (e) => {
    const maxPrice = e.target.value;
    if (maxPrice !== "all") {
      setCarsDisplay(
        carsFromDB.filter((car) => priceSanitizer(car.price) < maxPrice)
      );
    } else {
      setCarsDisplay(carsFromDB);
    }
  };

  //This handler is still buggy

  const handleFilterColors = (e) => {
    const { value, checked } = e.target; // get value and checked status

    // If user selects "all", show all cars and clear selectedColors
    if (value === "all" && checked) {
      setSelectedColors([]);
      setCarsDisplay(carsFromDB);
      return;
    }
    //else the other check boxes
    setSelectedColors((prev) => {
      let next; // next state of selectedColors
      if (checked) {
        // add color to selectedColors
        next = [...prev, value]; // add color to selectedColors
      } else {
        next = prev.filter((color) => color !== value); // remove color from selectedColors
      }

      if (next.length === 0) {
        // if no colors selected, show all cars
        setCarsDisplay(carsFromDB);
      } else {
        // filter cars by selected colors
        setCarsDisplay(carsFromDB.filter((car) => next.includes(car.color)));
      }

      return next;
    });
  };

  //Effects
  useEffect(() => {
    handleGetCarsFromDB();
  }, []);

  return (
    <div>
      <h1>Cars App</h1>
      <div className="filters">
        <FilterPricesForm handleFilterPrices={handleFilterPrices} />
        <FilterColorsForm
          handleFilterColors={handleFilterColors}
          filterColors={carColors}
          selectedColors={selectedColors}
        />
      </div>

      <p style={{ color: "green" }}>Cars Found: {carsDisplay.length}</p>
      <CarsContainer cars={carsDisplay} />
    </div>
  );
}
