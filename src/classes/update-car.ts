import { type ICarsParameters, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';

export class UpdateCar {
    async set(id: number, name: string, color: string): Promise<ICarsParameters[]> {
        const getCarsParameters: ICarsData = {
            url: '/garage',
            method: 'PUT',
            successResponseCode: 200,
            headers: { 'Content-Type': 'application/json' },
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${id}`);
        const data = { name, color };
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
