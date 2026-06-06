import express from "express";

import {

  createLabTest,
  uploadLabReport,
  getPatientReports,
  getReportsByPrescription,

} from "../controllers/labTestController.js";

import upload from "../middleware/uploadMiddleware.js";

const labTestRouter =
  express.Router();



labTestRouter.post(

  "/create",

  createLabTest

);


labTestRouter.post(

  "/upload-report/:prescriptionId",

  upload.fields([

    { name: "reportFile" },

  ]),

  uploadLabReport

);

labTestRouter.get(

  "/patient/:patientUniqueId",

  getPatientReports

);

labTestRouter.get(

  "/prescription/:prescriptionId",

  getReportsByPrescription

);

export default labTestRouter;