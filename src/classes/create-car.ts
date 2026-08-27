import { type ICarsParams, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';

export class CreateCar {
  async set(name: string, color: string): Promise<ICarsParams[]> {
    const getCarsParams: ICarsData = {
      url: '/garage',
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      successResponseCode: 201,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}`);
    const data = { name, color };
    const options = {
      method: getCarsParams.method,
      headers: getCarsParams.headers,
      body: JSON.stringify(data),
    };

    return fetch(newUrl, options).then(async response => {
      if (response.status !== getCarsParams.successResponseCode) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    }).catch((error: Error) => {
      console.error(error.message);
    });
  }
}
