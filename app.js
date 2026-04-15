import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import Album from './models/album.js';

dotenv.config(); // Load environment variables from .env file

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies


//Connect to the database
try{
    await mongoose.connect(process.env.CONNECTION_URL);
    console.log("DATABASE CONNECTED");
} catch (err) {
    console.error("ERROR CONNECTING TO DATABASE", err.message);
}

//Routes definition
app.get('/api/albums', async (req, res) => {
    try{
        const albums = await Album.find(); // Find all albums in the database
        res.json(albums); // Send the albums as a JSON response

    } catch (err) {
        res.status(500).json({message: err.message}); // Send an error response if there was an error
    }
});

app.get('/api/albums/:id', async (req, res) => {
    try{
        const album = await Album.findById(req.params.id); // Find the album by its ID
        if (!album) {
            return res.status(404).json({message: "Album not found"}); // Send an error response if the album was not found
        }
        res.json(album); // Send the album as a JSON response
    } catch (err) {
        res.status(500).json({message: err.message}); // Send an error response if there was an error
    }
});

app.post("/api/albums", async (req, res) => {
    const { title, artist, year} = req.body; // Get the title, artist, and year from the request body
    try {
        if (!title || !artist || !year) {
            return res.status(400).json({message: "Title, artist or year is missing"}); // Send an error response if any of the fields are missing
        }
        const newAlbum = new Album({ title, artist,year});// Create a new album using the Album model and the data from the request body
        const saved = await newAlbum.save(); // Save the new album to the database
        res.status(201).json(saved); // Send the saved album as a JSON response with a 201 status code
    } catch (err) {
        res.status(500).json({message: err.message});// Send an error response if there was an error
    }
});

app.delete("/api/albums/:id", async (req, res) => {
    try {
        const deleted = await Album.findByIdAndDelete(req.params.id);// Find the album by its ID and delete it from the database
        if (!deleted) {
            return res.status(404).json({message: "Album not found"}); // Send an error response if the album was not found
        }
        res.json({message: "Album deleted successfully!"});
    } catch (err) {
        res.status(500).json({message: err.message}); // Send an error response if there was an error
    }   
});

app.get("/", (req, res) => {
    try{
        res.sendFile(path.resolve("index.html")); // Send the index.html file as a response
    } catch (err) {
        res.status(500).json({message: err.message}); 
    }
});

app.put("/api/albums/:id", async (req, res) => {
    try {

        const { title, artist, year} = req.body;
            if (!title || !artist || !year) {
                return res.status(400).json({message: "Missing fields"}); // Send an error response if any of the fields are missing
            }
            
        const updatedAlbum = await Album.findByIdAndUpdate(
            req.params.id, // the id of the album to update
            {title, artist, year}, // the new data for the album
            { new: true, runValidators: true} // return the updated album in the response
            
        );

        if (!updatedAlbum) {
            return res.status(404).json({message: "Album not found"}); // Send an error response if the album was not found
        }
        res.json(updatedAlbum); // Send the updated album as a JSON response
    } catch (err) {
        res.status(500).json({message: err.message}); // Send an error response if there was an error
    }
});


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
