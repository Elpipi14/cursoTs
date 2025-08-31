"use strict";
(function () {
    var fullName = function (firstName, lastName) {
        if (!firstName) {
            throw new Error("Nombre requerido");
        }
        return "".concat(firstName, " ").concat(lastName);
    };
    var name = fullName('Andew', 'pipi');
    console.log(name);
})();
