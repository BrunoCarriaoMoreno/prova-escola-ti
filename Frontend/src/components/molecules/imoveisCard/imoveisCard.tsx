import React from 'react';
import { Imovel } from '../../../types/imoveis';
import { Button } from '../../atoms/Button';
import './ImoveisCard.css';

interface ImoveisCardProps {
  imovel: Imovel;
  onEdit: (imovel: Imovel) => void;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export const ImoveisCard: React.FC<ImoveisCardProps> = ({
  imovel,
  onEdit,
  onDelete,
  isDeleting = false,
}) => {
  return (
    <div className="imoveis-card">
      <div className="imoveis-header">
        <h3 className="imoveis-descricao">{imovel.descricao}</h3>
        <span className="imoveis-data">
          {new Date(imovel.dataCompra).toLocaleDateString()}
        </span>
      </div>

      <div className="imoveis-info">
        <p className="imoveis-endereco">
          <strong>Endereço:</strong> {imovel.endereco}
        </p>
        <p className="imoveis-comodos">
          <strong>Cômodos:</strong> {imovel.comodos.map(c => c.nome).join(', ')}
        </p>
      </div>

      <div className="imoveis-actions">
        <Button
          variant="secondary"
          onClick={() => onEdit(imovel)}
        >
          Editar
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(imovel.id)}
          loading={isDeleting}
          disabled={isDeleting}
        >
          Excluir
        </Button>
      </div>
    </div>
  );
};
