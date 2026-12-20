import { createContext, useContext, useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

import Payment from './Components/Payment'
import PayPal from './Components/PayPal'

import Payment2 from './Components/Payment2'
import PayPal2 from './Components/PayPal2'

// * da izmenimo: kako bi ostale kompnete za bilu kakvu stvar, ako zelite da neka druga komponenta vidi neki podatak ukljucijuci i context: MI MORAMO EXPORTOVATI ***

// * KONTEXT U KOME SVI IMAJU PRISTUP, DA BI DRUGE KOMPONENTE IMALE PRISTUP TOME MI PRAVIMO NASEG: PROVIDERA / VREDONOST PROVIDERA ZAVISI OD STATE: AKO SE NAMA PROMENI STATE: PROVAJDER CE RECI: RIFRESUJ KOMPONENTE KOJE KORISTI OVAJ STATE I ISPISI TE NOVE PODATKE *

// * PRAVIMO PROVIDRA: ULAGA MI JE DA DOZVOLI: PAYMENTU I PAYPALU, NASIM CHILD KOMPONENTAMA DA IMAJU PRISTUP OVOM CONTEXTU: U PREVODU: ELEMENT KOJI GOVORI NJEGOVIM CHILDOVIMA, DA ONI IMAJU PROSTUP TOM CONTEXTU * // * NAPRAVILI SMO CurrencyContext: mi sa providerom govorimo: bilo koja komponentama koja se nalazi ispod ima pristup **

// export const CurrencyContext = createContext("USD");

// * resenje: 
// export const AmountContext = createContext(0);


// * domaci nasledjivanje *
function App() {

    // * obrisali smo currency zato sto: zato sto imamo CurrencyContext (koji mi mozemo da pristupimo)
    // const currency = "USD"
    
    // console.log(CurrencyContext);

    // ** tradicionalan pristup / napravili smo state *
    // * kako da mi state prosledimo kao context * / KADA SE KLIKNE NA DUGME PROMENI STE STATE * / napravili smo state 

    // const [currency, setCurrency] = useState("USD");

    // * resenje:
    // * const [amount, setAmount] = useState(0);

    // * metoda za button *
    // * kada se klikne na dugme: promeni se state : onClick={updateCurrency } **
    // * resenje select ** neki novi currency (currency)

    // * context mozemo da zamislimo kao: podatak u kome svi imaju pristup * / da bi druge komponente imale pristup tome: pravimo Provider ** // ako nam se promeni state Provider ce reci: RIFRESUJ mi komponente koje koriste ovaj state i ispisi NOVE PODATKE ** mi kada stavimo nas state u value={{currency, updateCurrency}}  on ce znati odmah automatsklui da aurira u svim ostalim komponentama **
    
    // ? const [currency, setCurrency] = useState("USD")
    // ? resenje selecta: da promenimo logiku da prihvata (currency)

    

    // const updateCurrency = (currency) => {
        // console.log("Update called")
        // CurrencyContext = "Euro"
        // setCurrency("EURO"); // * cisto da ga updateujemo *
        // setCurrency(currency)
        // console.log(currency)
    // };

    // * reseenje: updateAmount / * const [amount, setAmount] = useState(0)  
    // const updateAmount = (value) => {
        // setAmount(100)
        // setAmount(value)
        // console.log(amount)
    // }

    // * vezba:
    // **
    // * 1. Context amount - korisnik preko inputa da unese neku vrednost: input -> 1 - 999999 
    // * i input koji ce: menjati taj kontekst 
    //*

    // *      da prihvata (value)
    

    // const updateAmount = (value) => {
        // setAmount(100);
        // setAmount(value);
        // console.log(amount);
    // }

    // * vezba: kako da mi prosledimo amountContext dpo PayPala: kao sto smo currencyContext tako i AmountContext da prosledimo *


    // * domaci: -> Select: da izaberemo currency(valta: USD, EUR, GBP, RUB) ***
    // * na stranici PayPal: mi treba da uzmemo: PayPal -> amount * (ta valuta(USD(110 npr))) **


    // * prosledjivanje stata *
    // * pristup updateCurrency: value={{currency, updateCurrency}} **
    // * Provider value={{currency, updateCurrency}} : rekli smo Provideru: da se prosledjuje nas STAE I updateCurrency i na osnovu toga kada menjamo euro on ima pristup tim podatcima ***

    return (
        <>
            {/* Provider: nesto kao element koji govori: njegovim childovima, mi sa Providerom govorimo: bilko koja komp[onenta koja es nalazi ispod ima pristup ovome */}
            {/* <CurrencyContext.Provider value={{currency, updateCurrency}} > */}

                {/* kako se prosledjuje vise contexta  */}
                {/* <AmountContext.Provider value={{amount, updateAmount}}> */}
                    {/* <Payment2  /> */}
                {/* </AmountContext.Provider> */}

                {/* <input type="text" onInput={ (e) => updateAmount(e.target.value)} /> */}

                {/* resenje za select */}
                {/* <select onChange={ (e) => updateCurrency(e.target.value) } >
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="RUB">RUB</option>
                    <option value="GBP">GBP</option>
                </select> */}

                {/* kada se klikne na dugme: onClick={updateCurrency} DA SE UPDEJTUJE METODA: updateCurrency */}
                {/* <button onClick={updateCurrency} >Change currency</button> */}
            {/* </CurrencyContext.Provider> */}

            {/* resenje: nasledjivanje  // prosledjivanje: currency={currency */}
            {/* <Payment2 currency={currency} /> */}


        





            {/* <button onClick={updateCurrency} >Change currency</button> */}

            {/* <CurrencyContext.Provider value={{currency, updateCurrency}} > */}
                {/* resenje: prosledjivanje vise contexta */}
                {/* <AmountContext.Provider value={{amount, updateAmount}} > */}
                    {/* <Payment /> */}
                {/* </AmountContext.Provider> */}

                {/* ? resenje */}
                {/* <input type="text"onInput={ (e) => updateAmount(e.target.value)} /> */}

                {/* resenje select:  */}
                {/* <select onChange={ (e) => updateCurrency(e.target.value)} >
                    <option value="EUR">EUR</option>
                    <option value="GRB">GRB</option>
                    <option value="RUB">RUB</option>
                    <option value="USD">USD</option>
                </select> */}

                {/* <button onClick={updateCurrency }>Change currency</button> */}

            {/* </CurrencyContext.Provider> */}


        </>
    )
}

export default App;
