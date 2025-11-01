import React from "react";
import { Table } from "react-bootstrap";


function Studentlist({ etudiants, setEtudiants }) {

    const Handledelete =(id)=>{
        if(window.confirm("supprimer ce etudiant?")){
            const etudiant = etudiants.filter((i) => i.id!==id)
            setEtudiants(etudiant);
        }
    }
    return (
        <>
            <div className="container mt-5">
                <h2 className="mb-4 text-center">Liste des Étudiants</h2>
                <Table striped bordered hover responsive>
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Prénom</th>
                            <th>Filière</th>
                            <th>Note</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {etudiants.map((etudiant) => (
                            <tr key={etudiant.id}>
                                <td>{etudiant.id}</td>
                                <td>{etudiant.nom}</td>
                                <td>{etudiant.prenom}</td>
                                <td>{etudiant.module}</td>
                                <td>{etudiant.note}</td>
                                <td><button onClick={()=>Handledelete(etudiant.id)}>Supprimer</button></td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </>
    )
}


export default Studentlist;