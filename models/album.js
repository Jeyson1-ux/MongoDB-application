import mongoose from "mongoose";
const albumSchema = new mongoose.Schema({ // create a schema for the album model
    title: {
        type: String,
        required: true
    },
    artist: { // the artist of the album
        type: String,
        required: true //required = true means that this field is required when creating a new album
    },
    year: {
        type: Number,
        required: true // the year the album was released
    }

});



export default mongoose.model("Album", albumSchema);// export the album model so that it can be used in other parts of the application
//model = Talk to the database and create a new collection called albums, 
// and use the albumSchema to define the structure of the documents in that collection.