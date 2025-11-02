const express = require('express')
const bodyParser = require('body-parser')
const path = require('path');
const fs = require('fs'); // para salvar o log em um arquivo

const app = express();
const PORT = 3000;
const LOG_FILE = 'log_cliques.txt';

//configura o body-parser para lidar com dados de fomulario
app.use(bodyParser.urlencoded({ extended: true}))

//1. rota para servir o formulario (GET)
app.get('/',(req, res) => {
    // serve o arquivo index.html quando a url base é acessada
    res.sendFile(path.join(__dirname, 'index.html'));
});

//2. rota pra processar o clique do formulario (POST)
app.post('/registrar-clique', (req, res) => {
    // **A MÁGICA ACONTECE AQUI:** Cria um novo objeto Date
    const dataHoraAtual = new Date();

    //formulaçao ds data e hora para o fuso horario de sao paulo(opcional, mas recomendado)
    const dataFormatada = dataHoraAtual.toLocaleString('pt-BR',{
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'America/Sao_Paulo'
    });

    // Dados recebidos do formulário
const nome = req.body.nome || 'N/A'; 

// VERIFIQUE SE ESTÁ USANDO A CRASE AQUI ABAIXO!
const logMessage = `[${dataFormatada}] Clique registrado. Nome: ${nome}\n`;

// **LOG NO CONSOLE DO NODE.JS**
console.log(`\n--- NOVO CLIQUE REGISTRADO ---`); // Esta linha também precisa da crase para o cabeçalho, embora não tenha variáveis.
console.log(logMessage);
console.log(`------------------------------\n`);

    //log em arquivo (opcional)**
    //adciona ( append ) a mensagem ao arquivo de log
    fs.appendFile(LOG_FILE, logMessage, (err) => {
        if (err) {
            console.error('erro ao escrever no arquivo de log:', err);

        }
    });
    //redireciona de volta para pagina inicial (ou exibe uma mensagem de successo)
    //usamos um simles redirecionamento para manter o exemplo conciso
    res.redirect('/');
});

//3. inicia o servidor 
app.listen(PORT, () => {
    console.log('servidor node.js rodando em http://locahost:${PORT}');
    console.log('o log de cliques sera salvo em ${LOG_FILE}');
});