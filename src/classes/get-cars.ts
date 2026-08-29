import { type ICarsParameters, type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';

export class GetCars {
    async get(page?: number, limit?: number): Promise<ICarsParameters[]> {
        const getCarsParameters: ICarsData = {
            url: '/garage',
            method: 'GET',
            queryParametersOptional: ['_page', '_limit'],
            successResponseCode: 200,
            successResponseHeaders: { 'X-Total-Count': '4' },
            headers: { 'Content-Type': 'application/json' },
        };

        const newUrl = new URL(`${localServer}${getCarsParameters.url}`);
        const ParametersArray = [page, limit];
        const options = {
            headers: getCarsParameters.headers,
        };
        let ParametersArrayName: string[] = [];
        getCarsParameters.queryParametersOptional === undefined ? ParametersArrayName = [] : ParametersArrayName = getCarsParameters.queryParametersOptional;
        
        if (ParametersArray.length > 0) {
            for (const [index, pageNumber] of ParametersArray.entries()) {
                if (pageNumber !== undefined) {
                    newUrl.searchParams.append(ParametersArrayName[index], String(pageNumber));
                }
            }
        }

        try {
            const response = await fetch(newUrl, options);
            if (response.status !== getCarsParameters.successResponseCode && response.status === error404) {
                throw new Error(`${response.status} NOT FOUND`);
            }
            return response.json();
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
