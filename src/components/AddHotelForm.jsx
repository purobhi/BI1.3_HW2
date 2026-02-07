import React, { useState } from "react";

const CATEGORY_ENUMS = ['Budget', 'Mid-Range', 'Luxury', 'Boutique', 'Resort' ,'Other'];
const PRICE_RANGE_ENUMS = ['$$ (11-30)', '$$$ (31-60)', '$$$$ (61+)' , 'Other'];

const AddHotelForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "rating"
          ? Number(value)
          : value,
    }));
  };

 const handleSubmit = async (event) => {

    event.preventDefault()

    try {

        const response = await fetch("https://be-4-4-hw-2-q8ek.vercel.app/hotels" ,
            {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(formData)             
                
            }
        );

        if(!response.ok) {
            throw "Failed to add hotel."
        }

        const data = await response.json()

        console.log("Added Hotel",data)

    } catch(error) {
        console.log(error)
    }


 }

    
  return (
    


    <div>
      <h2>Add New Hotel</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <label>Name:</label>
        <br />
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        <br /><br />

        {/* Category Dropdown */}
        <label>Category:</label>
        <br />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="">Select Category</option>
          {CATEGORY_ENUMS.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <br /><br />

        {/* Location */}
        <label>Location:</label>
        <br />
        <input type="text" name="location" value={formData.location} onChange={handleChange} />
        <br /><br />

        {/* Rating */}
        <label>Rating:</label>
        <br />
        <input type="number" name="rating" step="0.1" value={formData.rating} onChange={handleChange} />
        <br /><br />

        {/* Website */}
        <label>Website:</label>
        <br />
        <input type="text" name="website" value={formData.website} onChange={handleChange} />
        <br /><br />

        {/* Phone Number */}
        <label>Phone Number:</label>
        <br />
        <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
        <br /><br />

        {/* Check-in Time */}
        <label>Check-in Time:</label>
        <br />
        <input type="text" name="checkInTime" value={formData.checkInTime} onChange={handleChange} />
        <br /><br />

        {/* Check-out Time */}
        <label>Check-out Time:</label>
        <br />
        <input type="text" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} />
        <br /><br />

        {/* Amenities */}
        <label>Amenities:</label>
        <br />
        <input type="text" name="amenities" value={formData.amenities} onChange={handleChange} />
        <br /><br />

        {/* Price Range Dropdown */}
        <label>Price Range:</label>
        <br />
        <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
          <option value="">Select Price Range</option>
          {PRICE_RANGE_ENUMS.map((range) => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
        <br /><br />

       
        <label>
          <input type="checkbox" name="reservationsNeeded" checked={formData.reservationsNeeded} onChange={handleChange} />
          Reservations Needed
        </label>
        <br />

        <label>
          <input type="checkbox" name="isParkingAvailable" checked={formData.isParkingAvailable} onChange={handleChange} />
          Parking Available
        </label>
        <br />

        <label>
          <input type="checkbox" name="isWifiAvailable" checked={formData.isWifiAvailable} onChange={handleChange} />
          WiFi Available
        </label>
        <br />

        <label>
          <input type="checkbox" name="isPoolAvailable" checked={formData.isPoolAvailable} onChange={handleChange} />
          Pool Available
        </label>
        <br />

        <label>
          <input type="checkbox" name="isSpaAvailable" checked={formData.isSpaAvailable} onChange={handleChange} />
          Spa Available
        </label>
        <br />

        <label>
          <input type="checkbox" name="isRestaurantAvailable" checked={formData.isRestaurantAvailable} onChange={handleChange} />
          Restaurant Available
        </label>
        <br /><br />

        
        <label>Photos:</label>
        <br />
        <input type="text" name="photos" value={formData.photos} onChange={handleChange} />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>

  );
};

export default AddHotelForm;
