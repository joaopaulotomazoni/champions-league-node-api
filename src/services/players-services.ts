import { response } from "express"
import { PlayerModel } from "../models/player-model"
import * as PlayerRepository from "../repositories/players-repository"
import { badRequest, created, noContent, ok } from "../utils/http-helper"

const getPlayersListService = async () => {
  const data = await PlayerRepository.findAllPlayers()
  let response = null

  if(data){
    response = await ok(data)
  }else{
    response = noContent()
  }

  return response
}

const getPlayersByIdService = async (id: number) => {
  const data = await PlayerRepository.findPlayersById(id)
  let response = null

  if(data){
    response = await ok(data)
  }else{
    response = noContent()
  }

  return response
}

const createPlayerService = async (player: PlayerModel) => {
  let response = null

    if(player!==undefined){
      await PlayerRepository.insertPlayer(player)
      response = await created()
    }else{
      response = badRequest()
    }

  return response
}

const deletePlayerService = async (id: number) => {
  let response = null;
  const isDeleted = await PlayerRepository.deleteOnePlayer(id)

  if(isDeleted===true){
    response = await ok({message: "deleted"})
  }else{
    response = await badRequest()
  }
  return response
}

const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
  const data = await PlayerRepository.findAndModify(id, statistics)
  let response = null

  if(data!==undefined){
    response = await badRequest()
  }else{
    response = await ok(data)
  }
  return response;
}
export { getPlayersListService, getPlayersByIdService, createPlayerService, deletePlayerService, updatePlayerService }
