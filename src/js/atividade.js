const alunos = [
    {
        nome: 'Ana',
        idade: 20,
        curso: 'Engenharia de Software',
        nota: 8.5
    },
    {
        nome: 'Carlos',
        idade: 22,
        curso: 'Sistemas de informação',
        nota: 7.8
    },
    {
        nome: 'Mariana',
        idade: 19,
        curso: 'Front-End',
        nota: 9.2
    },
    {
        nome: 'João',
        idade: 21,
        curso: 'Web Development',
        nota: 5.9
    },
    {
        nome: 'Roberto',
        idade: 18,
        curso: 'Desenvolvimento de jogos',
        nota: 9.5
    }
];

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >= 7 ? 'Aprovado' : 'Revisar Conteúdo';

    listaAlunos.innerHTML += `
        
    `
})