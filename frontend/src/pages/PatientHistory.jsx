import React, { useState } from "react";
import axios from "axios";

const PatientHistory = () => {

  const [patientId, setPatientId] = useState("");
  const [records, setRecords] = useState([]);

  const searchHistory = async () => {

    try {

      const { data } = await axios.get(
        `http://localhost:4000/api/prescriptions/patient-history/${patientId}`
      );

      if (data.success) {

        setRecords(data.records);

      }

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Patient History
      </h1>

      <div className="flex gap-4 mb-6">

        <input
          type="text"
          placeholder="Enter Unique Patient ID"
          value={patientId}
          onChange={(e) =>
            setPatientId(e.target.value)
          }
          className="border p-3 rounded w-full"
        />

        <button
          onClick={searchHistory}
          className="bg-blue-600 text-white px-5 py-3 rounded"
        >
          Search
        </button>

      </div>

      {records.map((item, index) => (

        <div
          key={index}
          className="border p-5 rounded shadow mb-5"
        >

          <h2 className="text-2xl font-bold mb-2">
            Prescription ID:
            {" "}
            {item.prescriptionId}
          </h2>

          <p>
            <strong>Diagnosis:</strong>
            {" "}
            {item.diagnosis}
          </p>

          <p>
            <strong>Advice:</strong>
            {" "}
            {item.advice}
          </p>

          <p>
            <strong>Date:</strong>
            {" "}
            {new Date(item.createdAt).toLocaleDateString()}
          </p>

          <h3 className="text-xl font-semibold mt-4 mb-2">
            Medicines
          </h3>

          {item.medicines.map((med, i) => (

            <div
              key={i}
              className="border p-3 rounded mb-2"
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

            </div>

          ))}

        </div>

      ))}

    </div>
  );
};

export default PatientHistory;