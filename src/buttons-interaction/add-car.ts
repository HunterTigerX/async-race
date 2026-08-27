import { type ICarsDataParams } from '../interfaces/interfaces';
import { CreateCar } from '../classes/create-car';

const createNewCar = new CreateCar();

export function createCar(object: ICarsDataParams): void {
  const name: string = object.name;
  const color: string = object.color;
  void createNewCar.set(name, color);
}
