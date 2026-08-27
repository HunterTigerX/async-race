import { type ICarsData, type IEngineParams } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error400, error404 } from '../errors/errors';

export class StartStopEngine {
  async set(newId: number, status: 'started' | 'stopped'): Promise<IEngineParams> {
    const getCarsParams: ICarsData = {
      url: '/engine',
      method: 'PATCH',
      queryParamsRequred: ['_id', '_status'],
      successResponseCode: 200,
    };
    const options = {
      method: getCarsParams.method,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}?id=${newId}&status=${status}`);

    return fetch(newUrl, options)
      .then(async response => {
        if (response.status !== getCarsParams.successResponseCode) {
          if (response.status === error400) {
            throw new Error(`${response.status} BAD REQUEST. Wrong parameters: "id" should be any positive number, "status" should be "started", "stopped" or "drive"`);
          } else if (response.status === error404) {
            throw new Error(`${response.status} NOT FOUND. Car with such id was not found in the garage.`);
          }
        } else if (response.status === getCarsParams.successResponseCode) {
          return response.json();
        }
      }).catch((error: Error) => {
        console.error(error.message);
      });
  }
}
