import mongoose, { Schema, model } from "mongoose";

interface Game {
    
  title: string;

  genre: string;

  price: number;

  releaseDate: Date;

};

const gameSchema = new Schema<Game>({

    title:{type: String,required:true},

    genre:{type: String,required:true},

    price:{type: Number,required:true},

    releaseDate:{type: Date,required:true}

});

export const GameModel = model<Game>("Game",gameSchema);