(()=>{

    const fullName =(firstName: string , lastName: string): string => {
        if(!firstName){
            throw new Error("Nombre requerido");
            
        }
        return `${firstName} ${lastName}`
    };

    let name = fullName('Andew', 'pipi');

    console.log(name);
    

})();