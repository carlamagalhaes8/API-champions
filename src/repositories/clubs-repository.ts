import { clubModel } from "../models/club-model";

const database = [
        {
            id: 1,
            name: "Real Madrid"
        }
    ];

export const findAllClubs = async (): Promise<clubModel[]> => {
    return database;
}