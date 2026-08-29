import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';
import { CreateWinner } from './create-winner';

const createNewWinner = new CreateWinner();
export class GetWinner {
    async get(id: number, time?: number): Promise<IWinners> {
        const getCarsParameters: ICarsData = {
            url: '/winners',
            method: 'GET',
            successResponseCode: 200,
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${id}`);

        try {
            const response = await fetch(newUrl);
            if (response.status !== getCarsParameters.successResponseCode && response.status === error404) {
                const wins = 1;
                if (time !== undefined) {
                    try {} catch (error) {
                        if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
                        throw error;
                    }

                    try {
                        await createNewWinner.set(id, wins, time);
                        throw new Error(`${response.status} NOT FOUND`);
                    } catch (error) {
                        if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
                        throw error;
                    }
                }
            }
            return response.json();
        } catch (error) {
            if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
            throw error;
        }
    }
}
