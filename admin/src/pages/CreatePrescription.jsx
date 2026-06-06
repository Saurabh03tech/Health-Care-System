import React, { useState, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";

const CreatePrescription = () => {

  // =========================================
  // Get URL Params
  // =========================================

  const { appointmentId, patientId } = useParams();

  // =========================================
  // Get Doctor Profile Data
  // =========================================

  const { profileData } = useContext(DoctorContext);

  // Auto Doctor ID

  const doctorId = profileData?._id;

  // =========================================
  // Form Data
  // =========================================

  const [formData, setFormData] = useState({

    // Unique Patient ID

    patientUniqueId: "",

    // Prescription ID

    prescriptionId: "",

    // Auto Filled IDs

    patientId: patientId || "",

    doctorId: "",

    appointmentId: appointmentId || "",

    // Medical Details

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

  // =========================================
  // Auto Set Doctor ID
  // =========================================

  React.useEffect(() => {

    if (profileData?._id) {

      setFormData((prev) => ({

        ...prev,

        doctorId: profileData._id,

      }));

    }

  }, [profileData]);

  // =========================================
  // Handle Medicine Input
  // =========================================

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

  // =========================================
  // Add More Medicine Fields
  // =========================================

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

  // =========================================
  // Submit Prescription
  // =========================================

  const submitPrescription = async () => {

    try {

      const { data } = await axios.post(

        "http://localhost:4000/api/prescriptions/create",

        formData

      );

      if (data.success) {

        alert("Prescription Saved Successfully");

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Error Saving Prescription");

    }
  };

  // =========================================
  // UI
  // =========================================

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

      {/* Auto Filled IDs */}

      <div className="bg-gray-100 p-4 rounded mb-5">

        <p>

          <strong>Patient ID:</strong>
          {" "}
          {patientId}

        </p>

        <p>

          <strong>Doctor ID:</strong>
          {" "}
          {doctorId}

        </p>

        <p>

          <strong>Appointment ID:</strong>
          {" "}
          {appointmentId}

        </p>

      </div>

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

      {/* Medicines */}

      <h2 className="text-2xl font-semibold mb-4">

        Medicines

      </h2>

      {formData.medicines.map(
        (medicine, index) => (

        <div
          key={index}
          className="border p-5 rounded mb-4 shadow"
        >

          {/* Medicine Name */}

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

          {/* Dosage */}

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

          {/* Frequency */}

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

          {/* Duration */}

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

          {/* Notes */}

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