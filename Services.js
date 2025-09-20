
import React from "react";
import ServiceCard from "../components/ServiceCard";

const services = [
  { id: 1, name: "Cyber Security", description: "Protect your system from attacks" },
  { id: 2, name: "IT Support", description: "We solve tech issues fast" },
  { id: 3, name: "Website Development", description: "Modern responsive websites" },
];

const Services = () => {
  return (
    <div className="container">
      <h2>Our Services</h2>
      <div className="flex">
        {services.map(s => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  );
};

export default Services;
