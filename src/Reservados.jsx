const Reservados = ({ livros }) => {
  return (
    <div>
      <h2>Livros Reservados</h2>
      <ul>
        {livros.map((livro, index) => (
          <li key={index}>
            <strong>{livro.titulo}</strong> — {livro.autor}
            <br />
            Data da reserva: {livro.data}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reservados;