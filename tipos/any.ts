(()=>{
    let avenger: any = 123;
    const exist = false;
    let power;

    avenger = 'doctor leg'
    console.log((avenger as string).charAt(2));
    console.log(avenger.charAt(0));

    avenger = 123.123;
    console.log(avenger);
    console.log(<number>avenger);
    
})()