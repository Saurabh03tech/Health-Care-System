import labTestModel from "../models/labTestModel.js";

import prescriptionModel
from "../models/prescriptionModel.js";

// =========================================
// Create Lab Test
// =========================================

const createLabTest = async (req, res) => {

  try {

    const {

      prescriptionId,
      testName,

    } = req.body;

    // =========================================
    // Find Prescription
    // =========================================

    const prescription =
      await prescriptionModel.findOne({

        prescriptionId,

      });

    // =========================================
    // Prescription Not Found
    // =========================================

    if (!prescription) {

      return res.json({

        success: false,

        message:
          "Prescription Not Found",

      });

    }

    // =========================================
    // Create Lab Test
    // =========================================

    const labTest =
      new labTestModel({

        patientUniqueId:
          prescription.patientUniqueId,

        patientId:
          prescription.patientId,

        doctorId:
          prescription.doctorId,

        prescriptionId,

        testName,

        status: "Pending",

      });

    await labTest.save();

    // =========================================
    // Success
    // =========================================

    res.json({

      success: true,

      message:
        "Lab Test Created Successfully",

      labTest,

    });

  } catch (error) {

    console.log(error);

    res.json({

      success: false,

      message: error.message,

    });

  }
};

// =========================================
// Upload Lab Report
// =========================================

const uploadLabReport =
  async (req, res) => {

  try {

    // =========================================
    // Get Prescription ID
    // =========================================

    const prescriptionId =
      req.params.prescriptionId;

    // =========================================
    // Find Lab Test
    // =========================================

    const labTest =
      await labTestModel.findOne({

        prescriptionId,

      });

    // =========================================
    // Lab Test Not Found
    // =========================================

    if (!labTest) {

      return res.json({

        success: false,

        message:
          "Lab Test Not Found",

      });

    }

    // =========================================
    // Get Uploaded File
    // =========================================

    const uploadedFile =
      req.files["reportFile"]
      ? req.files["reportFile"][0]
      : null;

    // =========================================
    // No File
    // =========================================

    if (!uploadedFile) {

      return res.json({

        success: false,

        message:
          "No File Uploaded",

      });

    }

    // =========================================
    // Create Report Object
    // =========================================

    const reportData = {

      reportName:
        req.body.reportName,

      reportPDF:
        uploadedFile.mimetype ===
        "application/pdf"
          ? uploadedFile.path
          : "",

      xrayImage:
        uploadedFile.mimetype !==
        "application/pdf"
          ? uploadedFile.path
          : "",

      uploadedAt:
        new Date(),

    };

    // =========================================
    // Push Into Reports Array
    // =========================================

    labTest.reports.push(
      reportData
    );

    // =========================================
    // Update Status
    // =========================================

    labTest.status =
      "Completed";

    await labTest.save();

    // =========================================
    // Success
    // =========================================

    res.json({

      success: true,

      message:
        "Report Uploaded Successfully",

      labTest,

    });

  } catch (error) {

    console.log(error);

    res.json({

      success: false,

      message: error.message,

    });

  }
};
// =========================================
// Get Patient Reports
// =========================================

const getPatientReports = async (
  req,
  res
) => {

  try {

    const reports =
      await labTestModel.find({

        patientUniqueId:
          req.params.patientUniqueId,

      });

    res.json({

      success: true,

      reports,

    });

  } catch (error) {

    console.log(error);

    res.json({

      success: false,

      message: error.message,

    });

  }
};

// =========================================
// Get Reports By Prescription ID
// =========================================

const getReportsByPrescription =
  async (req, res) => {

  try {

    const reports =
      await labTestModel.find({

        prescriptionId:
          req.params.prescriptionId,

      });

    res.json({

      success: true,

      reports,

    });

  } catch (error) {

    console.log(error);

    res.json({

      success: false,

      message: error.message,

    });

  }
};

// =========================================
// EXPORTS
// =========================================

export {

  createLabTest,

  uploadLabReport,

  getPatientReports,

  getReportsByPrescription,

};