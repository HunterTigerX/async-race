import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';

export class UpdateWinner {
    async set(id: number, wins: number, time: number): Promise<IWinners> {
        const getCarsParameters: ICarsData = {
            url: '/winners',
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            successResponseCode: 201,
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${id}`);
        const data = { id, wins, time };
        const options = {
            method: getCarsParameters.method,
            headers: getCarsParameters.headers,
            body: JSON.stringify(data),
        };

        try {
            const response = await fetch(newUrl, options);

            if (response.status !== getCarsParameters.successResponseCode) {
                if (response.status === error404) {
                    throw new Error(`${response.status} NOT FOUND`);
                }
                return await response.json();
            }

            return await response.json();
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
