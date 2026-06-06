import React, { useState } from "react";

import axios from "axios";

const PatientReports = () => {

  // =========================================
  // States
  // =========================================

  const [prescriptionId, setPrescriptionId] =
    useState("");

  const [reports, setReports] =
    useState([]);

  // =========================================
  // Search Reports
  // =========================================

  const searchReports = async () => {

    try {

      const { data } = await axios.get(

        `http://localhost:4000/api/labtests/prescription/${prescriptionId}`

      );

      if (data.success) {

        setReports(data.reports);

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Reports Not Found");

    }
  };

  return (

    <div className="p-10 w-full">

      {/* ========================================= */}
      {/* Heading */}
      {/* ========================================= */}

      <h1 className="text-3xl font-bold mb-6">

        Patient Reports

      </h1>

      {/* ========================================= */}
      {/* Search Section */}
      {/* ========================================= */}

      <div className="flex gap-4 mb-8">

        <input
          type="text"
          placeholder="Enter Prescription ID"
          className="border p-3 rounded w-full"
          value={prescriptionId}
          onChange={(e) =>
            setPrescriptionId(
              e.target.value
            )
          }
        />

        <button
          onClick={searchReports}
          className="bg-blue-600 text-white px-5 py-3 rounded"
        >

          Search

        </button>

      </div>

      {/* ========================================= */}
      {/* No Reports */}
      {/* ========================================= */}

      {reports.length === 0 && (

        <p className="text-gray-500">

          No Reports Found

        </p>

      )}

      {/* ========================================= */}
      {/* Reports List */}
      {/* ========================================= */}

      {reports.map((item, index) => (

        <div
          key={index}
          className="border p-6 rounded mb-6 bg-white shadow"
        >

          {/* ========================================= */}
          {/* Report Header */}
          {/* ========================================= */}

          <div className="mb-5">

            <h2 className="text-2xl font-bold">

              {item.testName}

            </h2>

          </div>

          {/* ========================================= */}
          {/* Report Details */}
          {/* ========================================= */}

          <div className="space-y-3 mb-5">

            <p>

              <strong>
                Prescription ID:
              </strong>{" "}

              {item.prescriptionId}

            </p>

            <p>

              <strong>
                Patient Unique ID:
              </strong>{" "}

              {item.patientUniqueId}

            </p>

            <p>

              <strong>
                Status:
              </strong>{" "}

              <span
                className={`px-3 py-1 rounded text-white ${
                  item.status ===
                  "Completed"
                    ? "bg-green-600"
                    : "bg-yellow-500"
                }`}
              >

                {item.status}

              </span>

            </p>

            <p>

              <strong>
                Upload Date:
              </strong>{" "}

              {new Date(
                item.createdAt
              ).toLocaleString()}

            </p>

          </div>

          {/* ========================================= */}
          {/* PDF Download */}
          {/* ========================================= */}

          {item.reportPDF && (

            <div className="mb-4">

              <a
                href={`http://localhost:4000/${item.reportPDF}`}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 text-white px-5 py-2 rounded inline-block"
              >

                Download PDF

              </a>

            </div>

          )}

          {/* ========================================= */}
          {/* Xray Image */}
          {/* ========================================= */}

          {item.xrayImage && (

            <div className="mb-4">

              <a
                href={`http://localhost:4000/${item.xrayImage}`}
                target="_blank"
                rel="noreferrer"
                className="bg-purple-600 text-white px-5 py-2 rounded inline-block"
              >

                Open X-Ray / MRI

              </a>

            </div>

          )}

        </div>

      ))}

    </div>
  );
};

export default PatientReports;