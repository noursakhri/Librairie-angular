export enum DataStateEnum {
LOADING,
LOADED,
ERROR
}

export interface AppDataState<T> {
dataState: DataStateEnum;
data?: T; // variable optionnelle de type générique
errorMessage?: string; // message d'erreur optionnel
}