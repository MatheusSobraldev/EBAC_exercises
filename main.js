const Alunos = [
{nome: "Matheus", nota: 9},
{nome: "Fabianne", nota: 10},
{nome: "Maria", nota: 5},
{nome: "Marcia", nota: 6},
{nome: "Claudio", nota: 3},
{nome: "Guilherme", nota: 4}
]

function notaAcimaDe6(aluno){
    return aluno.nota >= 6;
}

const AlunosAcimade7 = Alunos.filter(notaAcimaDe6);
console.log(AlunosAcimade7);