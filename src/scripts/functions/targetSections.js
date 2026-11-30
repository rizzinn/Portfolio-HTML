const linkAboutMe = document.getElementById('aboutMe');
const sectionAbout = document.getElementById('section-aboutMe');

linkAboutMe.addEventListener('click', (evento) => {

    evento.preventDefault();

    sectionAbout.scrollIntoView({behavior: "smooth"});

    sectionAbout.focus({preventScroll: "true"});
})