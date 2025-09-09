import { playerModel } from "../models/player-model";

const database: playerModel[] = [
    {id: 1, name: "Messi"},
    {id: 2, name: "Ronaldo"}
];

export const findAllPlayers = async (): Promise<playerModel[]> => {
    return database;
}

export const findPlayerById = async (
    id:number
): Promise<playerModel | undefined> => {
    return database.find((player) => player.id === id);
};