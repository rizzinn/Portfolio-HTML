import { projects } from "./data.js"

export function createCard() {
    return projects.map(p => `
        <article class="cardProjects">
                <img src="${p.image}"/>
                <div class="desc">
                  <p>${p.description}</p>
                  <div>
                    ${p.stacks.map(stack => `<span>${stack}</span>`).join('')}
                    <a href="${p.link}"> Here is the link of the project</a>
                  </div>
                </div>
              </article>
    `).join('');
}