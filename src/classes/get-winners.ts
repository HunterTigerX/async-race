import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
export class GetWinners {
    async get(page?: number, limit?: number, sort?: string, order?: string): Promise<IWinners[]> {
        const getCarsParameters: ICarsData = {
            url: '/winners',
            method: 'GET',
            queryParametersOptional: ['_page', '_limit', '_sort', '_order'],
            successResponseCode: 200,
            successResponseHeaders: { 'X-Total-Count': '4' },
        };

        // If _limit param is passed api returns a header X-Total-Count that countains total number of records.
        const newUrl = new URL(`${localServer}${getCarsParameters.url}`);
        const ParametersArrayValue = [page, limit, sort, order];
        const sortArray = new Set(['id', 'wins', 'time']);
        const orderArray = new Set(['ASC', 'DESC']);
        let ParametersArrayName: string[] = [];

        getCarsParameters.queryParametersOptional === undefined ? ParametersArrayName = [] : ParametersArrayName = getCarsParameters.queryParametersOptional;

        if (ParametersArrayValue.length > 0) {
            for (const [index, parameter] of ParametersArrayValue.entries()) {
                if (parameter !== undefined) {
                    if (typeof parameter === 'number') {
                        newUrl.searchParams.append(ParametersArrayName[index], String(parameter));
                    } else {
                        if (sortArray.has(parameter)) {
                            newUrl.searchParams.append(ParametersArrayName[2], parameter);
                        } else if (orderArray.has(parameter)) {
                            newUrl.searchParams.append(ParametersArrayName[3], parameter);
                        }
                    }
                }
            }
        }

        try {
            const response = await fetch(newUrl);
            if (response.status === getCarsParameters.successResponseCode) {
                return response.json();
            }
            throw new Error('Response code unknown');
        } catch (error) {
            if (error instanceof Error) {
    console.error(error.message);
} else {
    console.error(String(error));
}
            throw error;
        }
    }
}
