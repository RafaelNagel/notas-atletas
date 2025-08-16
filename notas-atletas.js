class Atletas{
  constructor(nome, notas) {
    this.nome = nome;
    this.notas = notas;
  }

  calcularMedia() {
    const soma = this.notas.reduce((acc, nota) => acc + nota, 0);
    return (soma / this.notas.length).toFixed(2);
  }

  exibirNotas() {
    return `Notas de ${this.nome}: ${this.notas.join(', ')}`;
  }
}

let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

console.log(calcularMedia(atletas));