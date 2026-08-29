import { type ICarsData } from '../interfaces/interfaces';
import { localServer } from '../server';
import { error404 } from '../errors/errors';

export class DeleteWinner {
    async delete(id: number): Promise<void> {
        const getCarsParameters: ICarsData = {
            url: '/winners',
            method: 'DELETE',
            urlParametersRequired: 'id',
            successResponseCode: 200,
            errorResponseCode: 404,
        };

        const newUrl = new URL(`${localServer}${getCarsParameters.url}/${id}`);
        const options = {
            method: getCarsParameters.method,
        };

        try {
            const response = await fetch(newUrl, options);
            if (response.status === error404) {
                throw new Error(`${response.status} NOT FOUND`);
            }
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
