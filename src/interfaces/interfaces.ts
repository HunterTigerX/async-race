import { type IHeaders } from '../types/types';

export interface ICarsDataParams {
  name: string
  color: string
}
export interface ICarsParams extends ICarsDataParams {
  id: number
}

export interface ICarsData {
  url: string
  method: string
  headers?: IHeaders
  urlParamsRequired?: string
  queryParamsOptional?: string[]
  queryParamsRequred?: string[]
  dataParams?: object
  successResponseCode: number
  successResponseContent?: object | object[]
  successResponseHeaders?: object
  errorResponseCode?: number
  errorResponseContent?: object | string
}

export interface IQueryParamsOptional {
  page: number
  limit: number
  sort: string
  order: string
}

export interface IEngineParams {
  velocity: number
  distance: number
}

export interface IEngineDriveStatus {
  success: boolean
}

export interface IWinners {
  id: number
  wins: number
  time: number
}
