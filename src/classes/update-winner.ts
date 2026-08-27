import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';

export class UpdateWinner {
  async set(id: number, wins: number, time: number): Promise<IWinners> {
    const getCarsParams: ICarsData = {
      url: '/winners',
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      successResponseCode: 201,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}/${id}`);
    const data = { id, wins, time };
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
