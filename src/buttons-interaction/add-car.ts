import { type ICarsDataParameters } from '../interfaces/interfaces';
import { CreateCar } from '../classes/create-car';

const createNewCar = new CreateCar();

export async function createCar(object: ICarsDataParameters): Promise<void> {
  const name: string = object.name;
  const color: string = object.color;
  await createNewCar.set(name, color);
}