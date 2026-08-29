import { type IHeaders } from '../types/types';

export interface ICarsDataParameters {
  name: string
  color: string
}
export interface ICarsParameters extends ICarsDataParameters {
  id: number
}

export interface ICarsData {
  url: string
  method: string
  headers?: IHeaders
  urlParametersRequired?: string
  queryParametersOptional?: string[]
  queryParametersRequred?: string[]
  dataParameters?: object
  successResponseCode: number
  successResponseContent?: object | object[]
  successResponseHeaders?: object
  errorResponseCode?: number
  errorResponseContent?: object | string
}

export interface IQueryParametersOptional {
  page: number
  limit: number
  sort: string
  order: string
}

export interface IEngineParameters {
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
