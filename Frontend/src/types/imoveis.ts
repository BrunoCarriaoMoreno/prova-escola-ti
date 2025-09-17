export interface Imovel {
  id: string;
  descricao: string;
  endereco: string;
  dataCompra: Date;
  comodos: Comodo[];
}

export interface Comodo {
  id: string;
  nome: string;
}

export interface CreateImovelDto {
  descricao: string;
  endereco: string;
  dataCompra: string;
}

export interface CreateComodoDto {
  nome: string;
}