import "./Modal.css"

interface ModalProps {
   show: boolean;
   onClose: () => void;
}


export const Modal = ({ show, onClose }: ModalProps) => {

   if (!show) {
      return <></>;
   }
   
   return (
      <div className="modal-container">
         <div className="modal-content">
            <h2>Modal Title</h2>
            <p>This is a modal dialog.</p>
            <button className="close-button" onClick={onClose}>Close</button>
         </div>
      </div>
   )
}