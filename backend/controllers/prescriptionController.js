import prescriptionModel from "../models/prescriptionModel.js";
import PDFDocument from "pdfkit";
import appointmentModel from "../models/appointmentModel.js";

// =========================================
// Create Prescription
// =========================================

const createPrescription = async (req, res) => {

  try {

    // Create Prescription

    const prescription =
  new prescriptionModel(req.body);

await prescription.save();

// =========================================
// Update Appointment
// =========================================

await appointmentModel.findByIdAndUpdate(

  prescription.appointmentId,

  {

    hasPrescription: true,

    prescriptionId: prescription._id,

  }

);

res.json({

  success: true,

  message: "Prescription Created",

  prescription,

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
// Get Doctor Prescriptions
// =========================================

const getDoctorPrescriptions = async (req, res) => {

  try {

    const prescriptions =
      await prescriptionModel.find({

        doctorId: req.params.doctorId,

      });

    res.json({

      success: true,

      prescriptions,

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
// Get Patient Prescriptions
// =========================================

const getPatientPrescriptions = async (req, res) => {

  try {

    const prescriptions =
      await prescriptionModel.find({

        patientId: req.params.patientId,

      });

    res.json({

      success: true,

      prescriptions,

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
// Get Single Prescription
// =========================================

const getSinglePrescription = async (req, res) => {

  try {

    const prescription =
      await prescriptionModel.findById(
        req.params.id
      );

    res.json({

      success: true,

      prescription,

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
// Search Using Prescription ID
// =========================================

const getPrescriptionByPrescriptionId =
  async (req, res) => {

  try {

    const prescription =
      await prescriptionModel.findOne({

        prescriptionId:
          req.params.prescriptionId,

      });

    res.json({

      success: true,

      prescription,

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
// Get Full Patient History
// =========================================

const getPatientHistory = async (req, res) => {

  try {

    const records =
      await prescriptionModel.find({

        patientUniqueId:
          req.params.patientUniqueId,

      });

    res.json({

      success: true,

      prescriptions: records,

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
// Download Prescription PDF
// =========================================

const downloadPrescriptionPDF =
  async (req, res) => {

  try {

    const prescription =
      await prescriptionModel.findById(
        req.params.id
      );

    const doc = new PDFDocument();

    // PDF Headers

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",

      `attachment; filename=prescription-${prescription.prescriptionId}.pdf`
    );

    doc.pipe(res);

    // =========================================
    // Title
    // =========================================

    doc.fontSize(24).text(

      "Digital Prescription",

      {
        align: "center",
      }

    );

    doc.moveDown();

    // =========================================
    // Patient Details
    // =========================================

    doc.fontSize(16).text(

      `Unique Patient ID: ${prescription.patientUniqueId}`

    );

    doc.text(

      `Prescription ID: ${prescription.prescriptionId}`

    );

    doc.moveDown();

    // =========================================
    // Diagnosis
    // =========================================

    doc.text(

      `Diagnosis: ${prescription.diagnosis}`

    );

    doc.moveDown();

    // =========================================
    // Advice
    // =========================================

    doc.text(

      `Advice: ${prescription.advice}`

    );

    doc.moveDown();

    // =========================================
    // Medicines
    // =========================================

    doc.text("Medicines:");

    prescription.medicines.forEach(
      (med, index) => {

      doc.moveDown();

      doc.text(

        `${index + 1}. ${med.medicineName}`

      );

      doc.text(
        `Dosage: ${med.dosage}`
      );

      doc.text(
        `Frequency: ${med.frequency}`
      );

      doc.text(
        `Duration: ${med.duration}`
      );

      doc.text(
        `Notes: ${med.notes}`
      );

    });

    doc.moveDown();

    // =========================================
    // Date
    // =========================================

    doc.text(

      `Created At: ${new Date(
        prescription.createdAt
      ).toLocaleString()}`

    );

    doc.end();

  } catch (error) {

    console.log(error);

    res.json({

      success: false,

      message: error.message,

    });

  }
};

// =========================================
// Export
// =========================================

export {

  createPrescription,

  getDoctorPrescriptions,

  getPatientPrescriptions,

  getSinglePrescription,

  getPrescriptionByPrescriptionId,

  getPatientHistory,

  downloadPrescriptionPDF,

};