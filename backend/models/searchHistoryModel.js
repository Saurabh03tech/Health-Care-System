import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema({
  searchText: String,
  searchedAt: {
    type: Date,
    default: Date.now,
  },
});

const searchHistoryModel =
  mongoose.models.searchhistory ||
  mongoose.model("searchhistory", searchHistorySchema);

export default searchHistoryModel;