import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../index';
export class GetWinners {
  async get(page?: number, limit?: number, sort?: string, order?: string): Promise<IWinners[]> {
    const getCarsParams: ICarsData = {
      url: '/winners',
      method: 'GET',
      queryParamsOptional: ['_page', '_limit', '_sort', '_order'],
      successResponseCode: 200,
      successResponseHeaders: { 'X-Total-Count': '4' },
    };
    // If _limit param is passed api returns a header X-Total-Count that countains total number of records.
    const newUrl = new URL(`${localServer}${getCarsParams.url}`);
    const paramsArrayValue = [page, limit, sort, order];
    const sortArray = ['id', 'wins', 'time'];
    const orderArray = ['ASC', 'DESC'];
    let paramsArrayName: string[];
    if (getCarsParams.queryParamsOptional !== undefined) {
      paramsArrayName = getCarsParams.queryParamsOptional;
    }
    if (paramsArrayValue.length > 0) {
      paramsArrayValue.map((parameter, index: number) => {
        if (parameter !== undefined) {
          if (typeof parameter === 'number') {
            newUrl.searchParams.append(paramsArrayName[index], String(parameter));
          } else {
            if (sortArray.includes(parameter)) {
              newUrl.searchParams.append(paramsArrayName[2], parameter);
            } else if (orderArray.includes(parameter)) {
              newUrl.searchParams.append(paramsArrayName[3], parameter);
            }
          }
        }
        return parameter;
      });
    }

    return fetch(newUrl)
      .then(async response => {
        if (response.status === getCarsParams.successResponseCode) {
          return response.json();
        }
      }).catch((error: Error) => {
        console.error(error.message);
      });
  }
}
