import axios from 'axios';
import { Imovel, Comodo, CreateImovelDto, CreateComodoDto } from '../types/imoveis';


const api = axios.create({
  baseURL: 'http://localhost:3000', 
  headers: { 'Content-Type': 'application/json' },
});


export const getImoveis = async (): Promise<Imovel[]> => {
  const response = await api.get<Imovel[]>('/imoveis');
  return response.data;
};

export const createImovel = async (data: CreateImovelDto): Promise<Imovel> => {
  const response = await api.post<Imovel>('/imoveis', data);
  return response.data;
};

export const deleteImovel = async (id: string): Promise<void> => {
  await api.delete(`/imoveis/${id}`);
};


export const addComodo = async (imovelId: string, data: CreateComodoDto): Promise<Comodo> => {
  const response = await api.post<Comodo>(`/imoveis/${imovelId}/comodos`, data);
  return response.data;
};

export const removeComodo = async (imovelId: string, comodoId: string): Promise<void> => {
  await api.delete(`/imoveis/${imovelId}/comodos/${comodoId}`);
};