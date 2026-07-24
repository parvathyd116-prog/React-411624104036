
import MyCounter from "./Counter";
import {Add} from './Math'
// import First from './First'
import {Routes,Route} from 'react-router-dom'
function App() {
  return (
    <>
    <Navbar/>
   <Routes>
    <Route path='/Counter' element={<MyCounter/>}/>
    {/* <Route path='/First' element={<Fisrt/>}/> */}
    <Route path='*' element={<h1>Incorrect Routes</h1>}/>
   </Routes>
    
    </>
  );
}

export default App;
