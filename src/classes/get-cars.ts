import { type ICarsParams, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
import { error404 } from '../errors/errors';

export class GetCars {
  async get(page?: number, limit?: number): Promise<ICarsParams[]> {
    const getCarsParams: ICarsData = {
      url: '/garage',
      method: 'GET',
      queryParamsOptional: ['_page', '_limit'],
      successResponseCode: 200,
      successResponseHeaders: { 'X-Total-Count': '4' },
      headers: { 'Content-Type': 'application/json' },
    };

    const newUrl = new URL(`${localServer}${getCarsParams.url}`);
    const paramsArray = [page, limit];
    const options = {
      headers: getCarsParams.headers,
    };
    let paramsArrayName: string[];
    if (getCarsParams.queryParamsOptional !== undefined) {
      paramsArrayName = getCarsParams.queryParamsOptional;
    }
    if (paramsArray.length > 0) {
      paramsArray.map((pageNumber: number | undefined, index: number) => {
        if (pageNumber !== undefined) {
          newUrl.searchParams.append(paramsArrayName[index], String(pageNumber));
        }
        return pageNumber;
      });
    }

    return fetch(newUrl, options)
      .then(async response => {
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
