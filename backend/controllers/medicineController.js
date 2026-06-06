import medicineModel from "../models/medicineModel.js";
import searchHistoryModel from "../models/searchHistoryModel.js";

// Add medicine
const addMedicine = async (req, res) => {
  try {
  
    // insert medicine using the post method 
    await medicineModel.insertMany(req.body);

    res.json({
      success: true,
      message: "Medicine Added",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get generic suggestions by salt
const getGenericMedicine = async (req, res) => {

  try {

    const { salt } = req.params;

    // Save Search History
    await searchHistoryModel.create({
      searchText: salt,
    });

    // Find Medicines
    const medicines = await medicineModel.find({
    salt: new RegExp(`^${salt}$`, "i"),
    });

    // AI Recommendation Logic
    let recommendation = "";

    if (medicines.length > 0) {

      const cheapestMedicine = medicines.reduce((prev, current) =>
        prev.price < current.price ? prev : current
      );

      recommendation =
        `${cheapestMedicine.brandName} is recommended because it has the best price available.`;
    }

    res.json({
      success: true,
      medicines,
      recommendation,
    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: error.message,
    });

  }
};

export { addMedicine, getGenericMedicine };