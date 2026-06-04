// import mongoose from "mongoose";

// const contactSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   phone: String,
//   service: String,
//   message: String,
//   createdAt: { type: Date, default: Date.now },
// });

// export default mongoose.model("Contact", contactSchema);

import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  service: String,
  travelMonth: String,        // "Which month to travel" — replaces message
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Contact", contactSchema);