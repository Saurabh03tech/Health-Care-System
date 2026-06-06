import React, { useState } from "react";
import axios from "axios";

const CreatePrescription = () => {

  const [formData, setFormData] = useState({

    // Unique Patient ID
    patientUniqueId: "",

    // Prescription ID
    prescriptionId: "",

    patientId: "",
    doctorId: "",
    appointmentId: "",

    diagnosis: "",
    advice: "",

    medicines: [
      {
        medicineName: "",
        dosage: "",
        frequency: "",
        duration: "",
        notes: "",
      },
    ],
  });

  // Handle Medicine Input

  const handleMedicineChange = (
    index,
    field,
    value
  ) => {

    const updatedMedicines =
      [...formData.medicines];

    updatedMedicines[index][field] = value;

    setFormData({
      ...formData,
      medicines: updatedMedicines,
    });
  };

  // Add More Medicine Fields

  const addMedicineField = () => {

    setFormData({
      ...formData,
      medicines: [
        ...formData.medicines,
        {
          medicineName: "",
          dosage: "",
          frequency: "",
          duration: "",
          notes: "",
        },
      ],
    });
  };

  // Submit Prescription

  const submitPrescription = async () => {

    try {

      const { data } = await axios.post(
        "http://localhost:4000/api/prescriptions/create",
        formData
      );

      alert(data.message);

    } catch (error) {

      console.log(error);

      alert("Error Saving Prescription");

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Create Prescription
      </h1>

      {/* Unique Patient ID */}

      <input
        type="text"
        placeholder="Unique Patient ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            patientUniqueId: e.target.value,
          })
        }
      />

      {/* Prescription ID */}

      <input
        type="text"
        placeholder="Prescription ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            prescriptionId: e.target.value,
          })
        }
      />

      {/* Patient ID */}

      <input
        type="text"
        placeholder="Patient ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            patientId: e.target.value,
          })
        }
      />

      {/* Doctor ID */}

      <input
        type="text"
        placeholder="Doctor ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            doctorId: e.target.value,
          })
        }
      />

      {/* Appointment ID */}

      <input
        type="text"
        placeholder="Appointment ID"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            appointmentId: e.target.value,
          })
        }
      />

      {/* Diagnosis */}

      <textarea
        placeholder="Diagnosis"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            diagnosis: e.target.value,
          })
        }
      />

      {/* Advice */}

      <textarea
        placeholder="Advice"
        className="border p-3 w-full mb-4 rounded"
        onChange={(e) =>
          setFormData({
            ...formData,
            advice: e.target.value,
          })
        }
      />

      <h2 className="text-2xl font-semibold mb-4">
        Medicines
      </h2>

      {/* Medicines */}

      {formData.medicines.map(
        (medicine, index) => (

        <div
          key={index}
          className="border p-5 rounded mb-4 shadow"
        >

          <input
            type="text"
            placeholder="Medicine Name"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) =>
              handleMedicineChange(
                index,
                "medicineName",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Dosage"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) =>
              handleMedicineChange(
                index,
                "dosage",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Frequency"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) =>
              handleMedicineChange(
                index,
                "frequency",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Duration"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) =>
              handleMedicineChange(
                index,
                "duration",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Notes"
            className="border p-2 w-full rounded"
            onChange={(e) =>
              handleMedicineChange(
                index,
                "notes",
                e.target.value
              )
            }
          />

        </div>

      ))}

      {/* Buttons */}

      <button
        onClick={addMedicineField}
        className="bg-gray-700 text-white px-5 py-3 rounded mr-4"
      >
        Add Medicine
      </button>

      <button
        onClick={submitPrescription}
        className="bg-blue-600 text-white px-5 py-3 rounded"
      >
        Save Prescription
      </button>

    </div>
  );
};

export default CreatePrescription;