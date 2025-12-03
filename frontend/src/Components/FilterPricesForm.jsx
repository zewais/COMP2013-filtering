export default function FilterPricesForm({ handleFilterPrices }) {
  return (
    <div>
      <h2>Filter Price</h2>
      <form action="">
        <input
          type="radio"
          name="priceFilter"
          id="all"
          value="all"
          onChange={handleFilterPrices}
          defaultChecked
        />
        <label htmlFor="all">All Prices</label>
        <br />
        <input
          type="radio"
          name="priceFilter"
          id="20000"
          value={19999}
          onChange={handleFilterPrices}
        />
        <label htmlFor="20000">{"< 20,000$"}</label>
        <br />
        <input
          type="radio"
          name="priceFilter"
          id="25000"
          value={24999}
          onChange={handleFilterPrices}
        />
        <label htmlFor="25000">{"< 25,000$"}</label>
        <br />
        <input
          type="radio"
          name="priceFilter"
          id="30000"
          value={29999}
          onChange={handleFilterPrices}
        />
        <label htmlFor="30000">{"< 30,000$"}</label>
        <br />
        <input
          type="radio"
          name="priceFilter"
          id="35000"
          value={34999}
          onChange={handleFilterPrices}
        />
        <label htmlFor="35000">{"< 35,000$"}</label>
        <br />
        <input
          type="radio"
          name="priceFilter"
          id="40000"
          value={39999}
          onChange={handleFilterPrices}
        />
        <label htmlFor="40000">{"< 40,000$"}</label>
      </form>
    </div>
  );
}
