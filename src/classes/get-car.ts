import { type ICarsParameters, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';

export class GetCar {
    async get(newCarId: number): Promise<ICarsParameters> {
        const getCarsParameters: ICarsData = {
            url: '/garage',
            method: 'GET',
            urlParametersRequired: 'id',
            successResponseCode: 200,
            successResponseHeaders: { 'X-Total-Count': '4' },
            errorResponseCode: 404,
        };

        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${newCarId}`);

        try {
            const response = await fetch(newUrl);
            if (response.status === getCarsParameters.successResponseCode) {
              return response.json();
            }
            throw new Error(`Request failed with status ${response.status}`);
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
