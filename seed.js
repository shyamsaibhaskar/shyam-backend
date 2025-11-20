import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import Doctor from "./models/Doctor.js";
import Lab from "./models/Lab.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🌱 MongoDB connected for seeding"))
  .catch(err => console.error(err));

// ---------- PRODUCTS ----------
const brands = ["Cipla", "Sun Pharma", "Dr. Reddy’s", "Himalaya", "Zydus", "Apollo", "Alkem", "Mankind", "Glenmark", "Abbott"];
const productNames = [
  "Paracetamol 500mg", "Amoxicillin 250mg", "Vitamin C", "Ibuprofen 400mg", "Azithromycin 500mg",
  "Cetirizine", "Pantoprazole", "Dolo 650", "Metformin", "Calcium Tablets", "Cough Syrup",
  "Pain Balm", "Loratadine", "Digene", "ORS Sachet", "Multivitamin", "Iron Syrup",
  "Zinc Tablets", "Chyawanprash", "Thyroxine", "Antacid Gel", "Glucose D", "Glucometer Strips",
  "Insulin Pen", "Bandages", "Antiseptic Cream", "Moov Spray", "Volini Gel", "Hand Sanitizer",
  "Thermometer", "BP Monitor", "Steam Inhaler", "Energy Drink", "Protein Powder", "Whey Protein",
  "Diabetes Care Pack", "Liver Care Syrup", "Cough Lozenges", "Digestive Enzyme Syrup", "Pain Relief Oil",
  "Vitamin D3", "Omega 3 Capsules", "Eye Drops", "Nasal Spray", "Allergy Relief Tablets",
  "Heart Care Tablets", "Hair Fall Control", "Skin Care Cream", "Muscle Relaxant", "Gastric Relief"
];

const products = productNames.map((name, i) => ({
  name,
  price: Math.floor(Math.random() * 500) + 50,
  brand: brands[i % brands.length],
  image: `https://source.unsplash.com/200x200/?medicine,health,product,${i}`
}));

// ---------- DOCTORS ----------
const specs = ["Cardiologist", "Dermatologist", "Pediatrician", "Orthopedic", "ENT Specialist", "Neurologist", "Dentist", "Psychiatrist", "General Physician", "Ophthalmologist"];
const doctorFirstNames = ["Asha", "Kiran", "Meena", "Rajesh", "Praveen", "Anjali", "Suresh", "Divya", "Rohit", "Sneha"];
const doctorLastNames = ["Reddy", "Kumar", "Patel", "Sharma", "Nair", "Gupta", "Iyer", "Bose", "Das", "Singh"];

const doctors = Array.from({ length: 50 }).map((_, i) => ({
  name: `Dr. ${doctorFirstNames[i % 10]} ${doctorLastNames[i % 10]}`,
  spec: specs[i % specs.length],
  rating: (Math.random() * (5 - 4.2) + 4.2).toFixed(1),
  fee: Math.floor(Math.random() * 500) + 300,
  image: `https://source.unsplash.com/200x200/?doctor,${specs[i % specs.length].toLowerCase()},${i}`
}));

// ---------- LABS ----------
const labNames = ["Apollo Diagnostics", "Dr. Lal PathLabs", "Thyrocare", "SRL Diagnostics", "Vijaya Labs", "Medall Labs", "PathCare", "Redcliffe Labs", "Healthians", "Max Labs"];
const testTypes = ["Full Body Checkup", "Blood Sugar Test", "Liver Function Test", "Thyroid Profile", "Diabetes Panel", "Heart Screening", "Vitamin D Test", "Kidney Function Test", "Covid Antibody", "CBC Test"];

const labs = Array.from({ length: 50 }).map((_, i) => ({
  name: `${labNames[i % labNames.length]} Center ${i + 1}`,
  price: Math.floor(Math.random() * 2000) + 500,
  specialty: testTypes[i % testTypes.length],
  image: `https://source.unsplash.com/200x200/?laboratory,medical,${i}`
}));

// ---------- SEED FUNCTION ----------
async function seed() {
  try {
    await Product.deleteMany();
    await Doctor.deleteMany();
    await Lab.deleteMany();

    await Product.insertMany(products);
    await Doctor.insertMany(doctors);
    await Lab.insertMany(labs);

    console.log("✅ Inserted 50+ products, doctors, and labs (with images) successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();

