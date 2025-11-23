const Disponiveis = ({ livros }) => {
  return (
    <div>
      <h2>Livros Disponíveis</h2>
      <ul>
        {livros.map((livro, index) => (
          <li key={index}>
            <strong>{livro.titulo}</strong> — {livro.autor}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Disponiveis;