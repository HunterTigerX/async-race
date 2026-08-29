import { type ICarsData, type IEngineDriveStatus } from '../interfaces/interfaces';
import { localServer } from '../server';
import { ReturnElement } from '../classes/check-elements';

const checkElement = new ReturnElement();
const getCarsParameters: ICarsData = {
    url: '/engine',
    method: 'PATCH',
    queryParametersRequred: ['_id', '_status'],
    successResponseCode: 200,
};
const options = {
    method: getCarsParameters.method,
};

export class SwitchEngineMode {
    async set(newId: number): Promise<IEngineDriveStatus> {
        const newUrl = new URL(`${localServer}${getCarsParameters.url}?id=${newId}&status=drive`);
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
                case 429: {
                    throw new Error(
                        `${response.status} TOO MANY REQUESTS. Drive already in progress. You can"t run drive for the same car twice while it"s not stopped.`
                    );
                }
                case 500: {
                    const car = checkElement.returnCarByIdOrNewCar(`.car-${newId}`);
                    car.classList.add('broken');
                    throw new Error(
                        `${response.status} INTERNAL SERVER ERROR. Car with id ${newId} has been stopped suddenly. It"s engine was broken down.`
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
