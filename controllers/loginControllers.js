const handleLogin = async (event) => {
  e.preventDefault();
  setErro("");
  setLoading(true);

  try {
    const response = await fetch("http://localhost:3001/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    const resultado = await response.json();

    if (!response.ok) {
      setErro(resultado.error || "Erro ao fazer login");
      return;
    }

    // Salvar token e nome do usuário
    localStorage.setItem("token", resultado.token);
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        nome: resultado.usuario.nome,
        email: resultado.usuario.email,
      })
    );

    navigate("/dashboard");
  } catch (err) {
    setErro("Erro de conexão com o servidor");
    console.error(err);
  } finally {
    setLoading(false);
  }
};
