import { createContext } from "react";
import type { ModalProviderValue } from "./ModalProvider";

export const ModalContext = createContext<ModalProviderValue>({
   show: false,
   openModal: () => {},
   closeModal: () => {}
});


