module.exports = {
    listar(req,res) {
        return res.json([
            { id: 1, nome: "Ana Silva" },
            { id: 2, nome: "Bruna Souza" }
        ]);
    },

    criar(req, res) {
        const { nome } = req.body;
        return res.status(201).json(
            { mensagem: `Usuario ${nome} criado com sucesso`}
        );
    }
};