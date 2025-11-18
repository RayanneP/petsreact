import { useState } from "react";
import PetForm from "./components/PetForm";
import PetList from "./components/PetList";
import "./App.css";

function App() {
  const [pets, setPets] = useState([]);

  const addPet = (pet) => {
    setPets([...pets, { id: Date.now(), ...pet }]);
  };

  const removePet = (id) => {
    setPets(pets.filter((p) => p.id !== id));
  };

  return (
    <div className="container">
      <h1>🐾 Cadastro de Pets</h1>
      <PetForm onAddPet={addPet} />
      <PetList pets={pets} onRemove={removePet} />
    </div>
  );
}

export default App;
