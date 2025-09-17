import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';
import { Imovel, CreateImovelDto } from '../../../types/imoveis';
import './ImoveisForm.css';

const imovelSchema = z.object({
  descricao: z.string()
    .min(1, 'Descrição é obrigatória')
    .min(3, 'Descrição deve ter pelo menos 3 caracteres')
    .max(100, 'Descrição deve ter no máximo 100 caracteres'),
  endereco: z.string()
    .min(1, 'Endereço é obrigatório')
    .min(5, 'Endereço deve ter pelo menos 5 caracteres'),
  dataCompra: z.string()
    .min(1, 'Data de compra é obrigatória')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato YYYY-MM-DD'),
});

interface ImoveisFormProps {
  imovel?: Imovel;
  onSubmit: (data: CreateImovelDto) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const ImoveisForm: React.FC<ImoveisFormProps> = ({
  imovel,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateImovelDto>({
    resolver: zodResolver(imovelSchema),
    defaultValues: imovel ? {
      descricao: imovel.descricao,
      endereco: imovel.endereco,
      dataCompra: imovel.dataCompra.toISOString().split('T')[0],
    } : {
      descricao: '',
      endereco: '',
      dataCompra: '',
    },
  });

  const handleFormSubmit = async (data: CreateImovelDto) => {
    try {
      await onSubmit(data);
      if (!imovel) {
        reset();
      }
    } catch (error) {
      console.error('Erro no formulário:', error);
    }
  };

  return (
    <div className="imoveis-form-container">
      <h2 className="form-title">
        {imovel ? 'Editar Imóvel' : 'Novo Imóvel'}
      </h2>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="imoveis-form">
        <Input
          label="Descrição"
          name="descricao"
          placeholder="Digite a descrição do imóvel"
          register={register}
          error={errors.descricao?.message}
          required
        />

        <Input
          label="Endereço"
          name="endereco"
          placeholder="Digite o endereço"
          register={register}
          error={errors.endereco?.message}
          required
        />

        <Input
          label="Data de Compra"
          name="dataCompra"
          type="date"
          register={register}
          error={errors.dataCompra?.message}
          required
        />

        <div className="form-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {imovel ? 'Atualizar' : 'Criar'}
          </Button>
        </div>
      </form>
    </div>
  );
};
