//carregar a imagem
document.addEventListener('DOMContentLoaded', () => {
const preview = document.getElementById("preview");
const fileInput = document.getElementById("fileInput");

    preview.addEventListener("click", () => {
        fileInput.click();
    });

    fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        preview.style.backgroundImage = url('${e.target.result}');
        preview.textContent = ""; // remove o texto
      };
      reader.readAsDataURL(file);
    }
  });
});


// escolha o tipo da comida 
document.addEventListener('DOMContentLoaded', () => {
    const dropdown = document.getElementById('recipeTypeDropdown');
    const selectedValueDisplay = document.getElementById('selectedValue');
    const dropdownSelectedArea = dropdown.querySelector('.dropdown-selected');
    const dropdownOptions = dropdown.querySelector('.dropdown-options');
    const options = dropdownOptions.querySelectorAll('li');

    let currentSelectedValue = "Tipo da receita"; // Texto padrão
    let currentSelectedDataValue = "";

    // Função para abrir/fechar o dropdown
    function toggleDropdown() {
        const isOpen = dropdown.classList.toggle('open');
        dropdownSelectedArea.setAttribute('aria-expanded', isOpen.toString());

        // Alterna classe 'active' visualmente
        dropdownSelectedArea.classList.toggle('active', isOpen);

        if (isOpen) {
            const selectedOption = dropdownOptions.querySelector('.selected');
            if (selectedOption) {
                selectedOption.focus();
            } else if (options.length > 0) {
                options[0].focus();
            }
        }
    }
    

    // Clique na área selecionada
    dropdownSelectedArea.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleDropdown();
    });

    // Tecla Enter ou Espaço na área selecionada
    dropdownSelectedArea.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleDropdown();
        }
    });

    // Clique nas opções
    options.forEach(option => {
        option.addEventListener('click', () => {
            currentSelectedValue = option.textContent;
            currentSelectedDataValue = option.dataset.value;
            selectedValueDisplay.textContent = currentSelectedValue;

            options.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');

            dropdown.classList.remove('open');
            dropdownSelectedArea.classList.remove('active');
            dropdownSelectedArea.setAttribute('aria-expanded', 'false');
            dropdownSelectedArea.focus();

            console.log("Selected Recipe Type:", currentSelectedDataValue, "(", currentSelectedValue, ")");
        });

        // Navegação por teclado
        option.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                option.click();
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                const next = option.nextElementSibling;
                if (next) next.focus();
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                const prev = option.previousElementSibling;
                if (prev) prev.focus();
            } else if (event.key === 'Escape') {
                dropdown.classList.remove('open');
                dropdownSelectedArea.classList.remove('active');
                dropdownSelectedArea.setAttribute('aria-expanded', 'false');
                dropdownSelectedArea.focus();
            }
        });
    });

    // Fecha ao clicar fora
    document.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target) && dropdown.classList.contains('open')) {
            dropdown.classList.remove('open');
            dropdownSelectedArea.classList.remove('active');
            dropdownSelectedArea.setAttribute('aria-expanded', 'false');
        }
    });

    // Fecha com tecla Esc quando o foco estiver dentro
    dropdown.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && dropdown.classList.contains('open')) {
            dropdown.classList.remove('open');
            dropdownSelectedArea.classList.remove('active');
            dropdownSelectedArea.setAttribute('aria-expanded', 'false');
            dropdownSelectedArea.focus();
        }
    });
});


//coloca a funçao de adicionar ingredientes e remover-los
document.addEventListener('DOMContentLoaded', () => {
    function initIngredientList(newInputId, addBtnId, listId, emptyMsgId, storageKey) {
        const newIngredientTextInput = document.getElementById(newInputId);
        const addIngredientBtn = document.getElementById(addBtnId);
        const ingredientListUl = document.getElementById(listId);
        const emptyListMessage = document.getElementById(emptyMsgId);

        let ingredients = [];

        function renderIngredients() {
            ingredientListUl.innerHTML = '';

            if (ingredients.length === 0) {
                emptyListMessage.style.display = 'block';
            } else {
                emptyListMessage.style.display = 'none';
                ingredients.forEach((ingredient, index) => {
                    const li = document.createElement('li');

                    // Texto do ingrediente
                    const textSpan = document.createElement('span');
                    textSpan.classList.add('ingredient-text');
                    textSpan.textContent = ingredient.text;

                    // Botão para remover ingrediente
                    const deleteBtn = document.createElement('button');
                    deleteBtn.classList.add('delete-ingredient-btn');
                    deleteBtn.innerHTML = '&times;';
                    deleteBtn.setAttribute('aria-label', 'Remover ingrediente');
                    deleteBtn.addEventListener('click', () => {
                        deleteIngredient(index);
                    });

                    li.appendChild(textSpan);
                    li.appendChild(deleteBtn);
                    ingredientListUl.appendChild(li);
                });
            }

            saveIngredients();
        }

        function addIngredient() {
            const text = newIngredientTextInput.value.trim();
            if (text) {
                ingredients.push({ text: text });
                newIngredientTextInput.value = '';
                renderIngredients();
            }
        }

        function deleteIngredient(index) {
            ingredients.splice(index, 1);
            renderIngredients();
        }

        function saveIngredients() {
            localStorage.setItem(storageKey, JSON.stringify(ingredients));
        }

        function loadIngredients() {
            const storedIngredients = localStorage.getItem(storageKey);
            if (storedIngredients) {
                ingredients = JSON.parse(storedIngredients);
            }
        }

        addIngredientBtn.addEventListener('click', addIngredient);
        newIngredientTextInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                addIngredient();
            }
        });

        loadIngredients();
        renderIngredients();
    }

    // Inicializa o primeiro bloco
    initIngredientList(
        'new-ingredient-text-1',
        'add-ingredient-btn-1',
        'ingredient-list-1',
        'empty-list-message-1',
        'recipeIngredients1'
    );

    // Inicializa o segundo bloco
    initIngredientList(
        'new-ingredient-text-2',
        'add-ingredient-btn-2',
        'ingredient-list-2',
        'empty-list-message-2',
        'recipeIngredients2'
    );
});

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnAdicionarReceita');
    btn.addEventListener('click', () => {
        // Captura os ingredientes
        const listaIngredientes = document.querySelectorAll('#ingredient-list-1 li .ingredient-text');
        const ingredientes = Array.from(listaIngredientes).map(span => span.textContent);

        // Captura os passos (como fazer)
        const listaPassos = document.querySelectorAll('#ingredient-list-2 li .ingredient-text');
        const comoFazer = Array.from(listaPassos).map(span => span.textContent);

        // Define os valores nos inputs escondidos
        document.getElementById('ingredientesInput').value = JSON.stringify(ingredientes);
        document.getElementById('comoFazerInput').value = JSON.stringify(comoFazer);

        // Captura o tipo selecionado do dropdown
        const tipoSelecionado = document.querySelector('.dropdown-options .selected');
        if (tipoSelecionado) {
            document.getElementById('tipoSelecionado').value = tipoSelecionado.dataset.value;
        }
    });
});
