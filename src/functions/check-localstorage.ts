export function checkLocalStorage(name: string): string {
  let result;
  const valueToCheck = localStorage.getItem(name);
  if (valueToCheck !== null) {
    result = valueToCheck;
  } else {
    throw new Error(`LocalStorage ${name} was null`);
  }
  return result;
}
