import { Link } from "react-router-dom";
import {
  PiArrowUpRight,
  PiBuildings,
  PiHouseLine,
  PiTree,
  PiWarehouse,
} from "react-icons/pi";

const ICONS = {
  flat: PiBuildings,
  villa: PiHouseLine,
  plot: PiTree,
  commercial: PiWarehouse,
};

function Categories({ icon, category, details, image, count, slug, delay = 0 }) {
  const Icon = ICONS[icon] || PiBuildings;
  const typeParam = slug || category.toLowerCase().replace(/s$/, "");

  return (
    <article className="category-card" data-reveal style={{ "--reveal-delay": `${delay}ms` }}>
      <img
        className="category-card__img"
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <span className="category-card__shade" aria-hidden="true" />

      <div className="category-card__top">
        <span className="category-card__icon" aria-hidden="true">
          <Icon />
        </span>
        {count && <span className="category-card__count">{count}</span>}
      </div>

      <div className="category-card__body">
        <h3>{category}</h3>
        <p>{details}</p>
        <Link
          className="category-card__link"
          to={`/search?propertyType=${encodeURIComponent(typeParam)}`}
          aria-label={`Explore ${category} properties`}
        >
          Explore {category.toLowerCase()} <PiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default Categories;
