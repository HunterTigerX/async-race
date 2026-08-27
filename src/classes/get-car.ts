import { type ICarsParams, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';

export class GetCar {
  async get(newCarId: number): Promise<ICarsParams> {
    const getCarsParams: ICarsData = {
      url: '/garage',
      method: 'GET',
      urlParamsRequired: 'id',
      successResponseCode: 200,
      successResponseHeaders: { 'X-Total-Count': '4' },
      errorResponseCode: 404,
    };

    const newUrl = new URL(`${localServer}${getCarsParams.url}/${newCarId}`);

    return fetch(newUrl)
      .then(async response => {
        if (response.status !== getCarsParams.successResponseCode) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      }).catch((error: Error) => {
        console.error(error.message);
      });
  }
}
