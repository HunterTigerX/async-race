import { type ICarsData, type IEngineDriveStatus } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error400, error404, error429, error500 } from '../errors/errors';
import { ReturnElement } from '../classes/check-elements';

const checkElement = new ReturnElement();

export class SwitchEngineMode {
  async set(newId: number): Promise<IEngineDriveStatus> {
    const getCarsParams: ICarsData = {
      url: '/engine',
      method: 'PATCH',
      queryParamsRequred: ['_id', '_status'],
      successResponseCode: 200,
    };

    const options = {
      method: getCarsParams.method,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}?id=${newId}&status=drive`);

    return fetch(newUrl, options)
      .then(async response => {
        if (response.status !== getCarsParams.successResponseCode) {
          if (response.status === error400) {
            throw new Error(`${response.status} BAD REQUEST. Wrong parameters: "id" should be any positive number, "status" should be "started", "stopped" or "drive"`);
          } else if (response.status === error404) {
            throw new Error(`${response.status} NOT FOUND. Engine parameters for car with such id was not found in the garage. Have you tried to set engine status to "started" before?`);
          } else if (response.status === error429) {
            throw new Error(`${response.status} TOO MANY REQUESTS. Drive already in progress. You can"t run drive for the same car twice while it"s not stopped.`);
          } else if (response.status === error500) {
            const car = checkElement.returnCarByIdOrNewCar(`car-${newId}`);
            car.classList.add('broken');
            throw new Error(`${response.status} INTERNAL SERVER ERROR. Car with id ${newId} has been stopped suddenly. It"s engine was broken down.`);
          }
        } else if (response.status === getCarsParams.successResponseCode) {
          return response.json();
        }
      }).catch((error: Error) => {
        console.error(error.message);
      });
  }
}
