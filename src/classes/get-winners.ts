import { type IWinners, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';

const getCarsParameters: ICarsData = {
    url: '/winners',
    method: 'GET',
    queryParametersOptional: ['_page', '_limit', '_sort', '_order'],
    successResponseCode: 200,
    successResponseHeaders: { 'X-Total-Count': '4' },
};

export class GetWinners {
    private buildUrl(page?: number, limit?: number, sort?: string, order?: string): string {
        const newUrl = new URL(`${localServer}${getCarsParameters.url}`);
        const parametersValues = [page, limit, sort, order];
        const sortSet = new Set(['id', 'wins', 'time']);
        const orderSet = new Set(['ASC', 'DESC']);

        const parameterNames = getCarsParameters.queryParametersOptional ?? [];

        for (const [index, value] of parametersValues.entries()) {
            if (value === undefined) continue;

            if (typeof value === 'number') {
                newUrl.searchParams.append(parameterNames[index], String(value));
            } else {
                if (sortSet.has(value)) {
                    newUrl.searchParams.append(parameterNames[2], value);
                } else if (orderSet.has(value)) {
                    newUrl.searchParams.append(parameterNames[3], value);
                }
            }
        }

        return newUrl.href;
    }

    async get(page?: number, limit?: number, sort?: string, order?: string): Promise<IWinners[]> {
        const url = this.buildUrl(page, limit, sort, order);

        try {
            const response = await fetch(url);
            if (response.status === getCarsParameters.successResponseCode) {
                return response.json();
            }
            throw new Error('Response code unknown');
        } catch (error) {
            error instanceof Error ? console.error(error.message) : console.error(String(error));
            throw error;
        }
    }
}
