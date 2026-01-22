//Cargo la librería prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

//Creo array de objetos llamado libros
let libros = [
  {
    id: 1,
    titulo: "Cien años de soledad",
    autor: "Gabriel Garcia Marquez",
    anio: 1967,
    genero: "Realismo magico",
    disponible: true,
  },
  {
    id: 2,
    titulo: "Pedro Paramo",
    autor: "Juan Rulfo",
    anio: 1955,
    genero: "Realismo magico",
    disponible: false,
  },
  {
    id: 3,
    titulo: "Rayuela",
    autor: "Julio Cortazar",
    anio: 1963,
    genero: "Novela experimental",
    disponible: true,
  },
  {
    id: 4,
    titulo: "La casa de los espiritus",
    autor: "Isabel Allende",
    anio: 1982,
    genero: "Realismo magico",
    disponible: true,
  },
  {
    id: 5,
    titulo: "La muerte de Artemio Cruz",
    autor: "Carlos Fuentes",
    anio: 1962,
    genero: "Novela modernista",
    disponible: false,
  },
  {
    id: 6,
    titulo: "2666",
    autor: "Roberto Bolaño",
    anio: 2004,
    genero: "Ficcion contemporanea",
    disponible: true,
  },
  {
    id: 7,
    titulo: "Los detectives salvajes",
    autor: "Roberto Bolaño",
    anio: 1998,
    genero: "Novela postmoderna",
    disponible: true,
  },
  {
    id: 8,
    titulo: "El Aleph",
    autor: "Jorge Luis Borges",
    anio: 1949,
    genero: "Cuento fantastico",
    disponible: true,
  },
  {
    id: 9,
    titulo: "La hora de la estrella",
    autor: "Clarice Lispector",
    anio: 1977,
    genero: "Novela existencial",
    disponible: true,
  },
  {
    id: 10,
    titulo: "Como agua para chocolate",
    autor: "Laura Esquivel",
    anio: 1989,
    genero: "Realismo mágico",
    disponible: false,
  },
  {
    id: 11,
    titulo: "¡Absalon, Absalon!",
    autor: "Gabriel Garcia Marquez",
    anio: 1967,
    genero: "Realismo magico",
    disponible: true,
  },
  {
    id: 12,
    titulo: "Conversacion en la catedral",
    autor: "Mario Vargas Llosa",
    anio: 1969,
    genero: "Novela politica",
    disponible: false,
  },
  {
    id: 13,
    titulo: "Delirio",
    autor: "Laura Restrepo    ",
    anio: 2004,
    genero: "Novela dramatica",
    disponible: true,
  },
];

//Creo array usuarios
let usuarios = [
  {
    id: 1,
    nombre: "Julian Ferrara",
    email: "j.ferrara.88@ejemplo.com",
    librosPrestados: [2],
  },
  {
    id: 2,
    nombre: "Lucia Mendizabal",
    email: "lucia.Mendi@correo.es",
    librosPrestados: [5],
  },
  {
    id: 3,
    nombre: "Marcos Tello",
    email: "Mtello_dev@ficticio.net",
    librosPrestados: [],
  },
  {
    id: 4,
    nombre: "Valeria Quintanilla",
    email: "v.quintanilla@servidor.com",
    librosPrestados: [6],
  },
  {
    id: 5,
    nombre: "Adrian Soler",
    email: "ADrian.soler.92@WEBmail.org",
    librosPrestados: [],
  },
  {
    id: 6,
    nombre: "Beatriz Alcazar",
    email: "b.alcazar.info@ejemplo.com",
    librosPrestados: [10],
  },
  {
    id: 7,
    nombre: "Mateo Vizcaino",
    email: "m.vizcaino@proyectos.io",
    librosPrestados: [],
  },
  {
    id: 8,
    nombre: "Elena Santibañez",
    email: "ELENA.santi.25@correo.es",
    librosPrestados: [],
  },
  {
    id: 9,
    nombre: "Ricardo Perales",
    email: "rperales_user@ficticio.net",
    librosPrestados: [],
  },
  {
    id: 10,
    nombre: "Beatriz Alcazar",
    email: "alcazar@gmail.com",
    librosPrestados: [],
  },
];

/* -------------------------------------------------------------------------- */
/*                        FUNCIONES DE GESTIÓN DE LIBROS                      */
/* -------------------------------------------------------------------------- */

