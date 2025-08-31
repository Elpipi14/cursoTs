(()=>{

   const addNumber = ( a: number, b: number) => a + b;

   const saludar= ( name: string ) => `hola ${name}`;

    const saveTheWord = () => `EL mundo esta salvado`;

    let myFuction: Function;

    // myFuction = 10;

    // console.log(myFuction);
    
    myFuction = addNumber;

    console.log(myFuction(1,2));

    myFuction = saludar;
    
    console.log(myFuction('andres'));

     myFuction = saveTheWord;
    
    console.log(myFuction());
    

})();