import { useState } from "react";
import { ModalContext } from "./ModalContext";

export type ModalProviderValue = {
   show: boolean,
   openModal: () => void,
   closeModal: () => void
}

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {

   const [show, setShow] = useState(false);

   const value:ModalProviderValue = {
      show,
      openModal: () => setShow(true),
      closeModal: () => setShow(false),
   }

   return (
      <ModalContext.Provider value={value}>
         {children}
      </ModalContext.Provider>
   );
}
