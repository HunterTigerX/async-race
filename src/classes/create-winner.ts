import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error500 } from '../errors/errors';

export class CreateWinner {
    async set(id: number, wins: number, time: number): Promise<IWinners> {
        const getCarsParameters: ICarsData = {
            url: '/winners',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            successResponseCode: 201,
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}`);
        const data = { id, wins, time };
        const options = {
            method: getCarsParameters.method,
            headers: getCarsParameters.headers,
            body: JSON.stringify(data),
        };

        try {
            const response = await fetch(newUrl, options);
            if (response.status !== getCarsParameters.successResponseCode && response.status === error500) {
                throw new Error(`${response.status} INTERNAL SERVER ERROR. Error: Insert failed, duplicate id`);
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
