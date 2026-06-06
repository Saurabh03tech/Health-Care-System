import express from "express";
import {
  addMedicine,
  getGenericMedicine,
} from "../controllers/medicineController.js";

const medicineRouter = express.Router();

medicineRouter.post("/add", addMedicine);
medicineRouter.get("/generic/:salt", getGenericMedicine);

export default medicineRouter;