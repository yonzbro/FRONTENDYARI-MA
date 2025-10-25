import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({ icon, title, desc, href, subcategories }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="category-card"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      tabIndex={0}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{ position: "relative" }}
    >
      <a href={href || "#"} style={{ textDecoration: "none", color: "inherit" }}>
        <span className="category-icon">{icon}</span>
        <div className="category-title">{title}</div>
        {desc && <div className="category-desc">{desc}</div>}
      </a>

      {subcategories && subcategories.length > 0 && open && (
        <div className="subcategory-dropdown">
          <ul>
            {subcategories.map(sub => (
              <li key={sub.label}>
                <Link to={sub.href}>{sub.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
