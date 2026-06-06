import React, { useState } from "react";

import axios from "axios";

const UploadReport = () => {

  // =========================================
  // States
  // =========================================

  const [prescriptionId, setPrescriptionId] =
    useState("");

  const [reportName, setReportName] =
    useState("");

  const [reportFile, setReportFile] =
    useState(null);

  const [uploading, setUploading] =
    useState(false);

  // =========================================
  // Upload Report
  // =========================================

  const uploadReport = async () => {

    try {

      // Validation

      if (!prescriptionId) {

        return alert(
          "Enter Prescription ID"
        );

      }

      if (!reportName) {

        return alert(
          "Enter Report Name"
        );

      }

      if (!reportFile) {

        return alert(
          "Choose File"
        );

      }

      setUploading(true);

      // =========================================
      // Form Data
      // =========================================

      const formData = new FormData();

      formData.append(
        "reportName",
        reportName
      );

      formData.append(
        "reportFile",
        reportFile
      );

      // =========================================
      // API
      // =========================================

      const { data } =
        await axios.post(

          `http://localhost:4000/api/labtests/upload-report/${prescriptionId}`,

          formData,

          {
            headers: {

              "Content-Type":
                "multipart/form-data",

            },
          }

        );

      // =========================================
      // Success
      // =========================================

      if (data.success) {

        alert(
          "Report Uploaded Successfully"
        );

        setPrescriptionId("");

        setReportName("");

        setReportFile(null);

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Upload Failed");

    } finally {

      setUploading(false);

    }
  };

  return (

    <div className="p-10 w-full">

      {/* Heading */}

      <h1 className="text-3xl font-bold mb-6">

        Upload Lab Report

      </h1>

      {/* Prescription ID */}

      <input
        type="text"
        placeholder="Prescription ID"
        value={prescriptionId}
        className="border p-3 w-full mb-5 rounded"
        onChange={(e) =>
          setPrescriptionId(
            e.target.value
          )
        }
      />

      {/* Report Name */}

      <input
        type="text"
        placeholder="Report Name"
        value={reportName}
        className="border p-3 w-full mb-5 rounded"
        onChange={(e) =>
          setReportName(
            e.target.value
          )
        }
      />

      {/* File Upload */}

      <div className="mb-6">

        <label className="font-semibold">

          Upload Report File

        </label>

        <input
          type="file"
          className="border p-3 w-full rounded mt-2"
          onChange={(e) =>
            setReportFile(
              e.target.files[0]
            )
          }
        />

      </div>

      {/* Button */}

      <button
        onClick={uploadReport}
        disabled={uploading}
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >

        {uploading
          ? "Uploading..."
          : "Upload Report"}

      </button>

    </div>
  );
};

export default UploadReport;