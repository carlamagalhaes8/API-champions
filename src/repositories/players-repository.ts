import { playerModel } from "../models/player-model";
import { statisticsModel } from "../models/statististics-model";

const database: playerModel[] = [
    {
  id: 1,
  name: "Cristiano Ronaldo",
  club: "Al Nassr",
  nationality: "Portugal",
  position: "Forward",
  statistics: {
    Overall: 91,
    Pace: 87,
    Shooting: 93,
    Passing: 82,
    Dribbling: 88,
    Defending: 35,
    Physical: 77,
  },
},
{
  id: 2,
  name: "Kevin De Bruyne",
  club: "Manchester City",
  nationality: "Belgium",
  position: "Midfielder",
  statistics: {
    Overall: 91,
    Pace: 74,
    Shooting: 86,
    Passing: 93,
    Dribbling: 88,
    Defending: 64,
    Physical: 78,
  },
},
{
  id: 3,
  name: "Kylian Mbappé",
  club: "Paris Saint-Germain",
  nationality: "France",
  position: "Forward",
  statistics: {
    Overall: 92,
    Pace: 97,
    Shooting: 89,
    Passing: 80,
    Dribbling: 92,
    Defending: 36,
    Physical: 77,
  },
},
{
  id: 4,
  name: "Virgil van Dijk",
  club: "Liverpool",
  nationality: "Netherlands",
  position: "Defender",
  statistics: {
    Overall: 90,
    Pace: 76,
    Shooting: 60,
    Passing: 71,
    Dribbling: 72,
    Defending: 91,
    Physical: 86,
  },
},
{
  id: 5,
  name: "Neymar Jr",
  club: "Paris Saint-Germain",
  nationality: "Brazil",
  position: "Forward",
  statistics: {
    Overall: 91,
    Pace: 91,
    Shooting: 85,
    Passing: 86,
    Dribbling: 94,
    Defending: 37,
    Physical: 62,
  },
},
];

export const findAllPlayers = async (): Promise<playerModel[]> => {
    return database;
}

export const findPlayerById = async (
    id:number
): Promise<playerModel | undefined> => {
    return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: playerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async(id:number) => {
  const index = database.findIndex((p) => p.id);

  if(index !== -1){
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (id:number, statistics: statisticsModel): Promise<playerModel> => {

  // find player
  const playerIndex = database.findIndex(player => player.id === id);

  if(playerIndex !== -1){
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};