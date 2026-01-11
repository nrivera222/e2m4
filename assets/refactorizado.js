// Objeto que representa a un usuario
const usuario = {
  nombre: 'Ana',
  edad: 24,
  ciudad: 'Barcelona'
};

// Arrow function con destructuring y template literals
const crearMensajePresentacion = ({ nombre, edad, ciudad }) => {
  return `Hola, mi nombre es ${nombre}, tengo ${edad} años y vivo en la ciudad de ${ciudad}.`;
};

// Llamada a la función
const mensajeDeBienvenida = crearMensajePresentacion(usuario);
console.log(mensajeDeBienvenida);
