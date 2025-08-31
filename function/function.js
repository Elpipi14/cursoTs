"use strict";
(function () {
    var hero = 'flash';
    function returnName() {
        return hero;
    }
    ;
    var activeBati = function () {
        return 'activada la señal';
    };
    console.log(typeof (activeBati));
    var heroName = returnName();
})();
