import React,{useState,createContext} from 'react'
// create context
export const sidebarContext = createContext();
const SidbarProvide = ({children}) => {
  // sidebar state
  const [isOpen,setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  }
  return <sidebarContext.Provider value={{isOpen,setIsOpen,handleClose}}>
  {children}
  </sidebarContext.Provider>
}

export default SidbarProvide