//Creo funcion agregarLibro para agregar un nuevo libro al array libros
function agregarLibro(id, titulo, autor, anio, genero) {
  //Creo una variable que es un objeto con los datos ingresados
  let nuevoLibro = {
    id: id,
    titulo: titulo,
    autor: autor,
    anio: anio,
    genero: genero,
    disponible: true,
  };
  //Agrego el nuevo libro al array libros
  libros.push(nuevoLibro);
  //Devuelvo el libro nuevo
  return nuevoLibro;
}

//Creo función buscarLibro que ingresa un criterio (título, autor o género) y un valor del mismo para realizar la búsqueda
function buscarLibro(criterio, valor) {
  //Inicializo resultadoBusqueda como array vacio que guardará todos los libros que cumplan el criterio de búsqueda
  let resultadosBusqueda = [];
  //Realizo búsqueda lineal
  for (let index = 0; index < libros.length; index++) {
    if (libros[index][criterio] === valor) {
      //Cuando hay coincidencia lo agrego a resultadoBusqueda
      resultadosBusqueda.push(libros[index]);
    }
  }
  //Imprime el título, el autor y el género de cada libro que coincida con el criterio de búsqueda
  if (resultadosBusqueda.length > 0) {
    return resultadosBusqueda.forEach((resultado) => {
      console.log(
        `${resultado.titulo}, ${resultado.autor}, ${resultado.genero}`,
      );
    });
  } else {
    console.log(
      "No se han encontrado coincidencias con los criterios buscados",
    );
  }
}

//Creo función ordenarLibros que ordena los libros por título o año según criterio ingresado
//Utilizo algoritmo de ordenamiento burbuja (bubble sort)
function ordenarLibros(criterio) {
  let n = libros.length;

  //Primer for para recorrer la lista completa.
  for (let i = 0; i < n - 1; i++) {
    //Segundo for para comparar pares
    for (let j = 0; j < n - i - 1; j++) {
      //Condición para ordenar el par
      if (libros[j][criterio] > libros[j + 1][criterio]) {
        // Creo una variable auxiliar 'temp' para guardar el valor a intercambiar.
        let temp = libros[j];
        libros[j] = libros[j + 1];
        libros[j + 1] = temp;
      }
    }
  }
  //Devuelvo el array libros ordenado
  return libros;
}

//Creo función borrarLibro que elimina un libro tomando su id por parámetro y me devuelve el libro eliminado
function borrarLibro(id) {
  let libroEliminado = libros.filter((libro) => libro.id === id);
  libros = libros.filter((libro) => libro.id != id);
  return libroEliminado;
}

/* -------------------------------------------------------------------------- */
/*                                 GESTIÓN DE USUARIOS                        */
/* -------------------------------------------------------------------------- */

//Creo función registrarUsuario que recibe como parámetros nombre y email y agrega un  nuevo usuario
function registrarUsuario(nombre, email) {
  //Para poner automáticamente el id de usuarios ordeno por id los usuarios
  //Utilizo método burbuja para ordenar los usuarios por id
  let n = usuarios.length;

  //Primer for para recorrer la lista completa.
  for (let i = 0; i < n - 1; i++) {
    //Segundo for para comparar pares
    for (let j = 0; j < n - i - 1; j++) {
      //Condición para ordenar el par
      if (usuarios[j].id > usuarios[j + 1].id) {
        // Creo una variable auxiliar 'temp' para guardar el valor a intercambiar.
        let temp = usuarios[j];
        usuarios[j] = usuarios[j + 1];
        usuarios[j + 1] = temp;
      }
    }
  }
  //Quedan ordenados por id
  //Ahora busco el id del último indice de mi array usuarios, así me aseguro de tener el ultimo id generado.
  //Le sumo 1 al último id para rellenar automáticamente el id de usuario
  let idNuevoUsuario = usuarios[n - 1].id + 1;
  //Genero un objeto para un nuevo usuario provisorio así queda más legible mi código
  let nuevoUsuario = {
    id: idNuevoUsuario,
    nombre: nombre,
    email: email,
    librosPrestados: [],
  };

  //Utilizo push para agregar el nuevo usuario al final de la lista
  usuarios.push(nuevoUsuario);

  //Mi función devuelve el nuevo usuario creado
  return nuevoUsuario;
}

//Creo función mostrarTodosLosUsuarios
function mostrarTodosLosUsuarios() {
  return usuarios;
}

