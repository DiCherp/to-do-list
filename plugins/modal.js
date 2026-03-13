
function _createModal(){
    const modal = document.createElement('div');
    modal.classList.add('main-modal');
    const overlay = document.createElement('div');
    overlay.classList.add('overlay');
    overlay.id = 'overlay';


    const form = document.createElement('form');
    form.id = 'addNoteForm';
    const formTitle = document.createElement('div');
    formTitle.classList.add('form-title');
    formTitle.textContent = 'NEW NOTE';
 
    const newNoteName = document.createElement('label');
    const newNoteNameInput = document.createElement('input');
    newNoteName.classList.add('new-note-name');
    newNoteNameInput.type = 'text';
    newNoteNameInput.id = 'newNoteName';
    newNoteNameInput.maxLength = '25';
    newNoteNameInput.placeholder = "Input your note...";
    newNoteNameInput.required = true;
    newNoteName.append(newNoteNameInput);


    const buttonGroup = document.createElement('div');
    buttonGroup.classList.add('button-group');
    const submitButton = document.createElement('input');
    const cancelButton = document.createElement('input');
    submitButton.id = 'apply';
    cancelButton.id = 'cancel';
    submitButton.type = 'submit';
    submitButton.value = "APPLY";
    cancelButton.value = 'CANCEL';
    cancelButton.type = 'button';
    buttonGroup.append(cancelButton);
    buttonGroup.append(submitButton);

    form.append(formTitle);
    form.append(newNoteName);
    form.append(buttonGroup);
    modal.append(overlay);
    modal.append(form);
    return modal;
}


$.modal = function(){
    const $modal = _createModal();
    let destroyed = true;
    
    const modal = {
        open(){
            destroyed && document.body.append($modal);
            destroyed = false;
            requestAnimationFrame(() => {
                $modal.classList.add('open');
            })
            return $modal;
        },
        close(){
            $modal.classList.remove('open');
            $modal.classList.add('hide');
            setTimeout(() => {
                if ($modal.parentNode) {
                    $modal.parentNode.removeChild($modal);
                }
                destroyed = true;
            }, 400);
        }
    }
    return modal;
}