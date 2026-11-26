import { projects } from "./data.js"

export function createCard() {
    return projects.map(p => `
        <article class="cardProjects">
                <img src="${p.image}"/>
                <div class="desc">
                  <p>${p.description}</p>
                  <div>
                    <span></span>
                    <a href="${p.link}"> Here is the link of the project</a>
                  </div>
                </div>
              </article>
    `).join('');
}