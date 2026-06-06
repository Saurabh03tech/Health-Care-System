import React, { useState } from "react";
import axios from "axios";

const SearchPrescription = () => {

  // =========================================
  // States
  // =========================================

  const [prescriptionId, setPrescriptionId] =
    useState("");

  const [prescription, setPrescription] =
    useState(null);

  // =========================================
  // Search Prescription
  // =========================================

  const searchPrescription = async () => {

    try {

      const { data } = await axios.get(

        `http://localhost:4000/api/prescriptions/search/${prescriptionId}`

      );

      if (data.success) {

        setPrescription(data.prescription);

      }

    } catch (error) {

      console.log(error);

      alert("Prescription Not Found");

    }
  };

  // =========================================
  // Download PDF
  // =========================================

  const downloadPDF = () => {

    if (!prescription?._id) {

      alert("Prescription ID Missing");

      return;

    }

    window.open(

      `http://localhost:4000/api/prescriptions/download/${prescription._id}`,

      "_blank"

    );
  };

  return (

    <div className="p-10 w-full">

      {/* ========================================= */}
      {/* Heading */}
      {/* ========================================= */}

      <h1 className="text-3xl font-bold mb-6">

        Search Prescription

      </h1>

      {/* ========================================= */}
      {/* Search Bar */}
      {/* ========================================= */}

      <div className="flex gap-4 mb-6">

        <input
          type="text"
          placeholder="Enter Prescription ID"
          value={prescriptionId}
          onChange={(e) =>
            setPrescriptionId(e.target.value)
          }
          className="border p-3 rounded w-full"
        />

        <button
          onClick={searchPrescription}
          className="bg-blue-600 text-white px-5 py-3 rounded"
        >

          Search

        </button>

      </div>

      {/* ========================================= */}
      {/* Prescription Details */}
      {/* ========================================= */}

      {prescription && (

        <div className="border p-6 rounded shadow bg-white max-w-3xl">

          {/* Title */}

          <h2 className="text-2xl font-bold mb-5 text-blue-700">

            Previous Treatment

          </h2>

          {/* ========================================= */}
          {/* Prescription Details */}
          {/* ========================================= */}

          <div className="space-y-2 mb-5">

            <p>

              <strong>Prescription ID:</strong>
              {" "}
              {prescription.prescriptionId}

            </p>

            <p>

              <strong>Patient Unique ID:</strong>
              {" "}
              {prescription.patientUniqueId}

            </p>

            <p>

              <strong>Patient ID:</strong>
              {" "}
              {prescription.patientId}

            </p>

            <p>

              <strong>Doctor ID:</strong>
              {" "}
              {prescription.doctorId}

            </p>

            <p>

              <strong>Appointment ID:</strong>
              {" "}
              {prescription.appointmentId}

            </p>

            <p>

              <strong>Diagnosis:</strong>
              {" "}
              {prescription.diagnosis}

            </p>

            <p>

              <strong>Advice:</strong>
              {" "}
              {prescription.advice}

            </p>

          </div>

          {/* ========================================= */}
          {/* Medicines */}
          {/* ========================================= */}

          <h3 className="text-xl font-semibold mb-4">

            Medicines

          </h3>

          {prescription.medicines.map((med, index) => (

            <div
              key={index}
              className="border p-4 rounded mb-4 bg-gray-50"
            >

              <p>

                <strong>Medicine Name:</strong>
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

          {/* ========================================= */}
          {/* Download PDF Button */}
          {/* ========================================= */}

          <button
            onClick={downloadPDF}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded mt-4"
          >

            Download PDF

          </button>

        </div>

      )}

    </div>
  );
};

export default SearchPrescription;