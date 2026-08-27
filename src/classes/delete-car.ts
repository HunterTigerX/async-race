import { type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';
import { fillCars } from '../build-page/fill-garage-with-cars';
import { DeleteWinner } from './delete-winner';
import { GetWinners } from './get-winners';

const deleteWinnerFromDB = new DeleteWinner();
const listOfWinners = new GetWinners();

export class DeleteCar {
  async delete(deleteCarId: number): Promise<void> {
    const getCarsParams: ICarsData = {
      url: '/garage',
      method: 'DELETE',
      urlParamsRequired: 'id',
      successResponseCode: 200,
      successResponseHeaders: { },
      errorResponseCode: 404,
    };

    const newUrl = new URL(`${localServer}${getCarsParams.url}/${deleteCarId}`);
    const options = {
      method: getCarsParams.method,
    };

    fetch(newUrl, options)
      .then(response => {
        if (response.status !== getCarsParams.successResponseCode) {
          if (response.status === error404) {
            throw new Error(`${response.status} NOT FOUND`);
          }
        }
        void fillCars();
        void listOfWinners.get().then((WinnersListData) => {
          WinnersListData.forEach((carToCheck) => {
            if (deleteCarId === carToCheck.id) {
              void deleteWinnerFromDB.delete(deleteCarId);
            }
          });
        });
      })
      .catch((error: Error) => {
        console.error(error.message);
      });
  }
}
