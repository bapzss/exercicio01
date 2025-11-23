import Disponiveis from "./Disponiveis";
import Emprestados from "./Emprestados";
import Reservados from "./Reservados";

function App() {
  const livrosDisponiveis = [
    { titulo: "Dom Casmurro", autor: "Machado de Assis" },
    { titulo: "1984", autor: "George Orwell" }
  ];

  const livrosEmprestados = [
    { titulo: "O Hobbit", autor: "Tolkien", para: "João" },
    { titulo: "A Arte da Guerra", autor: "Sun Tzu", para: "Maria" }
  ];

  const livrosReservados = [
    { titulo: "Sapiens", autor: "Yuval Harari", data: "21/11/2025" }
  ];

  return (
    <div>
      <h1>Biblioteca</h1>

      <Disponiveis livros={livrosDisponiveis} />
      <Emprestados livros={livrosEmprestados} />
      <Reservados livros={livrosReservados} />
    </div>
  );
}

export default App;