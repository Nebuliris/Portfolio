const intro = document.querySelector('.intro');

document.querySelector('.voyager').addEventListener('click', () => {
  document.body.classList.add('voyage');
  localStorage.setItem('voyage', 'fait');
  setTimeout(() => intro.remove(), 2900);
});

const onglets = document.querySelectorAll('.onglets button');
const panneaux = document.querySelectorAll('.panneau');

onglets.forEach(bouton => {
  bouton.addEventListener('click', () => {
    onglets.forEach(b => b.classList.toggle('actif', b === bouton));
    panneaux.forEach(p => p.hidden = p.id !== bouton.dataset.panneau);
  });
});

document.querySelector('.revoir').addEventListener('click', () => {
  localStorage.removeItem('voyage');
  location.reload();
});
