import express from "express"
import cors from 'cors'
import 'dotenv/config'
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import doctorRouter from "./routes/doctorRoute.js"
import adminRouter from "./routes/adminRoute.js"
import medicineRouter from "./routes/medicineRoute.js";
import prescriptionRouter from "./routes/prescriptionRoute.js";
import labTestRouter from "./routes/labTestRoute.js";
import path from "path";

const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

app.use(express.json())
app.use(cors())


app.use("/api/user", userRouter)
app.use("/api/admin", adminRouter)
app.use("/api/doctor", doctorRouter)

app.get("/", (req, res) => {
  res.send("API Working")
});

app.listen(port, () => console.log(`Server started on PORT:${port}`))

app.use("/api/medicine", medicineRouter);

app.use("/api/prescriptions", prescriptionRouter);

app.use(
  "/api/labtests",
  labTestRouter
);

app.use(
  "/uploads",
  express.static("uploads")
);