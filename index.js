const { initializeDatabase } = require("./db/db.connect");
const express = require("express");
const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
};
const app = express();
app.use(cors(corsOptions));
app.use(express.json());

const Hotel = require("./models/hotel.model");

initializeDatabase();

// TO ADD NEW HOTEL

async function addNewHotel(newHotel) {
  try {
    const hotel = new Hotel(newHotel);
    const savedHotel = await hotel.save();
    return savedHotel;
  } catch (error) {
    console.log(error);
  }
}

app.post("/hotels", async (req, res) => {
  try {
    const hotel = await addNewHotel(req.body);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ message: "Failed to add hotel." });
    }
  } catch (error) {
    res.status(501).json({ error: "Failed to add Hotel!" });
  }
});

// TO READ ALL HOTELS

async function readAllHotel() {
  try {
    const allHotels = await Hotel.find();
    return allHotels;
  } catch (error) {
    console.log(error);
  }
}

app.get("/hotels", async (req, res) => {
  try {
    const allHotels = await readAllHotel();
    if (allHotels) {
      res.json(allHotels);
    } else {
      res.status(404).json({ message: "Failed to fetch all hotels." });
    }
  } catch (error) {
    res.status(501).json({ error: "Failed to fetch hotels!" });
  }
});

// to delete hotel

async function deleteHotel(hotelId) {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(hotelId);
    return deletedHotel;
  } catch (error) {
    console.log(error);
  }
}

app.delete("/hotels/:hotelId", async (req, res) => {
  try {
    const deletedHotel = await deleteHotel(req.params.hotelId);
    if (deletedHotel) {
      res.json(deletedHotel);
    } else {
      res.status(404).json({ message: "Failed to delete hotel!" });
    }
  } catch (error) {
    res.status(501).json({ error: "Failed to delete hotel." });
  }
});

PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
