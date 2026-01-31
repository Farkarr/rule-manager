import './App.css'
import type { GroupNode } from './models/rules'
import { RuleManager } from './components/RuleManager/RuleManager'
import { ModalProvider } from './context/modal/ModalProvider';

const STORAGE_KEY = "savedRules";

function App() {

   let raw = localStorage.getItem(STORAGE_KEY);
   if (!raw) {
       raw = JSON.stringify({
         type: "group",
         op: "AND",
         children: []
       });
   };
   const parsed = JSON.parse(raw) as GroupNode;

   return (
      <div className="main-container">
         <div className="main-content">
            <ModalProvider>
               <RuleManager conditions={parsed}/>
            </ModalProvider>
         </div>
      </div>
   )
}

export default App
