"use strict";
(function () {
    var fullName = function (firstName) {
        var restName = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            restName[_i - 1] = arguments[_i];
        }
        return "".concat(firstName, " ").concat(restName.join(' '));
    };
    var name = fullName('Andew', 'Stark', 'second');
    console.log({ name: name });
})();
