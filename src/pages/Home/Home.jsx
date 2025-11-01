import React from "react";

function Home({nom}) {
  return (
    <div className="container mt-5">
      <h1 className="text-center">
        Bienvenue dans le système de gestion des étudiants 
      </h1>
      <h2>salut {nom} </h2>
      <p className="text-center text-muted">
        Utilisez la barre de navigation pour gérer les étudiants, ajouter de
        nouveaux inscrits ou consulter les statistiques.
      </p>
    </div>
  );
}

export default Home;
