//Exercício 1.1: Inferência vs. Anotação Explícita
//---1
const fullName: string = "Carla Martins";
console.log("What is your full name? My name is", fullName);
//---2
const futureAge: number = 30;
console.log("How old are you", fullName, "?", "I am", futureAge);
//---3
const typescriptStudent: boolean = true;
console.log("Are you a TypeScript student?", typescriptStudent);
//---4
// const fullName: string = 123;

//Exercício 1.2: Tipos Especiais (void, null, undefined)
//---1
const timeLogged = (message: string): void => console.log(message);
//---2
let noValue: null = null;
console.log(noValue);
//---3
let notDefined: undefined = undefined;
console.log(notDefined);

//Exercício 1.3: Tuplos (Tuples)
//---1
type Coordinate2D = [number, number]; //criei um type em que vai retornar um array de 2 numeros
//---2
const intialPoint: Coordinate2D = [10, 5]; //criei uma variavel em que é do type anterior, e portanto adiciono o array numbers.
console.log(intialPoint);
//---3
// const intialPoint: Coordinate2D = [10, 5, "hey"];

//Exercício 2.1: Arrays Multidimensionais e Leitura

//---1/2
let matricePoints: number[][] = [
  //criei variavel do tipo number com array, que neste caso dei os numeros
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
//---3
const value = matricePoints[1]?.[2]; //Aqui, o ? é usado para garantir que não ocorra um erro caso a linha 1 não exista e o .[2] é usado para acessar o terceiro elemento da linha 1.
console.log(value);

//Exercício 2.2: Função com Arrays como Argumentos
//---1/2
const calculateAverage = (numbers: number[]): number => {
  const sum = numbers.reduce((acc, num) => acc + num, 0); //variavel para guardar a totalidade do array
  const average = sum / numbers.length; //criei variavel para fazer a média, dividindo a soma pelo tamanho do array
  return average;
};

const listOfNumbers: number[] = [12, 10, 30, 50, 88]; //criei um array, ligando ao type "number[]"
const result = calculateAverage(listOfNumbers); //criei variavel em que guarda a função e que se aplique no array anterior.

console.log(result); //Mostrar o resultado da função aplicada no array

//Exercício 2.3: Função com Parâmetros Opcionais
//---1/2
const setUser = (username: string, theme: string = "bright"): string =>
  `User: ${username}, Theme: ${theme}`; //aqui, criei uma função em que aceita 2 parametros string, em que um deles tem um valor padrão, ou seja, posso "manipular" este valor

console.log(setUser("Carla"));
console.log(setUser("carla", "dark"));

//Exercício 3.1: Union Types e narrowing
//---1
const showSize = (item: string | number[]) => {
  //criei uma variavel que o seu parametro pode ser uma string ou um array de numbers
  if (typeof item === "string") {
    //se o type do parametro for string
    return item.length; //retorna o tamanho do parametro
  } else if (Array.isArray(item)) {
    //no entanto se, o parametro for um array
    return item.length; //retorna o tamanho do parametro
  }
};
//Agora faltava adicionar as possibilidades, string ou array de numbers:
const text = "This is string";
const numberArray = [1, 2, 3, 4, 5];

console.log(showSize(text)); //Aqui liga a função ao parametro string
console.log(showSize(numberArray)); //Aqui liga a função ao parametro array de numbers

//Exercício 3.2: Literal Types

//---1
type Action = "save" | "load" | "delete";

//---2
const executeAction = (
  actionParameter: Action, //criei uma função em que o parametro é do type Action
) => console.log(`Execute action: ${actionParameter}`); //aqui faço a impressão do parametro

executeAction("save"); //chama a função com o parametro "save". Porque o executeaction é uma variavel que tem la dentro o parametro com o type

//Exercício 3.3: Interface com Propriedades de Função
//---1
interface ServiceLog {
  write: (message: string) => void; //criei uma interface em que tem uma propriedade do tipo função, que recebe um parametro string e não retorna nada (void)
}
//---2
const consoleLogger: ServiceLog = {
  //criei uma variavel do tipo interface anterior
  write: (message: string) => {
    //aqui criei a função que está dentro da interface
    console.log("Log:", message);
  },
};
consoleLogger.write("Done");

//Exercício 4.1: Type Aliases para Objetos Anónimos
//---1
type ContactDetails = {
  mobile: string;
  email: string;
};

//---2 - Cria um objeto meuContacto que adere a este tipo.
const myContact: ContactDetails = {
  mobile: "+351 912 345 678",
  email: "carla@email.com",
};

console.log("This is my contact:", myContact.mobile);
console.log("This is my email:", myContact.email);

//Exercício 4.2: Interfaces para Funções (Call Signatures)
//---1
interface Formatter {
  (value: number): string; //função que recebe um parametro que é um number mas que retorna uma string
}
//---2
const formatEuro: Formatter = (value) => {
  //aqui criei uma variavel do tipo interface anterior que recebe um parametro number
  return `${value.toFixed(2)} €`; //retorna o valor formatado como string com 2 casas decimais e o símbolo do euro
};

console.log(formatEuro(100));
console.log(formatEuro(89.5));

//Exercício 4.3: Extensão de Interfaces (Herança Básica)
//---1
interface ItemBase {
  id: number;
}

//---2
interface Document extends ItemBase {
  //Cria a interface Documento que estende ItemBase
  title: string;
  criationDate: Date;
}
//---3
const monthlyReport: Document = {
  //criei uma variavel do tipo interface Document
  id: 12,
  title: "Monthly payment",
  criationDate: new Date(),
};

console.log(monthlyReport.id, monthlyReport.title, monthlyReport.criationDate); //Mostra as propriedades do objeto monthlyReport

//Exercício 4.4: Type vs Interface (Revisão)
//---1
interface Request {
  //criei uma interface Request
  date: string;
  status: "pending" | "sent";
}

//---2
type SystemID = number | string; //type usa um union type para definir SystemID como number ou string

const request1: Request = {
  //variavel que é do type da interface Request, em que agora posso inserir os dados de cada objeto
  date: "Thu 29th Jan",
  status: "pending",
};
const request2: Request = {
  date: "Thu 30th Jan",
  status: "sent",
};

const id1: SystemID = 1231134; //variavel que é do type SystemID com number
const id2: SystemID = "HDJ-123213"; //variavel que é do type SystemID com string
console.log("Request 1:", request1);
console.log("Request 2:", request2);
console.log("IDs", id1, id2);
