import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error500 } from '../errors/errors';

export class CreateWinner {
  async set(id: number, wins: number, time: number): Promise<IWinners> {
    const getCarsParams: ICarsData = {
      url: '/winners',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      successResponseCode: 201,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}`);
    const data = { id, wins, time };
    const options = {
      method: getCarsParams.method,
      headers: getCarsParams.headers,
      body: JSON.stringify(data),
    };

    return fetch(newUrl, options).then(async response => {
      if (response.status !== getCarsParams.successResponseCode) {
        if (response.status === error500) {
          throw new Error(`${response.status} INTERNAL SERVER ERROR. Error: Insert failed, duplicate id`);
        }
      }
      return response.json();
    }).catch((error: Error) => {
      console.error(error.message);
    });
  }
}