//Creo función buscarUsuario que recibe un email como parámetro y devuelve el usuario con ese dato
function buscarUsuario(email) {
  //Creo variable usuarioBuscado que recibirá el resultado de filtrar por email
  let usuarioBuscado = usuarios.filter((usuario) => usuario.email === email);

  //Devuelvo el ususario buscado
  return usuarioBuscado;
}

//Creo función borrarUsuario que recibe como parámetros nombre y email y elimina el usuario con estos datos
function borrarUsuario(nombre, email) {
  //Creo variable que recibirá el usuario a borrar
  let usuarioABorrar = usuarios.find(
    (usuario) => usuario.nombre === nombre && usuario.email === email,
  );

  usuarios = usuarios.filter(
    (usuario) => usuario.nombre != nombre && usuario.email != email,
  );
  //Devuelve el usuario borrado
  return usuarioABorrar;
}

/* -------------------------------------------------------------------------- */
/*                            SISTEMA DE PRÉSTAMOS                            */
/* -------------------------------------------------------------------------- */

//Creo función prestarLibro que recibe el id del libro y del usuario como parámetros
function prestarLibro(idLibro, idUsuario) {
  //Recorro el array libros y cambio el estado de disponible
  libros.forEach((libro) => {
    if (libro.id === idLibro) {
      libro.disponible = false;
    }
  });

  //Recorro el array de usuarios y agrego el id del libro a los libros prestados
  usuarios.forEach((usuario) => {
    if (usuario.id === idUsuario) {
      usuario.librosPrestados.push(idLibro);
    }
  });
  //Devuelve el ususario con el libro prestado
  return usuarios.find((usuario) => usuario.id === idUsuario);
}

//Creo función devolverLibro que recibe id de libro y usuario como parámetros
function devolverLibro(idLibro, idUsuario) {
  //Recorro el array libros y cambio el estado de disponible
  libros.forEach((libro) => {
    if (libro.id === idLibro) {
      libro.disponible = true;
    }
  });

  //Recorro el array de usuarios y quito el id del libro a los libros prestados
  usuarios.forEach((usuario) => {
    //Evalúo cual usuario tiene el mismo id que el parámetro dado
    if (usuario.id === idUsuario) {
      //Realizo filtro donde el nuevo array de libros prestados del ususario no posee el id pasado por parámetro
      usuario.librosPrestados = usuario.librosPrestados.filter(
        (id) => id != idLibro,
      );
    }
  });
  //Devuelve el ususario que devolvió el libro
  return usuarios.find((usuario) => usuario.id === idUsuario);
}

/* -------------------------------------------------------------------------- */
/*                            SISTEMA DE PRÉSTAMOS                            */
/* -------------------------------------------------------------------------- */

//Creo función generarReporteLibros que no recibe parámetros
function generarReporteLibros() {
  //EL largo del array de libros + 1 me da la cantidad total de libros
  let cantidadTotalLibros = libros.length + 1;
  //Utilizo filter sobre el array libros y obtengo un array con los que no estan disponibles, a ese array resultante le aplico length y obtengo el total de libros prestados
  let cantidadLibrosPrestados = libros.filter(
    (libro) => libro.disponible === false,
  ).length;
  //Declaro una nueva variable para generar un array con todos los tipos de géneros
  let generosLibros = [];
  //Recorro el array de libros
  libros.forEach((libro) => {
    //Condición de que si en el array de generos NO incluye el genero del libro actual entonces agregue al final de generosLibros el género
    if (generosLibros.includes(libro.genero) === false) {
      generosLibros.push(libro.genero);
    }
  });
  //Genero un array cantidadPorGenero que mapee generosLibros.
  //Por cada género de generosLibros aplico un reduce a libros.
  let cantidadPorGenero = generosLibros.map((genero) => {
    let sumaPorGenero = libros.reduce((acumulador, libroActual) => {
      //Evalúo libro a libro si el genero del libro a evaluar es igual al género mapeado. De ser así aumenta acumulador.
      if (libroActual.genero === genero) {
        acumulador++;
      }
      return acumulador;
    }, 0);
    //Retorna un array que contiene la cantida por género respetando el orden de género de generosLibros
    return sumaPorGenero;
  });
  //Genero un reporte parcial para imprimir por consola la cantidad de libros por género
  function reportarPorGenero() {
    let reporteGenero = [];
    for (let index = 0; index < generosLibros.length; index++) {
      reporteGenero.push(
        ` - ${generosLibros[index]}: ${cantidadPorGenero[index]}`,
      );
    }
    return reporteGenero.join("\n");
  }
  //Para obtener el libro más nuevo y el más antiguo primero ordeno por año con la función ya creada para esto.
  ordenarLibros("anio");
  //Creo una variable para el libro más nuevo que será la última posición del array libros
  let libroMasNuevo = libros[libros.length - 1];
  //Creo una variable para el libro más antiguo que será la primera posición del array libros
  let libroMasAntiguo = libros[0];

  //Como me pide un reporte entonces imprimo por consola los datos obtenidos
  console.log(`\x1B[4mREPORTE DE LIBROS\x1B[m

************************************
Cantidad total de libros: ${cantidadTotalLibros}

Cantidad de libros prestados: ${cantidadLibrosPrestados}
************************************ 
CANTIDAD DE LIBROS POR GÉNERO:

${reportarPorGenero()}
************************************
Libro más antiguo: ${libroMasAntiguo.titulo}, ${libroMasAntiguo.anio}

Libro más nuevo: ${libroMasNuevo.titulo}, ${libroMasNuevo.anio}`);
}

