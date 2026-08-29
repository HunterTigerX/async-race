import { type ICarsData, type IEngineParameters } from '../interfaces/interfaces';
import { localServer } from '../server';

export class StartStopEngine {
    async set(newId: number, status: 'started' | 'stopped'): Promise<IEngineParameters> {
        const getCarsParameters: ICarsData = {
            url: '/engine',
            method: 'PATCH',
            queryParametersRequred: ['_id', '_status'],
            successResponseCode: 200,
        };
        const options = {
            method: getCarsParameters.method,
        };
        const newUrl = new URL(`${localServer}${getCarsParameters.url}?id=${newId}&status=${status}`);

        try {
            const response = await fetch(newUrl, options);
            switch (response.status) {
                case 400: {
                    throw new Error(
                        `${response.status} BAD REQUEST. Wrong parameters: "id" should be any positive number, "status" should be "started", "stopped" or "drive"`
                    );
                }
                case 404: {
                    throw new Error(
                        `${response.status} NOT FOUND. Engine parameters for car with such id was not found in the garage. Have you tried to set engine status to "started" before?`
                    );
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
