function App() {
  const frutas = ['Maçã', 'Banana', 'Laranja'];
  const nomeUsuario = "Aluno LPV";
  return (
    <div>
      <h1 className="titulo">Bem-vindo!</h1>
      <p>Usuário: {nomeUsuario}</p>
      <label htmlFor="email">Email:</label>
      <input type="text" name="email" id="email" />
      <img src="logo.png" alt="Logo" />
      <input type="checkbox" defaultChecked />
      <button disabled>Enviar</button>
      <h2>Lista de Frutas</h2>
      <ul>{frutas.map((fruta, index) => <li key={index}>{fruta}</li>)}</ul>
    </div>
  );
}