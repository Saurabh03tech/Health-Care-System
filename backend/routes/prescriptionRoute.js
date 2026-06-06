import express from "express";

import {

  createPrescription,

  getDoctorPrescriptions,

  getPatientPrescriptions,

  getSinglePrescription,

  getPrescriptionByPrescriptionId,

  getPatientHistory,

  downloadPrescriptionPDF,

} from "../controllers/prescriptionController.js";

const prescriptionRouter = express.Router();

// Create Prescription

prescriptionRouter.post(
  "/create",
  createPrescription
);

// Doctor Prescriptions

prescriptionRouter.get(
  "/doctor/:doctorId",
  getDoctorPrescriptions
);

// Patient Prescriptions

prescriptionRouter.get(
  "/patient/:patientId",
  getPatientPrescriptions
);

// Search Using Prescription ID

prescriptionRouter.get(
  "/search/:prescriptionId",
  getPrescriptionByPrescriptionId
);

// Full Patient History

prescriptionRouter.get(
  "/patient-history/:patientUniqueId",
  getPatientHistory
);

// Single Prescription

prescriptionRouter.get(
  "/:id",
  getSinglePrescription
);

// Download PDF

prescriptionRouter.get(
  "/download/:id",
  downloadPrescriptionPDF
);

export default prescriptionRouter;