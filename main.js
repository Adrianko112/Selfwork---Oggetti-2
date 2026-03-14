// Crea un oggetto agenda con una proprietà che comprenda una lista di contatti con un nome e un numero di telefono, ed abbia diverse funzionalità tra cui:
// mostrare tutti i contatti dell’agenda
// mostrare un singolo contatto
// eliminare un contatto dall’agenda
// aggiungere un nuovo contatto
// Extra:
// modificare un contatto esistente  
// Se non riesci a fare l'extra in autonomia, puoi visionare il video-selfwork associato a questa esercitazione.

// Suggerimento:

// let rubrica = {
//   'contacts': [
//       {'nome': 'Nicola', 'telefono': '3331111111'},
//       {'nome': 'Lorenzo', 'telefono': '3332222222'},
//       {'nome': 'Paola', 'telefono': '3333333333'},
//       {'nome': 'Jenny', 'telefono': '3334444444'}
//   ],
//   ...
// }


//creazione oggetto rubrica

let rubrica = {
     
    contatti : [
        {nome: 'Adriano', telefono:3331111111},
        {nome: 'Lorenzo', telefono: 3332222222},
        {nome: 'Paola', telefono: 3333333333},
        {nome: 'Jenny', telefono: 3334444444}
    ],

    mostra_contatti : function () {
        this.contatti.forEach(contatto=>{ 
            console.log(`${contatto.nome}, numero:${contatto.telefono}`)
        });
        
    },

    mostra_contatto: function (nome) {
       let contatto = this.contatti.find(c => c.nome.toLowerCase() === nome.toLowerCase());
        if (contatto) {
            console.log(`${contatto.nome} trovato, numero: ${contatto.telefono}`);
            
        } else {
            console.log('contatto non trovato');
        }
       
    },

    aggiungi_contatto: function (nuovoNome, nuovoTelefono) {
        this.contatti.push({ nome: nuovoNome, telefono: nuovoTelefono });
        console.log(`Contatto ${nuovoNome} aggiunto!`);
        this.contatti.forEach(contatto=>{ 
            console.log(`${contatto.nome}, numero:${contatto.telefono}`)
        });
    },

    elimina_contatto: function (nome) {
        let index = this.contatti.findIndex(contatto => contatto.nome.toLowerCase() === nome.toLowerCase());
        
        if (index >= 0) {
            this.contatti.splice(index,1);
            console.log(`contatto ${nome} eliminato`);
            
            
        } else { 
            console.log(`contatto ${nome} non trovato`);
        }
        this.contatti.forEach(contatto=>{ 
            console.log(`${contatto.nome}, numero:${contatto.telefono}`)
        });
    },

    modifica_contatto: function (nome, new_telefono) {
        let contatto=this.contatti.find(contatto=>contatto.nome==nome);
        if (contatto) {
            console.log('contatto modificato');
            
            contatto.telefono=new_telefono;
            
        } else {
            console.log('contatto non trovato');   
        }
        this.contatti.forEach(contatto=>{ 
            console.log(`${contatto.nome}, numero:${contatto.telefono}`)
        });

    }

}

//  rubrica.mostra_contatti();
//  rubrica.aggiungi_contatto('michele', 436326256);
//  rubrica.elimina_contatto('');
//  rubrica.mostra_contatto('Adriano');
//  rubrica.modifica_contatto('Adriano', 5);

