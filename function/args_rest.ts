(()=>{

    const fullName =(firstName: string , ...restName: string[]): string => {
        return `${firstName} ${restName.join(' ')}`
    };

    let name = fullName('Andew', 'Stark', 'second');

    console.log({name});
    

})();