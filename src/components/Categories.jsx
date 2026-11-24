import "../css/Categories.css";

function Categories({ icon, category, details }) {
  return (
    <article className="category-card">

      <div className="category-top">

        <div className="category-icon">
          {icon}
        </div>

        <span className="category-badge">
          Popular
        </span>

      </div>

      <div className="category-content">

        <h3>{category}</h3>

        <p>{details}</p>

      </div>

      <button className="category-btn">

        Explore →

      </button>

    </article>
  );
}

export default Categories;