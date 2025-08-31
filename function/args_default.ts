(()=>{

    const fullName =(firstName: string , lastName?: string, upper: boolean = false): string => {
        if(upper){
           return `${firstName} ${lastName || ''}`.toUpperCase();
        } else {
            return `${firstName} ${lastName || ''}`;
        }
        
    };

    let name = fullName('Andew', 'Stark', true);

    console.log(name);
    

})();