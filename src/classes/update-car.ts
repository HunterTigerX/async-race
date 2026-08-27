import { type ICarsParams, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';

export class UpdateCar {
  async set(id: number, name: string, color: string): Promise<ICarsParams[]> {
    const getCarsParams: ICarsData = {
      url: '/garage',
      method: 'PUT',
      successResponseCode: 200,
      headers: { 'Content-Type': 'application/json' },
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}/${id}`);
    const data = { name, color };
    const options = {
      method: getCarsParams.method,
      headers: getCarsParams.headers,
      body: JSON.stringify(data),
    };

    return fetch(newUrl, options).then(async response => {
      if (response.status !== getCarsParams.successResponseCode) {
        if (response.status === error404) {
          throw new Error(`${response.status} NOT FOUND`);
        }
      }
      return response.json();
    }).catch((error: Error) => {
      console.error(error.message);
    });
  }
}
