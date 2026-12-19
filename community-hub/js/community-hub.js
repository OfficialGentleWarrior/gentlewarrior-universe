const views=Array.from(document.querySelectorAll('[data-view]'));
const navLinks=Array.from(document.querySelectorAll('[data-view-link]'));
const validViews=new Set(views.map(view=>view.dataset.view));
const pageTitles={overview:'Overview',quests:'Quests',hall:'Hall of Warriors',profile:'Warrior Profile',gaming:'Gaming Hub'};
function renderView(moveFocus=false){const requested=location.hash.slice(1);const active=validViews.has(requested)?requested:'overview';views.forEach(view=>{view.hidden=!(view.dataset.view===active);});navLinks.forEach(link=>{if(link.dataset.viewLink===active){link.setAttribute('aria-current','page');}else{link.removeAttribute('aria-current');}});document.title=pageTitles[active]+' | Gentle Warrior Community Hub';window.scrollTo(0,0);if(moveFocus){const heading=document.getElementById(active).querySelector('h1');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}}
document.querySelectorAll('a[href]').forEach(link=>{link.addEventListener('click',event=>{const hash=link.getAttribute('href');if(hash.startsWith('#')&&validViews.has(hash.slice(1))){event.preventDefault();if(location.hash===hash){renderView(true);}else{location.hash=hash;}}});});
window.addEventListener('hashchange',()=>renderView(true));
const authDialog=document.getElementById('auth-dialog');
document.querySelectorAll('[data-auth]').forEach(button=>{button.addEventListener('click',()=>{if(authDialog.open===false){authDialog.showModal();}});});
renderView();

const questTabs=Array.from(document.querySelectorAll('[data-quest-tab]'));
const questCategories=Array.from(document.querySelectorAll('[data-quest-category]'));
function showQuestCategory(category){questTabs.forEach(tab=>{tab.setAttribute('aria-pressed',String(tab.dataset.questTab===category));});questCategories.forEach(panel=>{panel.hidden=!(panel.dataset.questCategory===category);});}
questTabs.forEach(tab=>{tab.addEventListener('click',()=>showQuestCategory(tab.dataset.questTab));});
showQuestCategory('legacy');

const hallTabs=Array.from(document.querySelectorAll('[data-hall-tab]'));
const hallPeriods=Array.from(document.querySelectorAll('[data-hall-period]'));
function showHallPeriod(period){hallTabs.forEach(tab=>{tab.setAttribute('aria-pressed',String(tab.dataset.hallTab===period));});hallPeriods.forEach(panel=>{panel.hidden=!(panel.dataset.hallPeriod===period);});}
hallTabs.forEach(tab=>{tab.addEventListener('click',()=>showHallPeriod(tab.dataset.hallTab));});
showHallPeriod('weekly');

const idViewerDialog=document.getElementById('id-viewer-dialog');
const idViewerContent=document.getElementById('id-viewer-content');
document.querySelectorAll('[data-expand-id]').forEach(button=>{button.addEventListener('click',()=>{const original=document.querySelector('#profile .warrior-id-preview');if(original&&idViewerDialog.open===false){const preview=original.cloneNode(true);preview.removeAttribute('id');preview.querySelectorAll('[id]').forEach(element=>element.removeAttribute('id'));idViewerContent.replaceChildren(preview);idViewerDialog.showModal();}});});
idViewerDialog.addEventListener('close',()=>idViewerContent.replaceChildren());
