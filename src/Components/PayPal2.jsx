
import { useContext } from "react";
// import { AmountContext, CurrencyContext } from "../App";


const PayPal2 = () => {

    const currency = useContext(CurrencyContext);
    // console.log(currency)
    //  da ga usejemo
    const amount = useContext(AmountContext);

    // * da updejtuje i PayPalu
    // console.log(currency, amount);

    // * kako da se ispisu podatci: currency je objekat; i currency imate currency *
    // ? zasto puca sa currency: currency je objekat i vi u currency imate currency *
    // * resenje: 
    return <p>{ currency.currency }, { amount.amount } </p>
}

// const PayPal2 = ({currency}) => {
//     console.log("PayPal2 " + currency)
//     return <p>PayPal2</p>
// }

export default PayPal2;