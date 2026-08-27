import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';
import { CreateWinner } from './create-winner';

const createNewWinner = new CreateWinner();
export class GetWinner {
  async get(id: number, time?: number): Promise<IWinners> {
    const getCarsParams: ICarsData = {
      url: '/winners',
      method: 'GET',
      successResponseCode: 200,
    };
    const newUrl = new URL(`${localServer}${getCarsParams.url}/${id}`);

    return fetch(newUrl).then(async response => {
      if (response.status !== getCarsParams.successResponseCode) {
        if (response.status === error404) {
          const wins = 1;
          if (time !== undefined) {
            createNewWinner.set(id, wins, time).then(() => {
              throw new Error(`${response.status} NOT FOUND`);
            }).catch((error: Error) => {
              console.error(error.message);
            });
          }
        }
      }
      return response.json();
    }).catch((error: Error) => {
      console.error(error.message);
    });
  }
}
