const $ = (id) => document.getElementById(id);
const d = portfolioData;
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('heroName').textContent=d.name;
$('heroHeadline').textContent=d.headline;
$('heroLocation').textContent=(d.location||'').toUpperCase();
$('availability').textContent=d.availability||'';
document.querySelectorAll('.resume-link,.resume-download,.nav-resume').forEach(a=>a.href=d.resume);
$('aboutGreeting').textContent=`Hello, I'm ${d.name}`;
$('aboutText').textContent=d.about;
$('aboutMore').textContent=d.aboutMore || 'I enjoy learning new technologies, solving practical problems and turning ideas into useful digital experiences.';
// Shared profile image: configure the path and crop in data.js.
// Static hosting cannot save an image selected in a visitor's browser for everyone;
// place the file in assets/ and set portfolioData.profilePhoto to its path.
const profilePhoto=$('profilePhoto'), orbInitials=$('orbInitials');
if(d.profilePhoto){
  profilePhoto.style.objectPosition=d.profilePhotoPosition||"50% 35%";
  const zoom=Math.min(1.3,Math.max(1,Number(d.profilePhotoZoom)||1));
  profilePhoto.style.transform=`scale(${zoom})`;
  profilePhoto.onload=()=>{profilePhoto.hidden=false;orbInitials.hidden=true;};
  profilePhoto.onerror=()=>{profilePhoto.hidden=true;orbInitials.hidden=false;console.warn("Profile image not found. Add it at:",d.profilePhoto);};
  profilePhoto.src=d.profilePhoto;
}
const socialHTML=(d.socials||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join('');
$('heroSocials').innerHTML=socialHTML;
$('footerSocials').innerHTML=socialHTML;
$('skillsGrid').innerHTML=d.skills.map(s=>`<article class="skill-card"><h3>${esc(s.title)}</h3><div class="chips">${s.items.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></article>`).join('');
$('experienceList').innerHTML=d.experience.map(e=>`<article class="timeline-item"><div class="timeline-card"><h3>${esc(e.role)} — ${esc(e.organization)}</h3><div class="date">${esc(e.dates)}</div>${e.context?`<p class="entry-context">${esc(e.context)}</p>`:''}${e.points?.length?`<ul>${e.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}</div></article>`).join('');
let allProjects=[...(d.projects||[])];
const symbolFor=(name='')=>{const n=name.toLowerCase();if(/health|blood|medical|disease|heart/.test(n))return '✚';if(/travel|wander|airbnb/.test(n))return '⌁';if(/chat|ai|bot|llm/.test(n))return '✳';if(/data|analysis|dashboard/.test(n))return '▥';if(/web|portfolio|site/.test(n))return '⌘';return '◇'};
function projectCard(p){return `<article class="project-card" data-search="${esc([p.name,p.description,(p.tech||[]).join(' '),p.category].join(' ').toLowerCase())}"><div class="project-art ${esc(p.accent||'')}" aria-hidden="true"><span>${esc(p.symbol||symbolFor(p.name))}</span></div><div class="project-content"><small>${esc(p.category||'GITHUB REPOSITORY')}</small><h3>${esc(p.name)}</h3><p>${esc(p.description||'Public repository on GitHub. Open the repository to explore its source code and documentation.')}</p><div class="project-tech">${(p.tech||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="project-links"><a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></article>`}
function renderProjects(){ $('projectGrid').innerHTML=allProjects.map(projectCard).join('');filterProjects(); }
function filterProjects(){const q=($('projectSearch').value||'').trim().toLowerCase();let shown=0;document.querySelectorAll('.project-card').forEach(card=>{const yes=!q||card.dataset.search.includes(q);card.hidden=!yes;if(yes)shown++});$('projectCount').textContent=`${shown} project${shown===1?'':'s'}`;}
renderProjects();$('projectSearch').addEventListener('input',filterProjects);
$('educationCard').innerHTML=`<h3>${esc(d.education.institution)}</h3><p>${esc(d.education.degree)}</p><p>${esc(d.education.location)} · ${esc(d.education.dates)}</p><div class="cgpa">CGPA: ${esc(d.education.cgpa)}</div>`;
$('achievements').innerHTML=d.achievements.map(a=>`<li>${esc(a)}</li>`).join('');
$('certifications').innerHTML=(d.certifications||[]).map(c=>`<article class="certification-card"><h4>${esc(c.name)}</h4><p>${esc(c.issuer)}</p></article>`).join('');
$('contactDetails').innerHTML=`<a href="mailto:${esc(d.email)}">${esc(d.email)}</a><a href="tel:${esc(d.phone.replace(/\s/g,''))}">${esc(d.phone)}</a><span>${esc(d.location)}</span>`;
$('year').textContent=new Date().getFullYear();
$('themeToggle').addEventListener('click',()=>{const light=document.body.classList.toggle('light');$('themeToggle').setAttribute('aria-pressed',String(light));});
function setNav(open){$('nav').classList.toggle('open',open);$('hamburger').setAttribute('aria-expanded',String(open));}
$('hamburger').addEventListener('click',()=>setNav(!$('nav').classList.contains('open')));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false);});

// Load public repositories from the GitHub profile. Featured resume projects remain curated in data.js.
(async()=>{const status=$('repoStatus');const username=d.githubUsername;if(!username){status.textContent='Add your GitHub username in data.js to load your public repositories automatically.';return;}try{let repos=[];for(let page=1;page<=3;page++){const response=await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=100&page=${page}`);if(!response.ok)throw new Error(`GitHub API returned ${response.status}`);const batch=await response.json();repos.push(...batch);if(batch.length<100)break;}const existing=new Set(allProjects.map(p=>(p.github||'').replace(/\.git$/,'').toLowerCase()));const extra=repos.filter(r=>!r.fork&&!r.archived&&r.name.toLowerCase()!==`${username.toLowerCase()}.github.io`&&!existing.has(r.html_url.replace(/\.git$/,'').toLowerCase())).map(r=>({name:r.name.replace(/[-_]/g,' '),category:(r.language||'GITHUB REPOSITORY').toUpperCase(),description:r.description||'Public repository on GitHub. Open the repository to explore its source code and documentation.',tech:[r.language||'Source code',...(r.topics||[]).slice(0,5)],github:r.html_url,symbol:symbolFor(r.name)}));allProjects=[...allProjects,...extra];renderProjects();status.textContent=`Loaded ${extra.length} additional public repositories from GitHub. Featured projects are shown first; use search to filter the collection.`;}catch(err){status.textContent='Could not fetch GitHub repositories automatically. Featured projects remain available; use the GitHub link to browse the complete profile.';}})();
// Build the flowing purple/magenta ribbon with a family of offset Bezier curves.
const waveGroup=document.getElementById('wavePaths');if(waveGroup){let paths='';for(let i=0;i<30;i++){const o=i*6.3;paths+=`<path d="M -20 ${590-o*.35} C 190 ${350-o*.12} 245 ${660-o*.1} 430 ${430-o*.1} S 760 ${650-o*.08} 900 ${390-o*.1} S 1120 ${-10+o*.2} 1620 ${190+o*.3}"/>`;}waveGroup.innerHTML=paths;}
