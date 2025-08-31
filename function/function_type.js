"use strict";
(function () {
    var addNumber = function (a, b) { return a + b; };
    var saludar = function (name) { return "hola ".concat(name); };
    var saveTheWord = function () { return "EL mundo esta salvado"; };
    var myFuction;
    // myFuction = 10;
    // console.log(myFuction);
    myFuction = addNumber;
    console.log(myFuction(1, 2));
    myFuction = saludar;
    console.log(myFuction('andres'));
    myFuction = saveTheWord;
    console.log(myFuction());
})();
