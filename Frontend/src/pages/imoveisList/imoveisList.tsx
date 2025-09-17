/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Imovel, CreateImovelDto, } from '../../types/imoveis';
import { getImoveis, createImovel,
  deleteImovel,
  addComodo,
  removeComodo, } from '../../types/apiService';
import { ImoveisCard } from '../../components/molecules/imoveisCard';
import { ImoveisForm } from '../../components/molecules/imoveisForm';
import { Button } from '../../components/atoms/Button';
import { Loading } from '../../components/atoms/Loading';
import './ImoveisList.css';

export const ImoveisList: React.FC = () => {
  const [imoveis, setImoveis] = useState<Imovel[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingImovel, setEditingImovel] = useState<Imovel | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadImoveis = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getImoveis();
      setImoveis(data);
    } catch (error) {
      console.error('Erro ao carregar imóveis:', error);
      setError('Erro ao carregar a lista de imóveis');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImoveis();
  }, []);


  const handleCreate = async (data: CreateImovelDto) => {
    try {
      setSubmitting(true);
      const newImovel = await createImovel(data);
      setImoveis(prev => [newImovel, ...prev]);
      setShowForm(false);
      alert('Imóvel criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar imóvel:', error);
      alert('Erro ao criar imóvel');
    } finally {
      setSubmitting(false);
    }
  };


  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este imóvel?')) return;

    try {
      setDeletingId(id);
      await deleteImovel(id);
      setImoveis(prev => prev.filter(i => i.id !== id));
      alert('Imóvel excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir imóvel:', error);
      alert('Erro ao excluir imóvel');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (imovel: Imovel) => {
    setEditingImovel(imovel);
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingImovel(null);
  };

  if (loading) {
    return <Loading message="Carregando imóveis..." />;
  }

  return (
    <div className="imoveis-list-container">
      <header className="page-header">
        <h1>Imóveis CRUD</h1>
        <p>Gerencie seus imóveis e cômodos</p>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <Button onClick={loadImoveis} variant="secondary">
            Tentar novamente
          </Button>
        </div>
      )}

      {/* Botões de ação */}
      {!showForm && !editingImovel && (
        <div className="actions-bar">
          <Button
            onClick={() => setShowForm(true)}
            variant="primary"
          >
            Novo Imóvel
          </Button>
          <Button
            onClick={loadImoveis}
            variant="secondary"
          >
            Atualizar Lista
          </Button>
        </div>
      )}

      {/* Formulário de criação */}
      {showForm && (
        <ImoveisForm
          onSubmit={handleCreate}
          onCancel={handleCancel}
          isSubmitting={submitting}
        />
      )}

      {/* Formulário de edição */}
      {editingImovel && (
        <ImoveisForm
          imovel={editingImovel}
          onSubmit={handleCreate} 
          onCancel={handleCancel}
          isSubmitting={submitting}
        />
      )}

      {/* Lista de imóveis */}
      <div className="imoveis-grid">
        {imoveis.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum imóvel encontrado</p>
            <Button onClick={() => setShowForm(true)}>
              Criar Primeiro Imóvel
            </Button>
          </div>
        ) : (
          imoveis.map((imovel) => (
            <ImoveisCard
              key={imovel.id}
              imovel={imovel}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isDeleting={deletingId === imovel.id}
            />
          ))
        )}
      </div>
    </div>
  );
};
