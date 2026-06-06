import React, { useState } from "react";
import axios from "axios";

const PatientHistory = () => {

  // Patient ID Input

  const [patientId, setPatientId] =
    useState("");

  // History Data

  const [history, setHistory] =
    useState([]);

  // Search Function

  const searchHistory = async () => {

    try {

      const { data } = await axios.get(

        `http://localhost:4000/api/prescriptions/patient-history/${patientId}`

      );

      console.log(data);

      if (data.success) {

        setHistory(data.prescriptions);

      }

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="p-10 w-full">

      {/* Title */}

      <h1 className="text-3xl font-bold mb-6">

        Patient History

      </h1>

      {/* Search Bar */}

      <div className="flex gap-4 mb-8">

        <input
          type="text"
          placeholder="Enter Unique Patient ID"
          value={patientId}
          onChange={(e) =>
            setPatientId(e.target.value)
          }
          className="border border-gray-400 p-3 rounded w-96"
        />

        <button
          onClick={searchHistory}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >

          Search

        </button>

      </div>

      {/* No Data */}

      {history.length === 0 && (

        <p className="text-gray-500">

          No Patient History Found

        </p>

      )}

      {/* History Data */}

      {history.map((item, index) => (

        <div
          key={index}
          className="border rounded p-5 mb-5 shadow bg-white"
        >

          <p className="mb-2">

            <strong>Prescription ID:</strong>
            {" "}
            {item.prescriptionId}

          </p>

          <p className="mb-2">

            <strong>Diagnosis:</strong>
            {" "}
            {item.diagnosis}

          </p>

          <p className="mb-2">

            <strong>Advice:</strong>
            {" "}
            {item.advice}

          </p>

          <p className="font-bold mt-4 mb-2">

            Medicines

          </p>

          {item.medicines.map((med, i) => (

            <div
              key={i}
              className="bg-gray-100 p-3 rounded mb-2"
            >

              <p>
                <strong>Name:</strong>
                {" "}
                {med.medicineName}
              </p>

              <p>
                <strong>Dosage:</strong>
                {" "}
                {med.dosage}
              </p>

              <p>
                <strong>Frequency:</strong>
                {" "}
                {med.frequency}
              </p>

              <p>
                <strong>Duration:</strong>
                {" "}
                {med.duration}
              </p>

              <p>
                <strong>Notes:</strong>
                {" "}
                {med.notes}
              </p>

            </div>

          ))}

        </div>

      ))}

    </div>
  );
};

export default PatientHistory;