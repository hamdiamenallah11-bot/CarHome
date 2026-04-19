import mongoose , { Schema } from "mongoose";

const TaskSchema = new Schema({
  carId: { 
    type: Schema.Types.ObjectId,
    ref: "Car",
    required: true,
  },
  clientId: { 
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  workerId: { 
    type: Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  whatToDo: {
    type: String,
    required: true,
    enum: ["maintenance", "repair", "inspection", "other"]
  },
  whenToDoTo: {
    type: Date,
    required: true
  },
  whenToDoToTime: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(v),
      message: "whenToDoToTime must be a string in HH:mm format",
    },
  },
  description: {
    type: String,
    required: false
  },
  onDoing: {
    type: Boolean,
    default: false,
    required: false
  },
  completed: {
    type: Boolean,
    default: false,
    required: false
  }
}, { timestamps: true}
);

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);