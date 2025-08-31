"use strict";
(function () {
    // Tipos
    var batman = 'Bruce';
    var superman = 'Clark';
    var existe = false;
    // Tuplas
    var parejaHeroes = [batman, superman];
    var villano = ['Lex Lutor', 5, true];
    // Arreglos
    var aliados = ['Mujer Maravilla', 'Acuaman', 'San', 'Flash'];
    //Enumeraciones
    var fuerzaFlash = 5;
    var fuerzaSuperman = 100;
    var fuerzaBatman = 1;
    var fuerzaAcuaman = 0;
    var Power;
    (function (Power) {
        Power[Power["fuerzaFlash"] = 0] = "fuerzaFlash";
        Power[Power["fuerzaSuperman"] = 1] = "fuerzaSuperman";
        Power[Power["fuerzaBatman"] = 2] = "fuerzaBatman";
        Power[Power["fuerzaAcuaman"] = 3] = "fuerzaAcuaman";
    })(Power || (Power = {}));
    ;
    console.log(Power);
    // Aserciones de Tipo
    var poder = '100';
    var largoDelPoder = poder.length;
    console.log(largoDelPoder);
    // Retorno de funciones
    function activar_batiseñal() {
        return 'activada';
    }
    console.log(activar_batiseñal());
    function pedir_ayuda() {
        throw new Error('Auxilio!!!');
    }
    ;
    pedir_ayuda();
})();
