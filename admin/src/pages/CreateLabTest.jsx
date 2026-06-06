import React, { useState } from "react";

import axios from "axios";

const CreateLabTest = () => {

  const [formData, setFormData] =
    useState({

      prescriptionId: "",
      testName: "",

    });

  // =========================================
  // Submit
  // =========================================

  const submitHandler = async () => {

    try {

      const { data } = await axios.post(

        "http://localhost:4000/api/labtests/create",

        formData

      );

      alert(data.message);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="p-10 w-full">

      <h1 className="text-3xl font-bold mb-6">

        Create Lab Test

      </h1>

      {/* Prescription ID */}

      <input
        type="text"
        placeholder="Prescription ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({

            ...formData,

            prescriptionId:
              e.target.value,

          })
        }
      />

      {/* Test Name */}

      <input
        type="text"
        placeholder="Test Name"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({

            ...formData,

            testName:
              e.target.value,

          })
        }
      />

      {/* Button */}

      <button
        onClick={submitHandler}
        className="bg-blue-600 text-white px-5 py-3 rounded"
      >

        Create Lab Test

      </button>

    </div>
  );
};

export default CreateLabTest;