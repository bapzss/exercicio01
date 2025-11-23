const Emprestados = ({ livros }) => {
  return (
    <div>
      <h2>Livros Emprestados</h2>
      <ul>
        {livros.map((livro, index) => (
          <li key={index}>
            <strong>{livro.titulo}</strong> — {livro.autor}  
            <br />
            Emprestado para: {livro.para}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Emprestados;