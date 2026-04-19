import mongoose, { Schema }  from "mongoose";

const CarSchema = new Schema({
  name : {
    type: String,
    required: true,
  
  },
  model: {
    type: String,
    required: true
  },
  ownerName: {
    type: String,
    required: true
  },
  clientId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
})

const Car = mongoose.models.Car || mongoose.model("Car", CarSchema);
export default Car;