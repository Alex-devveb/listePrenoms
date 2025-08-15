/*********************************************************/
document.addEventListener("DOMContentLoaded", () => {
  let prenoms = JSON.parse(sessionStorage.getItem("prenoms")) || [];
  let indexEnEdition = null; // Pour savoir si on modifie un prénom existant

  const input = document.getElementById("prenom");
  const bouton = document.getElementById("ajouter");
  const liste = document.getElementById("liste");

  function sauvegarder() {
    sessionStorage.setItem("prenoms", JSON.stringify(prenoms));
  }

  function afficherListe() {
    liste.innerHTML = "";
    prenoms.forEach((prenom, index) => {
      const li = document.createElement("li");
      li.textContent = prenom;

      const btns = document.createElement("div");
      btns.className = "btns";

      // 🔹 Bouton modifier
      const btnEdit = document.createElement("button");
      btnEdit.className = "edit-btn";
      btnEdit.textContent = "✏️";
      btnEdit.addEventListener("click", () => {
        input.value = prenom;
        indexEnEdition = index;
        bouton.textContent = "Modifier";
        input.focus();
      });

      // 🔹 Bouton supprimer
      const btnSup = document.createElement("button");
      btnSup.className = "delete-btn";
      btnSup.textContent = "❌";
      btnSup.addEventListener("click", () => {
        prenoms.splice(index, 1);
        sauvegarder();
        afficherListe();
      });

      btns.appendChild(btnEdit);
      btns.appendChild(btnSup);
      li.appendChild(btns);
      liste.appendChild(li);
    });
  }

  function ajouterOuModifier() {
    const prenom = input.value.trim();
    if (!prenom) return alert("Veuillez entrer un prénom.");
    if (indexEnEdition === null) {
      // 🔹 Ajout
      if (prenoms.includes(prenom))
        return alert("Ce prénom est déjà dans la liste.");
      prenoms.push(prenom);
    } else {
      // 🔹 Modification
      if (prenoms.includes(prenom) && prenoms[indexEnEdition] !== prenom) {
        return alert("Ce prénom existe déjà.");
      }
      prenoms[indexEnEdition] = prenom;
      indexEnEdition = null;
      bouton.textContent = "Ajouter";
    }
    sauvegarder();
    afficherListe();
    input.value = "";
    input.focus();
  }

  bouton.addEventListener("click", ajouterOuModifier);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") ajouterOuModifier();
  });

  afficherListe();
});
