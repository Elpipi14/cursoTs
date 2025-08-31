(()=>{

    const hero: string = 'flash';

    function returnName():string {
        return hero;
    };

    const activeBati = ():string => {
        return 'activada la señal';
    };

    console.log(typeof(activeBati));
    
    const heroName = returnName();

})()