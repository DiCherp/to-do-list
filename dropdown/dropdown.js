const selector = document.querySelector('.selector-body');
const dropdown = document.querySelector('.dropdown-menu')
const dropdownList = document.querySelector('.dropdown-list');

let currentDropdown = 'All';




const filterTypes = [
    {id: 'all', content: 'All'},
    {id: 'compl', content: 'Complete'},
    {id: 'incompl', content: 'Incomplete'}
]

dropdown.addEventListener('click', newDropdownVisibility)


selector.addEventListener('click', changeDropdownVisibility);

function _createDropdownList(elems){
    elems.forEach(el => {
        const li = document.createElement('li');
        li.classList.add('dropdown-list-item');
        li.textContent = el.content;
        li.dataset.id = el.id;

        dropdownList.append(li);
    });
}

function changeDropdownVisibility(){
    dropdown.classList.toggle('active');    
}

function setNewDropdownName(currentDropdown){
    selector.textContent = currentDropdown;
}

function newDropdownVisibility(event){
    const li = event.target.closest('li');
    if (!li) return;

    currentDropdown = li.dataset.id; 
    setNewDropdownName(li.textContent);

    let filtered;

    if (currentDropdown === 'all') {
        filtered = tasks;
    } 
    else if (currentDropdown === 'compl') {
        filtered = tasks.filter(task => task.completed);
    } 
    else {
        filtered = tasks.filter(task => !task.completed);
    }

    renderTasks(filtered);
    dropdown.classList.remove('active');
}

_createDropdownList(filterTypes);
setNewDropdownName(currentDropdown);