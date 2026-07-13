import React from "react";
import order from "../assets/order.svg";
import medicine from "../assets/medicine.svg";
import hospital from "../assets/hospital.svg";
import "./state.css";

const State = () => {
  const stats = [
    {
      icon: order,
      value: "500K+",
      label: "Orders Delivered",
    },
    {
      icon: medicine,
      value: "50K+",
      label: "Medicine Brands",
    },
    {
      icon: hospital,
      value: "10K+",
      label: "Hospitals Connected",
    },
  ];

  return (
    <section className="stats-section">
  <div className="stats-wrapper">

    <div className="stats-title">
      
      <h2>Healthcare Network At Scale</h2>
    </div>

    <div className="stats-container">
      {stats.map((item, index) => (
        <div className="stat-card" key={index}>
          <div className="icon-wrappers">
            <img src={item.icon} alt={item.label} />
          </div>

          <div className="stat-content">
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>class
        </div>
      ))}
    </div>

  </div>
</section>
  );
};

export default State;