import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import NavbarEtudiant from './Layout/Navbar';
import Home from './pages/Home/Home';
import StudentList from './pages/Etudiant/StudentList'
import { useState, useEffect } from "react";

function App() {
   const [etudiants, setEtudiants] = useState([
    { id: 1, nom: "Marouane", prenom: "Riahi", module: "Informatique", note: 17 },
    { id: 2, nom: "Sara", prenom: "El Fassi", module: "Mathématiques", note: 15 },
    { id: 3, nom: "Youssef", prenom: "Bennani", module: "Physique", note: 18 },
  ]);

  useEffect(()=>{
    const save = localStorage.getItem("etudiants");
    if (save){
      setEtudiants(JSON.parse(save));
    }
  },[]);
  return (
    <>
      <Router>
        <NavbarEtudiant />
        <Routes>
          <Route path="/" element={<Home nom="marouane" />}></Route>
          <Route path="/list" element={<StudentList etudiants={etudiants} setEtudiants={setEtudiants} />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
