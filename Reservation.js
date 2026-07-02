document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    form.addEventListener('submit', function(event) {
      event.preventDefault(); 
  
      const nom = document.getElementById('nom').value;
      const prenom = document.getElementById('prenom').value;
      const tel = document.getElementById('tel').value;
      const nombrePersonnes = document.getElementById('nombrePersonnes').value;
      const confirmation = document.getElementById('confirmation').checked;
  
      if (nom && prenom && tel && nombrePersonnes && confirmation) {
        alert('Votre réservation a été prise en compte.');
        form.reset(); 
      } else {
        alert('Veuillez remplir tous les champs et confirmer votre réservation.');
      }
    });
  });