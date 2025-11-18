import { useState } from "react";

function PetForm({ onAddPet }) {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [idade, setIdade] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !tipo || !idade) {
      alert("Preencha todos os campos!");
      return;
    }

    onAddPet({ nome, tipo, idade });

    setNome("");
    setTipo("");
    setIdade("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome do pet"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Tipo (cachorro, gato, etc)"
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
      />

      <input
        type="number"
        placeholder="Idade"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />

      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default PetForm;
