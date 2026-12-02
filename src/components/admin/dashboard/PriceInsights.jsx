import React from "react";

const PriceInsights = ({ lowest, highest }) => {
  return (
    <div className="admin-dashboard-card price-insights-card">
      <div className="admin-dashboard-card-header">
        <h2>Price Insights</h2>
      </div>

      <div className="admin-dashboard-card-body">
        <div className="price-insights">
          <div className="price-insight">
            <span className="price-insight-label">Lowest Price</span>

            <p className="price-insight-price">
              ₹{lowest.price.toLocaleString("en-IN")}
            </p>

            <p className="price-insight-product">{lowest.name}</p>
          </div>

          <div className="price-insight">
            <span className="price-insight-label">Highest Price</span>

            <p className="price-insight-price">
              ₹{highest.price.toLocaleString("en-IN")}
            </p>

            <p className="price-insight-product">{highest.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceInsights;
