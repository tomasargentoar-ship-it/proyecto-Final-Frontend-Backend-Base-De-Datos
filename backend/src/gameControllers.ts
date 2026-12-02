import { Request, Response } from "express";
import { sendResponse } from "./response";
import { GameModel } from "./gameModel";

export const postGame = async (req: Request, res: Response) => {

    try{

        const game =await GameModel.create(req.body);

        sendResponse(res,201,true,"Game is created",game);
    
    }

    catch(error){

        sendResponse(res,400,false,"Error creating game",null)

    }
}

export const postAllGames = async (req: Request, res: Response) => {

    try{

        const games =await GameModel.insertMany(req.body);

        sendResponse(res,201,true,"Games are created",games);

    }

    catch(error){

        sendResponse(res,400,false,"Error creating games",null);

    }

}

export const  getAllGames = async (req: Request, res: Response) => {

    try{

        const games = await GameModel.find();

        sendResponse(res,302,true,"Games are retrieved",games);

    }

    catch(error){
        
        sendResponse(res,404,false,"Error retrieving games",null);

    }

}

export const putGame = async (req: Request, res: Response) => {

    try{

        const game =await GameModel.findByIdAndUpdate(req.params.id,req.body);

        sendResponse(res,202,true,"Game is updated",game);

    }

    catch(error){
        
        sendResponse(res,404,false,"Error updating game",null);

    }

}

export const deleteGame = async (req: Request, res: Response) => {

    try{

        const game =await GameModel.findByIdAndDelete(req.params.id);

        sendResponse(res,204,true,"Game is deleted",game);

    }

    catch(error){

        sendResponse(res,404,false,"Error deleting game",null);
        
    }

}