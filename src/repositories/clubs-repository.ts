import { ClubModel } from "../models/club-model";
import fs from "fs/promises"


export const findAllClubs = async (): Promise<ClubModel[]> =>{
  const data = await fs.readFile("./src/data/clubs.json", "utf-8")//pega o arquivo
  const clubs: ClubModel[] = JSON.parse(data)//converte para JSON
  return clubs;
}