/* -------------------------------------------------------------------------- */
/*                      IDENTIFICACIÓN AVANZADA DE LIBROS                     */
/* -------------------------------------------------------------------------- */

//Creo función librosConPalabrasEnTitulo()
function librosConPalabrasEnTitulo() {
  //Creo un array sólo con los títulos de los libros
  let titulosLibros = libros.map((libro) => {
    return libro.titulo;
  });
  //Filtro uno a uno los titulos
  let titulosSinCaracteresEspeciales = titulosLibros.filter((titulo) => {
    //Declaro los carcteres que no debe poseer el título
    let caracteresEspeciales = "!@#$%^&*()_+-=[]{}|;':\",./<>?~`1234567890";

    //Recorro el string de carateres especiales
    for (let index = 0; index < caracteresEspeciales.length; index++) {
      //Me fijo si el título incluye caracteres especiales. De ser así retorno false para que no lo tome el filter
      if (titulo.includes(caracteresEspeciales[index]) === true) {
        return false;
      }
    }
    //Saco los espacios del titulo
    titulo = titulo.trim();
    //Genero un array para las palabras de cada titulo
    let palabrasTitulo = titulo.split(" ");
    //Analizo el título tiene más de una palabra
    if (palabrasTitulo.length > 1) {
      return true;
    }
  });
  return titulosSinCaracteresEspeciales;
}

/* -------------------------------------------------------------------------- */
/*                            CÁLCULOS ESTADÍSTICOS                           */
/* -------------------------------------------------------------------------- */

//Creo función calcularEstadisticas()
function calcularEstadisticas() {
  //Promedio de años de publicación de los libros
  //Mapeo el array libros y extraigo los años de publicación a una variable
  let aniosDePublicacion = libros.map((libro) => libro.anio);
  //Utilizo reduce para realizar la sumatoria de los años de publicación
  let sumatoria = aniosDePublicacion.reduce(
    (acumulador, anio) => acumulador + anio,
    0,
  );
  //Calculo el promedio redondeando con Math
  let promedio = Math.round(sumatoria / aniosDePublicacion.length);

  //Año de publicación más frecuente
  //Ordeno los libros por año de publicación los mapeo y guardo sólo los años en la variable aniosDePublicacionOrdenados
  let aniosDePublicacionOrdenados = ordenarLibros("anio").map(
    (libro) => libro.anio,
  );
  //Creo la variable acumuladorTotal que guardará el número mayor de ocurrencias por año de publicación
  let acumuladorTotal = 1;
  //Creo array para los años de publicaciones más frecuentes ya que pueden ser más de uno.
  let aniosDePublicacionesMasFrecuente = [];
  //Recorro array de años de publicaciones ordenados por año
  for (let index = 0; index < aniosDePublicacionOrdenados.length - 1; index++) {
    //Declaro un acumulador parcial que guardará las ocurrencias del año a evaluar
    let acumuladorParcial = 1;
    //Analizo si los años de publicación del índice actual y del siguiente son iguales
    if (
      aniosDePublicacionOrdenados[index] ===
      aniosDePublicacionOrdenados[index + 1]
    ) {
      acumuladorParcial++;
      //Si coinciden los años de publicación tengo 3 opciones posibles
      if (acumuladorTotal === acumuladorParcial) {
        aniosDePublicacionesMasFrecuente.push(
          aniosDePublicacionOrdenados[index],
        );
      } else if (acumuladorTotal < acumuladorParcial) {
        acumuladorTotal = acumuladorParcial;
        aniosDePublicacionesMasFrecuente = [aniosDePublicacionOrdenados[index]];
      } else {
        acumuladorParcial = 1;
      }
    }
  }

  //Busco el máximo y el mínimo de aniosDePublicacion y guardo la diferencia en la variable rangoPublicacion
  let rangoPublicacion =
    Math.max(...aniosDePublicacion) - Math.min(...aniosDePublicacion);

  //Imprimo estadísticas
  console.log(`\x1B[4mESTADÍSTICAS DE LOS LIBROS EXISTENTES\x1B[m

************************************
Promedio de años de publicación de los libros: ${promedio}

************************************ 
Año de publicación más frecuente: ${aniosDePublicacionesMasFrecuente}

************************************
Diferencia en años entre el libro más antiguo y el más nuevo: ${rangoPublicacion}`);
}

