import { type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';

export class DeleteWinner {
  async delete(id: number): Promise<void> {
    const getCarsParams: ICarsData = {
      url: '/winners',
      method: 'DELETE',
      urlParamsRequired: 'id',
      successResponseCode: 200,
      errorResponseCode: 404,
    };

    const newUrl = new URL(`${localServer}${getCarsParams.url}/${id}`);
    const options = {
      method: getCarsParams.method,
    };

    fetch(newUrl, options)
      .then(response => {
        if (response.status === error404) {
          throw new Error(`${response.status} NOT FOUND`);
        }
      })
      .catch((error: Error) => {
        console.error(error.message);
      });
  }
}
