import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema({

  // Unique Patient ID
  patientUniqueId: {
    type: String,
    required: true,
  },

  // Prescription ID
  prescriptionId: {
    type: String,
    required: true,
    unique: true,
  },

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },

  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "doctor",
  },

  appointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "appointment",
  },

  diagnosis: String,

  advice: String,

  medicines: [
    {
      medicineName: String,
      dosage: String,
      frequency: String,
      duration: String,
      notes: String,
    },
  ],

}, { timestamps: true });

const prescriptionModel =
  mongoose.model("prescription", prescriptionSchema);

export default prescriptionModel;