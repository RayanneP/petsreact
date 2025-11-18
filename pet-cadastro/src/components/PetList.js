function PetList({ pets, onRemove }) {
  return (
    <div className="lista">
      <h2>Pets Cadastrados</h2>

      {pets.length === 0 && <p>Nenhum pet cadastrado ainda.</p>}

      {pets.map((pet) => (
        <div className="card" key={pet.id}>
          <p><strong>Nome:</strong> {pet.nome}</p>
          <p><strong>Tipo:</strong> {pet.tipo}</p>
          <p><strong>Idade:</strong> {pet.idade} anos</p>

          <button className="delete" onClick={() => onRemove(pet.id)}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}

export default PetList;
