import createApp from "../app"
import { Request, Response } from "express";
import {getPlayersListService, getPlayersByIdService, createPlayerService, deletePlayerService, updatePlayerService} from "../services/players-services"

  export const getPlayers = async (req: Request, res: Response)=>{
    const httpResponse = await getPlayersListService()

    res.status(httpResponse.statusCode).json(httpResponse.body)
  }

  export const getPlayersById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id) //pega o parametro vindo pela rota

    const httpResponse = await getPlayersByIdService(id)

    res.status(httpResponse.statusCode).json(httpResponse.body)
  }

  export const postPlayer = async (req: Request, res: Response)=> {
    const bodyValue = req.body
    
    const httpResponse = await createPlayerService(bodyValue)

    if(httpResponse && typeof httpResponse !== 'function'){
      res.status(httpResponse.statusCode).json(httpResponse.body)
    }
  }

  export const deletePlayer = async (req: Request, res: Response) => {
    const id=parseInt(req.params.id)

    const httpResponse = await deletePlayerService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body)
  }

  export const updatePlayer = async (req: Request, res: Response) => {
    const id=parseInt(req.params.id)
    const bodyValue: StatisticsModel= req.body
    const httpResponse = await updatePlayerService(id, bodyValue);
  } 
