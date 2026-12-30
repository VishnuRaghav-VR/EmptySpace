import {
  PiBarbell,
  PiBed,
  PiBuildings,
  PiCar,
  PiCheck,
  PiCurrencyInr,
  PiElevator,
  PiHouseLine,
  PiSlidersHorizontal,
  PiSparkle,
  PiTree,
  PiWarehouse,
  PiX,
} from "react-icons/pi";
import { PRICE_RANGE, formatCompactINR } from "../../utils/format";

const PROPERTY_TYPES = [
  { value: "flat", label: "Flat", icon: PiBuildings },
  { value: "villa", label: "Villa", icon: PiHouseLine },
  { value: "plot", label: "Plot", icon: PiTree },
  { value: "commercial", label: "Commercial", icon: PiWarehouse },
];

const BHK_OPTIONS = [
  { value: 1, label: "1 BHK" },
  { value: 2, label: "2 BHK" },
  { value: 3, label: "3 BHK" },
  { value: 4, label: "4+ BHK" },
];

const AMENITIES = [
  { value: "Parking", label: "Parking", icon: PiCar },
  { value: "Lift", label: "Lift", icon: PiElevator },
  { value: "Gym", label: "Gym", icon: PiBarbell },
];

function CheckRow({ checked, onChange, icon: Icon, children }) {
  return (
    <label className="filter-check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="filter-check__box" aria-hidden="true">
        <PiCheck />
      </span>
      {Icon && <Icon className="filter-check__icon" aria-hidden="true" />}
      <span className="filter-check__label">{children}</span>
    </label>
  );
}

function FilterSidebar({
  selectedPropertyType,
  setSelectedPropertyType,
  selectedBHK,
  setSelectedBHK,
  selectedAmenities,
  setSelectedAmenities,
  maxPrice,
  setMaxPrice,
  isFilterOpen,
  setIsFilterOpen,
}) {
  const resetFilters = () => {
    setSelectedPropertyType([]);
    setSelectedBHK([]);
    setSelectedAmenities([]);
    setMaxPrice(PRICE_RANGE.max);
  };

  const toggleValue = (setter, value, checked) => {
    setter((previous) =>
      checked ? [...previous, value] : previous.filter((item) => item !== value)
    );
  };

  const activeCount =
    selectedPropertyType.length +
    selectedBHK.length +
    selectedAmenities.length +
    (maxPrice < PRICE_RANGE.max ? 1 : 0);

  const range = PRICE_RANGE.max - PRICE_RANGE.min;
  const fillPercentage = range > 0 ? ((maxPrice - PRICE_RANGE.min) / range) * 100 : 0;

  return (
    <aside
      className={`filter-panel${isFilterOpen ? " is-open" : ""}`}
      aria-label="Filter properties"
    >
      <div className="filter-head">
        <div className="filter-head__title">
          <PiSlidersHorizontal aria-hidden="true" />
          <h2>Filters</h2>
          {activeCount > 0 && <span className="filter-count">{activeCount}</span>}
        </div>
        <div className="filter-head__actions">
          <button
            type="button"
            className="filter-reset"
            onClick={resetFilters}
            disabled={activeCount === 0}
          >
            Reset
          </button>
          <button
            type="button"
            className="icon-btn filter-close"
            aria-label="Close filters"
            onClick={() => setIsFilterOpen(false)}
          >
            <PiX aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="filter-group">
        <h3>
          <PiSparkle aria-hidden="true" /> Property type
        </h3>
        {PROPERTY_TYPES.map((item) => (
          <CheckRow
            key={item.value}
            icon={item.icon}
            checked={selectedPropertyType.includes(item.value)}
            onChange={(checked) => toggleValue(setSelectedPropertyType, item.value, checked)}
          >
            {item.label}
          </CheckRow>
        ))}
      </div>

      <div className="filter-group">
        <h3>
          <PiCurrencyInr aria-hidden="true" /> Max budget
        </h3>
        <div className="price-range">
          <div className="price-range__value">
            <span>Up to</span>
            <strong>{formatCompactINR(maxPrice)}</strong>
          </div>
          <input
            type="range"
            min={PRICE_RANGE.min}
            max={PRICE_RANGE.max}
            step={PRICE_RANGE.step}
            value={maxPrice}
            aria-label="Maximum budget"
            aria-valuetext={`Up to ${formatCompactINR(maxPrice)}`}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            style={{ "--fill": `${fillPercentage}%` }}
          />
          <div className="price-range__scale" aria-hidden="true">
            <span>₹0</span>
            <span>₹10 Cr</span>
          </div>
        </div>
      </div>

      <div className="filter-group">
        <h3>
          <PiBed aria-hidden="true" /> Bedrooms
        </h3>
        {BHK_OPTIONS.map((item) => (
          <CheckRow
            key={item.value}
            checked={selectedBHK.includes(item.value)}
            onChange={(checked) => toggleValue(setSelectedBHK, item.value, checked)}
          >
            {item.label}
          </CheckRow>
        ))}
      </div>

      <div className="filter-group">
        <h3>
          <PiSparkle aria-hidden="true" /> Amenities
        </h3>
        {AMENITIES.map((item) => (
          <CheckRow
            key={item.value}
            icon={item.icon}
            checked={selectedAmenities.includes(item.value)}
            onChange={(checked) => toggleValue(setSelectedAmenities, item.value, checked)}
          >
            {item.label}
          </CheckRow>
        ))}
      </div>

      <button
        type="button"
        className="btn btn--primary btn--block filter-apply"
        onClick={() => setIsFilterOpen(false)}
      >
        Show results
      </button>
    </aside>
  );
}

export default FilterSidebar;
