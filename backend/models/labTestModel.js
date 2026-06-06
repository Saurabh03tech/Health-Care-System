import mongoose from "mongoose";

const labTestSchema = new mongoose.Schema({

  // =========================================
  // Patient Details
  // =========================================

  patientUniqueId: {
    type: String,
    required: true,
  },

  patientId: {
    type: String,
    required: true,
  },

  doctorId: {
    type: String,
    required: true,
  },

  prescriptionId: {
    type: String,
    required: true,
  },

  // =========================================
  // Original Test Name
  // =========================================

  testName: {
    type: String,
    required: true,
  },

  // =========================================
  // Multiple Reports
  // =========================================

  reports: [

    {

      // Manual Report Name

      reportName: {
        type: String,
        default: "",
      },

      // PDF File

      reportPDF: {
        type: String,
        default: "",
      },

      // Xray / MRI / Scan Image

      xrayImage: {
        type: String,
        default: "",
      },

      // Upload Time

      uploadedAt: {
        type: Date,
        default: Date.now,
      },

    },

  ],

  // =========================================
  // Test Status
  // =========================================

  status: {
    type: String,
    default: "Pending",
  },

  // =========================================
  // Created Date
  // =========================================

  createdAt: {
    type: Date,
    default: Date.now,
  },

});

// =========================================
// Model
// =========================================

const labTestModel =

  mongoose.models.labtest ||

  mongoose.model(

    "labtest",

    labTestSchema

  );

export default labTestModel;