import React, { useState } from "react";
import axios from "axios";

const GenericMedicine = () => {

  const [salt, setSalt] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [recommendation, setRecommendation] = useState("");

  const searchMedicine = async (searchValue = salt) => {

    try {

      const { data } = await axios.get(
        `http://localhost:4000/api/medicine/generic/${searchValue}`
      );

      if (data.success) {

        setMedicines(data.medicines);
        setRecommendation(data.recommendation);

      }

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Generic Medicine Search
      </h1>

      {/* Search Box */}

      <div className="flex gap-4 mb-6">

        <input
          type="text"
          placeholder="Enter Salt Name"
          value={salt}
          onChange={(e) => {

            setSalt(e.target.value);

            if (e.target.value.length > 2) {
              searchMedicine(e.target.value);
            }

          }}
          className="border p-3 rounded w-80"
        />

        <button
          onClick={searchMedicine}
          className="bg-blue-500 text-white px-5 py-3 rounded"
        >
          Search
        </button>

      </div>

      {/* AI Recommendation Box */}

      {recommendation && (

        <div className="bg-blue-100 border border-blue-400 p-5 rounded-lg mb-6 shadow">

          <h2 className="text-2xl font-bold text-blue-700">
            AI Recommendation
          </h2>

          <p className="mt-2 text-gray-700 text-lg">
            {recommendation}
          </p>

        </div>

      )}

      {/* Medicine Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {medicines
          .sort((a, b) => a.price - b.price)
          .map((item, index) => (

            <div
              key={index}
              className="border rounded-lg p-5 shadow relative bg-white"
            >

              {index === 0 && (

                <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded text-sm">
                  Best Price
                </div>

              )}

              <img
                src={item.image}
                alt={item.brandName}
                className="w-32 h-32 object-cover mb-3 rounded"
              />

              <h2 className="text-2xl font-semibold">
                {item.brandName}
              </h2>

              <p className="mt-2">
                <strong>Generic:</strong> {item.genericName}
              </p>

              <p>
                <strong>Salt:</strong> {item.salt}
              </p>

              <p>
                <strong>Manufacturer:</strong> {item.manufacturer}
              </p>

              <p className="text-green-600 font-bold mt-2 text-lg">
                ₹ {item.price}
              </p>

            </div>

          ))}

      </div>

    </div>
  );
};

export default GenericMedicine;