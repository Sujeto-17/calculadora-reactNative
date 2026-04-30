import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide ='÷',
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0');
    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation = useRef<Operator>(undefined);

    useEffect(() => {
        if(lastOperation.current){
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        }else{
            setFormula(number);
        }
    },[number])

    useEffect(() => {
        // Calcular sub resultado
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`);
    }, [number]);

    // Limpieza
    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    }

    // Cambio de signo
    const toggleSign = () => {
        if(number.includes('-')){
            return setNumber(number.replace('-',''));
        }

        setNumber('-' + number);
    }

    // Eliminar un numero
    const deleteLast = () => {
        let currentSing = '';
        let temporalNumber = number;

        if(number.includes('.')){
            currentSing = '-';
            temporalNumber = number.substring(1)
        }

        if( temporalNumber.length >1){
            return setNumber(currentSing + temporalNumber.slice(0,-1));
        }
        setNumber('0');
    }

    const setLasNumber = () => {

        calculateResult();
        // Calculate result
        if(number.endsWith('.')){
            setPrevNumber(number.slice(0.1))
        }

        setPrevNumber(number)
        setNumber('0')
    }
    // Operaciones
    const divideOperation = () => {
        setLasNumber();
        lastOperation.current = Operator.divide;
    }

    const multiplyOperation = () => {
        setLasNumber();
        lastOperation.current = Operator.multiply;
    }

    const subtractOperation = () => {
        setLasNumber();
        lastOperation.current = Operator.subtract;
    }

    const addOperation = () => {
        setLasNumber();
        lastOperation.current = Operator.add;
    }


    const calculateSubResult = () =>{
        const [fisrtValue, operation, secondValue] = formula.split(' ');
        const num1 = Number(fisrtValue);
        const num2 = Number(secondValue);

        if(isNaN(num2)) return num1;

        switch(operation){
            case Operator.add:
                return num1 + num2;
            case Operator.subtract:
                return num1 - num2;
            case Operator.multiply:
                return num1 * num2;
            case Operator.divide:
                return num1 / num2;

                default:
                    throw new Error(`Operation ${operation} not implemented`);
        }
    }

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);

        lastOperation.current = undefined;
        setPrevNumber('0');
    }
    
    // Validaciones de ceros y puntos y concatenacion
    const buildNumber = (numberString: string) => {
        // Verificar si ya existe el punto decimal
        if(number.includes('.') && numberString === '.') return;

        if (number.startsWith('0') || number.startsWith('-0')){

            if (numberString === '.'){
                return setNumber(number + numberString);
            }

            // Evluar si es otro cero y no hay punto
            if(numberString ==='0' && number.includes('.')){
                return setNumber(number + numberString);
            }

            // Evaluar si es diferente de cero, no hay punto decimal y es el primer numero
            if (numberString !=='0' && !number.includes('.')){
                return setNumber(numberString);
            }

            // Evitar el 000000.00
            if(numberString === '0' && !number.includes('.')){
                return;
            }
        }
        setNumber(number + numberString);
    }

    return{
        // Props
        formula, number, prevNumber,

        // Method
        buildNumber,
        clean,
        toggleSign,
        deleteLast,
        divideOperation,
        multiplyOperation,
        subtractOperation,
        addOperation,
        calculateSubResult,
        calculateResult,
    }
}