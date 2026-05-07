const { v4: uuidv4 } = require('uuid'); // Necessário rodar: npm install uuid

module.exports = async function (context, req) {
    context.log('Processando uma nova requisição de feedback.');

    // Validação básica
    if (!req.body || !req.body.disciplina || !req.body.nota) {
        context.res = {
            status: 400,
            body: "Por favor, envie 'disciplina' e 'nota' no corpo da requisição."
        };
        return;
    }

    // O Output Binding do Azure Table exige PartitionKey e RowKey
    const novoFeedback = {
        PartitionKey: req.body.disciplina.toUpperCase(), // Ex: 'PROGWEB'
        RowKey: uuidv4(), // Gera um ID único
        nomeAluno: req.body.nomeAluno || "Anônimo",
        nota: req.body.nota,
        comentario: req.body.comentario || "",
        dataEnvio: new Date().toISOString()
    };


    context.bindings.tabelaSaida = novoFeedback;

    // Resposta HTTP de sucesso
    context.res = {
        status: 201, // Created
        body: {
            mensagem: "Feedback salvo com sucesso!",
            id: novoFeedback.RowKey
        }
    };
}