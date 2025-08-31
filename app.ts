(() => {

    // Tipos
    const batman: string = 'Bruce';
    const superman: string = 'Clark';
  
    const existe: boolean = false;
  
    // Tuplas
    const parejaHeroes: [string, string]= [batman,superman];
    const villano: [string, number, boolean] = ['Lex Lutor',5,true];
  
    // Arreglos
    const aliados: string[]= ['Mujer Maravilla','Acuaman','San', 'Flash'];
  
    //Enumeraciones
    const fuerzaFlash = 5;
    const fuerzaSuperman = 100;
    const fuerzaBatman = 1;
    const fuerzaAcuaman = 0;

      enum Power  {
        fuerzaFlash,
        fuerzaSuperman,
        fuerzaBatman,
        fuerzaAcuaman
      };
      console.log(Power);

        // Aserciones de Tipo
    const poder: any = '100';
    const largoDelPoder:number = (poder as string).length;
    console.log( largoDelPoder );
      
    // Retorno de funciones
    function activar_batiseñal(): string {
      return 'activada';
    }
    console.log(activar_batiseñal());
    
    function pedir_ayuda():void{
      throw new Error('Auxilio!!!');
    };
    pedir_ayuda()
  
  })()
  
  