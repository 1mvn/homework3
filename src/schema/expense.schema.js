import { model, Schema } from "mongoose";

const expenseSchema = new Schema({
  amount: Number,
  category: String,
  date: String,       
  description: String
}, {
    versionKey: false,
    timestamps: true
});

export default model("Expense", expenseSchema);