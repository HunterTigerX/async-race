import { type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { DeleteWinner } from './delete-winner';
import { GetWinners } from './get-winners';

const deleteWinnerFromDB = new DeleteWinner();
const listOfWinners = new GetWinners();

export class DeleteCar {
    async delete(deleteCarId: number): Promise<void> {
        const getCarsParameters: ICarsData = {
            url: '/garage',
            method: 'DELETE',
            urlParametersRequired: 'id',
            successResponseCode: 200,
            successResponseHeaders: {},
            errorResponseCode: 404,
        };

        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${deleteCarId}`);
        const options = {
            method: getCarsParameters.method,
        };

        try {
            const response = await fetch(newUrl, options);
            if (response.status !== getCarsParameters.successResponseCode && response.status === error404) {
                throw new Error(`${response.status} NOT FOUND`);
            }
            void fillCars();
            void listOfWinners.get().then((WinnersListData) => {
                for (const carToCheck of WinnersListData) {
                    if (deleteCarId === carToCheck.id) {
                        void deleteWinnerFromDB.delete(deleteCarId);
                    }
                }
            });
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
