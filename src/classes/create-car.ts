import { type ICarsParameters, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';

export class CreateCar {
    async set(name: string, color: string): Promise<ICarsParameters[]> {
        const getCarsParameters: ICarsData = {
            url: '/garage',
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
            successResponseCode: 201,
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}`);
        const data = { name, color };
        const options = {
            method: getCarsParameters.method,
            headers: getCarsParameters.headers,
            body: JSON.stringify(data),
        };

        try {
            const response = await fetch(newUrl, options);
            if (response.status !== getCarsParameters.successResponseCode) {
                throw new Error(`Request failed with status ${response.status}`);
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
