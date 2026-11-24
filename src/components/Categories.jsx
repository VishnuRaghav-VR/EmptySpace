import { Link } from "react-router-dom";

function Categories({ icon, category, details }) {
  return (
    <article className="category-card">

      <div className="category-top">

        <div className="category-icon">
          {icon}
        </div>

        <span className="category-badge">
          Home type
        </span>

      </div>

      <div className="category-content">

        <h3>{category}</h3>

        <p>{details}</p>

      </div>

      <Link
        className="category-btn"
        to={`/search?propertyType=${encodeURIComponent(category.toLowerCase().replace(/s$/, ""))}`}
      >
        Explore homes <span aria-hidden="true">↗</span>
      </Link>

    </article>
  );
}

export default Categories;