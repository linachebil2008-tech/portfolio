/* script.js : validation du formulaire + interaction personnalisée */

document.addEventListener('DOMContentLoaded', function () {
  
  /* ===== Interaction n° 0 : mode sombre / clair (mémorisé avec localStorage) ===== */
  var bouton = document.getElementById('theme-toggle');
  var racine = document.documentElement;

  function appliquerTheme(theme) {
    racine.setAttribute('data-theme', theme);
    bouton.textContent = theme === 'dark' ? '☀️ Mode clair' : '🌙 Mode sombre';       
  }

  var themeSauvegarde = 'light';
  try { themeSauvegarde = localStorage.getItem('theme') || 'light'; } catch (e) {}
  appliquerTheme(themeSauvegarde);

  bouton.addEventListener('click', function () {
    var nouveau = racine.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    appliquerTheme(nouveau);
    try { localStorage.setItem('theme', nouveau); } catch (e) {}
  });

  /* ===== Validation du formulaire de contact ===== */
  var form = document.getElementById('form-contact');
  if (!form) return; // on n'est pas sur la page contact

  var confirmation = document.getElementById('confirmation');
  var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Affiche ou efface le message d'erreur sous un champ
  function erreur(id, message) {
    var champ = document.getElementById(id);
    document.getElementById('err-' + id).textContent = message;
    champ.classList.toggle('invalide', message !== '');
    return message === '';
  }

  function valider() {
    var ok = true;
    ['nom', 'prenom'].forEach(function (id) {
      var vide = document.getElementById(id).value.trim() === '';
      ok = erreur(id, vide ? 'Ce champ est obligatoire.' : '') && ok;
    });

    var email = document.getElementById('email').value.trim();
    var msgEmail = email === '' ? 'Ce champ est obligatoire.' : (!regexEmail.test(email) ? "Le format de l'email n'est pas valide." : '');
    ok = erreur('email', msgEmail) && ok;

    ok = erreur('objet', document.getElementById('objet').value === '' ? 'Choisis un objet.' : '') && ok;

    var message = document.getElementById('message').value.trim();
    var msgMessage = message === '' ? 'Ce champ est obligatoire.' : (message.length < 20 ? 'Le message doit contenir au moins 20 caractères (' + message.length + '/20).' : '');
    ok = erreur('message', msgMessage) && ok;
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    confirmation.hidden = true;
    if (valider()) {
      confirmation.hidden = false; // message de confirmation
      form.reset();                // formulaire vidé
    }
  });
});
