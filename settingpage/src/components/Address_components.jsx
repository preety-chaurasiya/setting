import React, { useState, useEffect } from "react";
import { MapPin, Plus } from "lucide-react";
import "./Address_components.css";

const Address = ({ initialAddresses = [], onUpdateAddresses }) => {
  // Dynamic addresses
  const [addresses, setAddresses] = useState([]);

  // Load initial addresses from parent
  useEffect(() => {
    setAddresses(initialAddresses);
  }, [initialAddresses]);

  // Add new address dynamically
  const addAddress = () => {
    const name = prompt("Enter address name (e.g., Home, Office)");
    const address = prompt("Enter full address with city/pincode");

    if (name && address) {
      const newAddresses = [...addresses, { id: Date.now(), name, address }];
      setAddresses(newAddresses);

      // Update parent user object with new addresses
      if (onUpdateAddresses) {
        onUpdateAddresses(newAddresses);
      }
    }
  };

  return (
    <div className="address-container">
      <h2 className="address-title">Saved Addresses</h2>

      {addresses.length === 0 && (
        <p className="no-address">No saved addresses. Add one below.</p>
      )}

      {addresses.map((item) => (
        <div key={item.id} className="address-card">
          <MapPin size={18} />
          <div>
            <h4>{item.name}</h4>
            <p>{item.address}</p>
          </div>
        </div>
      ))}

      <button className="add-address-btn" onClick={addAddress}>
        <Plus size={18} />
        Add New Address
      </button>
    </div>
  );
};

export default Address;
