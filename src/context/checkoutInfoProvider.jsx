import { router } from 'expo-router';
import { Children, createContext, useContext, useState } from 'react';

const CheckoutContext = createContext();

export default function CheckoutProvider({ children }) {
  const [personalInfo, setPersonalInfo] = useState();
  const [paymentInfo, setPaymentInfo] = useState();
  const onSubmit = () => {
    // send to database

    // set the data to undefined
    setPersonalInfo(undefined);
    setPaymentInfo(undefined);
    // go back
    router.dismissAll();
    router.back();
  };
  return (
    <CheckoutContext.Provider
      value={{ setPersonalInfo, setPaymentInfo, personalInfo, paymentInfo, onSubmit }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export const useCheckoutContext = () => {
  return useContext(CheckoutContext);
};
