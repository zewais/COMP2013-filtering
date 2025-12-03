export default function FilterColorsForm({
  filterColors,
  handleFilterColors,
  selectedColors,
}) {
  return (
    <div>
      <h2>Filter by Colors</h2>
      <form>
        <input
          type="checkbox"
          name="colors"
          id="all"
          value="all"
          onChange={handleFilterColors}
          //   handle change for all colors checkbox
          checked={selectedColors.length === 0}
        />
        <label htmlFor="all">All Colors</label>
        <br />
        {filterColors.map((color) => {
          return (
            <div key={color}>
              <input
                type="checkbox"
                name="colors"
                id={color}
                value={color}
                onChange={handleFilterColors}
                checked={selectedColors.includes(color)} // check if color is selected
              />
              <label htmlFor={color}>{color}</label>
              <br />
            </div>
          );
        })}
      </form>
    </div>
  );
}
