import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,

  },
  password: {
    type: String,
    required: true,
  },
  profileImage: { 
    type: String, 
    default: ""
  },    
  role: {
    type: String,
    enum: ["client", "worker", "admin"], // restrict allowed values
    default: "client",
  },

}, { timestamps: true}
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;