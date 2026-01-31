import { useContext } from "react";
import { ModalContext } from "../context/modal/ModalContext";
import type { ModalProviderValue } from "../context/modal/ModalProvider";

export const useModal = (): ModalProviderValue => {
   return useContext(ModalContext);
}