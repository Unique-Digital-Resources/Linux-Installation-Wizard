const languages = [
    "English (US)", "English (UK)", "German", "French", "Spanish",
    "Italian", "Portuguese (Brazil)", "Russian", "Japanese",
    "Chinese (Simplified)", "Korean", "Hindi", "Arabic",
    "Dutch", "Polish", "Turkish", "Vietnamese", "Thai",
    "Swedish", "Norwegian", "Danish", "Finnish", "Greek", "Czech",
    "Hungarian", "Romanian", "Ukrainian", "Bulgarian", "Croatia"
];

function setupLanguageSelector(inputId, listId, defaultLang) {
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);

    function render(filterText = "") {
        list.innerHTML = "";
        const filtered = languages.filter(lang =>
            lang.toLowerCase().includes(filterText.toLowerCase())
        );

        if(filtered.length === 0) {
            const li = document.createElement('li');
            li.className = 'lang-item';
            li.style.color = '#565f89';
            li.textContent = "No languages found";
            list.appendChild(li);
            return;
        }

        filtered.forEach(lang => {
            const li = document.createElement('li');
            li.className = 'lang-item';
            if(lang === defaultLang) li.classList.add('selected');
            li.textContent = lang;
            li.addEventListener('click', () => {
                document.querySelectorAll(listId + ' .lang-item').forEach(i => i.classList.remove('selected'));
                li.classList.add('selected');
            });
            list.appendChild(li);
        });
    }

    input.addEventListener('input', (e) => render(e.target.value));
    render();
}

setupLanguageSelector('lang-input-1', 'lang-list-1', "English (US)");
setupLanguageSelector('lang-input-2', 'lang-list-2', "English (US)");
setupLanguageSelector('lang-input-3', 'lang-list-3', "German");
