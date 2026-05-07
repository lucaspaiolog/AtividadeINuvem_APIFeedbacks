module.exports = async function (context, req) {
    const disciplina = context.bindingData.disciplina;
    context.log(`Buscando feedbacks para a disciplina: ${disciplina}`);

    // Os dados já foram buscados automaticamente pelo Azure Input Binding
    const resultados = context.bindings.feedbacksEncontrados;

    if (resultados.length === 0) {
        context.res = {
            status: 404,
            body: `Nenhum feedback encontrado para a disciplina ${disciplina}`
        };
        return;
    }

    // Mapeando para esconder as chaves do banco do usuário final (opcional)
    const respostaLimpa = resultados.map(item => ({
        id: item.RowKey,
        aluno: item.nomeAluno,
        nota: item.nota,
        comentario: item.comentario,
        data: item.dataEnvio
    }));

    context.res = {
        status: 200,
        body: respostaLimpa
    };
}
