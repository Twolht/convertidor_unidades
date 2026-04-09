// Llama Cada vez que input-entrada digite
function onInput(){
    // Selecciona el valor del input entrada
    let valor_entrada = parseFloat(document.getElementById("input-entrada").value);

    // Selecciona el valor de select option entrada
    let unidad_entrada = document.getElementById("unidad-entrada").value;
    // Selecciona el valor de select option salida
    let unidad_salida = document.getElementById("unidad-salida").value;

    let resultado = convertir(valor_entrada, unidad_entrada, unidad_salida);

    // Guardamos el value del resultado de la conversion
    document.getElementById("input-salida").value = resultado;
    
}

// Se conoce cual es la unidad de medida de entrada
function convertir(valor_entrada, unidad_entrada, unidad_salida){
    switch(unidad_entrada){
        case 'kilometro':{
            return deKilometro(valor_entrada, unidad_salida);
        }
        case 'milla':{
            return deMilla(valor_entrada, unidad_salida);
        }
        case 'pulgada':{
            return dePulgada(valor_entrada, unidad_salida);
        }
        case 'metro':{
            return deMetro(valor_entrada, unidad_salida);
        }
        case 'centimetro':{
            return deCentimetro(valor_entrada, unidad_salida);
        }
        case 'milimetro':{
            return deMilimetro(valor_entrada, unidad_salida);
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }
    }
}

// Convierte cada tipo de unidad depende de lo que retorna 'convertir'
function deKilometro(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 km = 1km
            return valor_entrada * 1;
        }
        case 'milla':{
            // 1.609 km = 1 milla
            return valor_entrada / 1.609;
        }
        case 'pulgada':{
            // 39370 km = 1 pulgada
            return valor_entrada * 39370;
        }
        case 'metro':{
            // 1km = 1000 metro
            return valor_entrada * 1000;
        }
        case 'centimetro':{
            // 1km = 100000 centimetro
            return valor_entrada * 100000;
        }
        case 'milimetro':{
            // 1km = 1000000 centimetro
            return valor_entrada * 1*Math.E+6;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }

    }
}

function deMilla(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 milla = 1.609 km
            return valor_entrada * 1.609;
        }
        case 'milla':{
            // 1 milla = 1 milla
            return valor_entrada * 1;
        }
        case 'pulgada':{
            // 1 milla = 1 pulgada
            return valor_entrada * 63360;
        }
        case 'metro':{
            // 1 milla = 1000 metro
            return valor_entrada * 1609;
        }
        case 'centimetro':{
            // 1 milla= 100000 centimetro
            return valor_entrada * 160900;
        }
        case 'milimetro':{
            // 1 milla = 1000000 centimetro
            return valor_entrada * 1.609000000;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }

    }
}

function dePulgada(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 pulgada = 1.609 km
            return valor_entrada / 39370;
        }
        case 'milla':{
            // 1 pulgada = 1 milla
            return valor_entrada / 63360;
        }
        case 'pulgada':{
            // 1 pulgada = 1 pulgada
            return valor_entrada * 1;
        }
        case 'metro':{
            // 1 pulgada = 1000 metro
            return valor_entrada / 39.37;
        }
        case 'centimetro':{
            // 1 pulgada = 100000 centimetro
            return valor_entrada * 2.54;
        }
        case 'milimetro':{
            // 1 pulgada = 1000000 centimetro
            return valor_entrada * 25.4;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }
    }
}

function deMetro(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 pulgada = 1.609 km
            return valor_entrada / 1000;
        }
        case 'milla':{
            // 1 pulgada = 1 milla
            return valor_entrada / 1609;
        }
        case 'pulgada':{
            // 1 pulgada = 1 pulgada
            return valor_entrada * 39.37;
        }
        case 'metro':{
            // 1 pulgada = 1000 metro
            return valor_entrada / 1;
        }
        case 'centimetro':{
            // 1 pulgada = 100000 centimetro
            return valor_entrada * 100;
        }
        case 'milimetro':{
            // 1 pulgada = 1000000 centimetro
            return valor_entrada * 1000;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }

    }
}

function deCentimetro(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 pulgada = 1.609 km
            return valor_entrada / 100000;
        }
        case 'milla':{
            // 1 pulgada = 1 milla
            return valor_entrada / 160900;
        }
        case 'pulgada':{
            // 1 pulgada = 1 pulgada
            return valor_entrada / 2.54;
        }
        case 'metro':{
            // 1 pulgada = 1000 metro
            return valor_entrada / 100;
        }
        case 'centimetro':{
            // 1 pulgada = 100000 centimetro
            return valor_entrada * 1;
        }
        case 'milimetro':{
            // 1 pulgada = 1000000 centimetro
            return valor_entrada * 10;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }

    }
}

function deMilimetro(valor_entrada, unidad_salida){
    switch(unidad_salida){
        case 'kilometro':{
            // 1 pulgada = 1.609 km
            return valor_entrada / 1000000;
        }
        case 'milla':{
            // 1 pulgada = 1 milla
            return valor_entrada / 1.609000000;
        }
        case 'pulgada':{
            // 1 pulgada = 1 pulgada
            return valor_entrada / 25.4;
        }
        case 'metro':{
            // 1 pulgada = 1000 metro
            return valor_entrada / 1000;
        }
        case 'centimetro':{
            // 1 pulgada = 100000 centimetro
            return valor_entrada / 10;
        }
        case 'milimetro':{
            // 1 pulgada = 1000000 centimetro
            return valor_entrada * 1;
        }
        default:{
            console.error('Error en el tipo de medida de unidad');
            return "Error";
        }

    }
}