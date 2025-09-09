import { playerModel } from "../models/player-model";
import { statisticsModel } from "../models/statististics-model";
import * as playerRepository from "../repositories/players-repository";
import * as httpResponse from "../utils/http-helper";

export const getPlayerService = async () => {

    const data =  await playerRepository.findAllPlayers();
    let response = null;

    if(data){
        response = await httpResponse.ok(data);
    } else {
        response = await httpResponse.noContent();
    }

    return response;
};

export const getPlayerByIdService = async (id: number) => {

    // pedir para o repositório os dados
    const data = await playerRepository.findPlayerById(id);
    let response = null;

    if (data) {
        response = httpResponse.ok(data);
    } else {
        response =httpResponse.noContent();
    }

    return response;
};

export const createPlayerService = async (player:playerModel) => {
    let response = null;

    // verifica se está vazio
    if (Object.keys(player).length !== 0){
        await playerRepository.insertPlayer(player);

        response = httpResponse.created();
    }else{
        response = httpResponse.badRequest();
    }
    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    await playerRepository.deleteOnePlayer(id);

    response = httpResponse.ok({message: "deleted"});
    return response;
}

export const updatePlayerService = async(id: number, statistics: statisticsModel) => {

};