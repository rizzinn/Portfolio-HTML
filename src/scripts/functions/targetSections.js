// Target para focar na section sobre mim(about me) ===============================================================================
const linkAboutMe = document.getElementById('aboutMe');
const sectionAbout = document.getElementById('section-aboutMe');
linkAboutMe.addEventListener('click', e => {

    e.preventDefault();

    sectionAbout.scrollIntoView({behavior: "smooth"});

    sectionAbout.focus({preventScroll: true});
})

// Target para focar na section projetos (projects) ===============================================================================
const linkProjects = document.getElementById('projects');
const sectionProjects = document.getElementById('section-projects');
linkProjects.addEventListener('click', e => {
    
    e.preventDefault();

    sectionProjects.scrollIntoView({behavior: "smooth"});

    sectionProjects.focus({preventScroll: true});

});

// Target para focar na section contatos (contacts) ===============================================================================
const linkContact = document.getElementById('contact');
const sectionContact = document.getElementById('section-contact');
linkContact.addEventListener('click', e => {
    
    e.preventDefault();

    sectionContact.scrollIntoView({behavior: "smooth"});

    sectionContact.focus({preventScroll: true})
})