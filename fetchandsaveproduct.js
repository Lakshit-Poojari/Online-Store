import fs from "fs";

const API_URL = "https://dummyjson.com/products";

async function saveProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    // Extract only products array
    const products = data.products;

    // Save as JSON file
    fs.writeFileSync(
      "data.json",
      JSON.stringify(products, null, 2),
      "utf-8"
    );

    console.log("✅ data.json created successfully");
  } catch (error) {
    console.error("❌ Error saving data:", error);
  }
}

saveProducts();

