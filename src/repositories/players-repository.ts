import { PlayerModel } from "../models/player-model";

const database: PlayerModel[]= [
  {
    "id": 1,
    "name": "Vinícius Júnior",
    "club": "Real Madrid",
    "nationality": "Brazil",
    "position": "Forward",
    "statistics": {
      "overall": 89,
      "pace": 93,
      "shooting": 85,
      "passing": 87,
      "dribbling": 93,
      "defending": 50,
      "physical": 65
    }
  },
  {
    "id": 2,
    "name": "Kylian Mbappé",
    "club": "Real Madrid",
    "nationality": "France",
    "position": "Forward",
    "statistics": {
      "overall": 92,
      "pace": 97,
      "shooting": 90,
      "passing": 83,
      "dribbling": 92,
      "defending": 38,
      "physical": 76
    }
  },
  {
    "id": 3,
    "name": "Erling Haaland",
    "club": "Manchester City",
    "nationality": "Norway",
    "position": "Forward",
    "statistics": {
      "overall": 91,
      "pace": 89,
      "shooting": 94,
      "passing": 72,
      "dribbling": 80,
      "defending": 45,
      "physical": 88
    }
  },
  {
    "id": 4,
    "name": "Kevin De Bruyne",
    "club": "Manchester City",
    "nationality": "Belgium",
    "position": "Midfielder",
    "statistics": {
      "overall": 91,
      "pace": 74,
      "shooting": 86,
      "passing": 93,
      "dribbling": 88,
      "defending": 64,
      "physical": 77
    }
  },
  {
    "id": 5,
    "name": "Jude Bellingham",
    "club": "Real Madrid",
    "nationality": "England",
    "position": "Midfielder",
    "statistics": {
      "overall": 88,
      "pace": 82,
      "shooting": 80,
      "passing": 84,
      "dribbling": 86,
      "defending": 76,
      "physical": 82
    }
  },
  {
    "id": 6,
    "name": "Harry Kane",
    "club": "Bayern Munich",
    "nationality": "England",
    "position": "Forward",
    "statistics": {
      "overall": 90,
      "pace": 78,
      "shooting": 93,
      "passing": 84,
      "dribbling": 83,
      "defending": 47,
      "physical": 84
    }
  },
  {
    "id": 7,
    "name": "Lautaro Martínez",
    "club": "Inter Milan",
    "nationality": "Argentina",
    "position": "Forward",
    "statistics": {
      "overall": 87,
      "pace": 85,
      "shooting": 87,
      "passing": 76,
      "dribbling": 85,
      "defending": 55,
      "physical": 80
    }
  },
  {
    "id": 8,
    "name": "Mohamed Salah",
    "club": "Liverpool",
    "nationality": "Egypt",
    "position": "Forward",
    "statistics": {
      "overall": 89,
      "pace": 90,
      "shooting": 88,
      "passing": 80,
      "dribbling": 90,
      "defending": 45,
      "physical": 75
    }
  },
  {
    "id": 9,
    "name": "Rodri",
    "club": "Manchester City",
    "nationality": "Spain",
    "position": "Midfielder",
    "statistics": {
      "overall": 89,
      "pace": 70,
      "shooting": 77,
      "passing": 87,
      "dribbling": 81,
      "defending": 85,
      "physical": 84
    }
  },
  {
    "id": 10,
    "name": "Rafael Leão",
    "club": "AC Milan",
    "nationality": "Portugal",
    "position": "Forward",
    "statistics": {
      "overall": 86,
      "pace": 94,
      "shooting": 82,
      "passing": 78,
      "dribbling": 89,
      "defending": 42,
      "physical": 76
    }
  }
]

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database
}

export const findPlayersById = async (id: number): Promise<PlayerModel | undefined > => {
  return database.find((player) => player.id===id);
}

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player)//adiciona o player no final do vetor database
}

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex(player => player.id ===id)

  if(index!==-1){
    database.splice(index,1)
    return true
  }
  return false
}

export const findAndModify = async (id: number, statistics: StatisticsModel): Promise<PlayerModel> => {
  const index = database.findIndex(player => player.id ===id)

  if(index!==-1){
    database[index].statistics = statistics
  }

  return database[index]  
} 