/* -------------------------------------------------------------------------- */
/*                              MANEJO DE CADENAS                             */
/* -------------------------------------------------------------------------- */

//Creo función normalizarDatos()
function normalizarDatos() {
  //Mapeo libros, cambio a mayúsculas cada título y elimino espacios en blanco al inicio y final de los nombres de autores. Guardo el resultado en una nueva variable
  libros = libros.map((libro) => {
    libro.titulo = libro.titulo.toUpperCase();
    libro.autor = libro.autor.trim();
    return libro;
  });
  //Mapeo usuarios y formateo los emails de los usuarios a minúsculas y lo guardo en una variable
  usuarios = usuarios.map((usuario) => {
    usuario.email = usuario.email.toLowerCase();
    return usuario;
  });
}

/* -------------------------------------------------------------------------- */
/*                       INTERFAZ DE USUARIO POR CONSOLA                      */
/* -------------------------------------------------------------------------- */

//Creo función menuPrincipal()
function menuPrincipal() {
  //Creo variable salir que es un flag
  let salir = false;
  //Repite el menú hasta que decido salir y salir deja de ser false
  while (!salir) {
    let menu = `Para agregar un libro ingrese __________________________________________________________________________1
Para buscar un libro ingrese ___________________________________________________________________________2
Para ordenar los libros ingrese ________________________________________________________________________3
Para borrar un libro ingrese ___________________________________________________________________________4
Para crear un nuevo usuario ingrese ____________________________________________________________________5
Para ver todos los usuarios ingrese ____________________________________________________________________6
Para buscar un usuario por email ingrese _______________________________________________________________7
Para borrar un usuario ingrese _________________________________________________________________________8
Para préstamo o devolución de un libro ingrese _________________________________________________________9
Para obtener un reporte de los libros existentes ingrese _______________________________________________10
Para ver los títulos que contienen más de dos palabras y sin caracteres especiales ingrese______________11
Para ver estadísticas sobre el catálogo de libros ingrese ______________________________________________12
Para normalizar los datos título, email y autor ingrese ________________________________________________13

Para salir presione_____________________________________________________________________________________0`;
    console.log(menu);
    //Solicito al usuario que ingrese la opción que desea ejecutar
    let opcion = parseInt(prompt("Ingrese la opción deseada: "));

    switch (opcion) {
      case 0:
        salir = true;
        break;
      case 1:
        //Solicito al usuario que ingrese los datos separados por coma
        let libro = prompt(
          "Ingrese los datos del libro a agregar separado por comas (id, titulo, autor, año, genero): ",
        );
        //Separo los datos ingresados por el usuario en un array
        let datosLibro = libro.split(",");
        //Quito los espacios adelante y atrás de cada dato
        datosLibro = datosLibro.map((dato) => dato.trim());
        //Utilizo la función agregarLibro() y muestro el libro ingresado en pantalla
        console.log("Se agregó el libro: ", agregarLibro(...datosLibro));
        break;
      case 2:
        let libroABuscar = prompt(
          "Ingrese el criterio de búsqueda (título, autor o género) y el dato a buscar separado por comas (criterio, valor)): ",
        );
        //Separo los datos ingresados por el usuario en un array
        let busqueda = libroABuscar.split(",");
        //Quito los espacios adelante y atrás de cada dato
        busqueda = busqueda.map((dato) => dato.trim());
        //Utilizo la función buscarLibro() y muestro el libro ingresado en pantalla
        buscarLibro(...busqueda);
        break;
      case 3:
        let criterioDeOrdenamiento = prompt(
          "Ingrese el criterio de ordenamiento (título o anio) que desea utilizar: ",
        );
        //Utilizo la función ordenarLibros() y muestro la lista de libros ordenada en pantalla
        console.log(ordenarLibros(criterioDeOrdenamiento));

        break;
      case 4:
        let idABorrar = parseInt(
          prompt("Ingrese el Id del libro que desea borrar: "),
        );
        //Utilizo la función borrarLibro() y muestro el libro eliminado en pantalla
        console.log(`Se eliminó el siguiente libro: `, borrarLibro(idABorrar));
        break;
      case 5:
        //Solicito al usuario que ingrese los datos separados por coma
        let usuario = prompt(
          "Ingrese los datos del nuevo usuario separados por comas (nombre, email): ",
        );
        //Separo los datos ingresados por el usuario en un array
        let nuevoUsuario = usuario.split(",");
        //Quito los espacios adelante y atrás de cada dato
        nuevoUsuario = nuevoUsuario.map((dato) => dato.trim());
        //Utilizo la función registrarUsuario() y muestro el nuevo usuario ingresado en pantalla
        console.log(
          `Se agregó el usuario: `,
          registrarUsuario(...nuevoUsuario),
        );
        break;
      case 6:
        //Muestro todos los usuarios en pantalla
        console.log(`Los usuarios son: `, mostrarTodosLosUsuarios());
        break;
      case 7:
        let emailABuscar = prompt(
          "Ingrese el email del usuario que desea buscar: ",
        );
        //Utilizo la función buscarUsuario() y muestro el usuario buscado en pantalla
        console.log(`Usuario encontrado: `, buscarUsuario(emailABuscar));
        break;
      case 8:
        let ususarioABorrar = prompt(
          "Ingrese el nombre y email del usuario que desea borrar separados por comas (nombre, email)): ",
        );
        //Separo los datos ingresados por el usuario en un array
        let usuarioEliminado = ususarioABorrar.split(",");
        //Quito los espacios adelante y atrás de cada dato
        usuarioEliminado = usuarioEliminado.map((dato) => dato.trim());
        //Utilizo la función borrarUsuario() y muestro el usuario eliminado en pantalla
        console.log(`Usuario borrado: `, borrarUsuario(...usuarioEliminado));
        break;
      case 9:
        let idUsuarioPrestamo = parseInt(prompt("Ingrese el Id del usuario: "));
        let idLibroPrestamo = parseInt(prompt("Ingrese el Id del libro: "));
        let devolucion = prompt(
          "Ingrese true si quiere devolver un libro y false si lo toma a préstamo: ",
        );
        //Evalúo la acción a realizar
        if (devolucion === "false") {
          //Imprimo por consola el usuario al que le presto el libro
          console.log(prestarLibro(idLibroPrestamo, idUsuarioPrestamo));
        } else if (devolucion === "true") {
          //Imprimo por consola el usuario que devolvió el libro
          console.log(devolverLibro(idLibroPrestamo, idUsuarioPrestamo));
        } else {
          console.log("Opción incorrecta");
        }
        break;
      case 10:
        //Llamo a la función y se imprime por pantalla el reporte
        generarReporteLibros();
        break;
      case 11:
        //Llamo a la función y se imprime por pantalla el array con  los títulos
        console.log(librosConPalabrasEnTitulo());

        break;
      case 12:
        //Llamo a la función y se imprimen por pantalla las estadísticas
        calcularEstadisticas();
        break;
      case 13:
        //Llamo a la función y normalizo los títulos, email y quito espacio extra en los autores.
        normalizarDatos();
        console.log(
          "Los datos de títulos, emails y autores han sido normalizados",
        );
        break;
      default:
        //Mensaje de ingreso incorrecto de opción por consola
        console.log(
          "Opción incorrecta. Lo llevaremos nuevamente al menú principal",
        );
    }
  }
}

menuPrincipal();
