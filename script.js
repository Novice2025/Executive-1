document.addEventListener('DOMContentLoaded', () => {
    const sidebarLinks = document.querySelectorAll('.sidebar nav ul li a');
    const tabContents = document.querySelectorAll('.tab-content');
    const addTableBtn = document.getElementById('addTableBtn');
    const tablesContainer = document.getElementById('tablesContainer');

    // --- Tab Switching Logic ---
    function showTab(tabId) {
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        sidebarLinks.forEach(link => {
            link.classList.remove('active-tab');
        });

        const targetTab = document.getElementById(tabId);
        if (targetTab) {
            targetTab.classList.add('active');
            const activeLink = document.querySelector(`.sidebar nav ul li a[href="#${tabId}"]`);
            if (activeLink) {
                activeLink.classList.add('active-tab');
            }
        }
    }

    // Event listeners for sidebar links
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('href').substring(1);
            showTab(tabId);
            // Optional: Update URL hash for direct linking
            history.pushState(null, '', `#${tabId}`);
        });
    });

    // Show initial tab based on URL hash or default to 'intro'
    const initialTab = window.location.hash ? window.location.hash.substring(1) : 'intro';
    showTab(initialTab);

    // --- Dynamic Table Logic (now under #exercises tab) ---
    let tableCount = 0;

    if (addTableBtn && tablesContainer) { // Ensure elements exist before adding listeners
        addTableBtn.addEventListener('click', () => {
            tableCount++;
            const newTableCard = document.createElement('div');
            newTableCard.classList.add('table-card');
            newTableCard.innerHTML = `
                <h3>Training Exercise #${tableCount}</h3>
                <button class="remove-table-button"><i class="fas fa-times"></i> Remove Exercise</button>
                <div class="input-group">
                    <label for="key-title-${tableCount}">Key Title (e.g., "Meeting - Discussing Q3 Budget")</label>
                    <input type="text" id="key-title-${tableCount}" class="key-title-input" placeholder="Provide a concise title for this exercise">
                </div>
                <div class="input-group">
                    <label for="situation-${tableCount}">Situation (Context for the expressions)</label>
                    <input type="text" id="situation-${tableCount}" class="situation-input" placeholder="Describe the scenario (e.g., 'Email to Finance Director')">
                </div>
                <table>
                    <thead>
                        <tr>
                            <th style="width: 35%;">Brazilian Thinking (Literal)</th>
                            <th style="width: 35%;">Native English Logic (Purpose-Driven)</th>
                            <th style="width: 10%;">Star</th>
                            <th style="width: 20%;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><textarea class="brazilian-thinking" placeholder="Your Brazilian intention..."></textarea></td>
                            <td><textarea class="native-english-logic" placeholder="Transform it into a clear purpose..."></textarea></td>
                            <td><button class="star-button"><i class="far fa-star"></i></button></td>
                            <td><button class="copy-row-button"><i class="fas fa-copy"></i> Copy Row</button></td>
                        </tr>
                    </tbody>
                </table>
                <button class="add-row-button"><i class="fas fa-plus"></i> Add Row</button>
                <button class="copy-table-button"><i class="fas fa-copy"></i> Copy Whole Exercise</button>
            `;
            tablesContainer.appendChild(newTableCard);

            // Add event listeners for the new table card
            const removeBtn = newTableCard.querySelector('.remove-table-button');
            removeBtn.addEventListener('click', () => {
                newTableCard.remove();
            });

            const addRowBtn = newTableCard.querySelector('.add-row-button');
            addRowBtn.addEventListener('click', () => {
                const tbody = newTableCard.querySelector('tbody');
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td><textarea class="brazilian-thinking" placeholder="Your Brazilian intention..."></textarea></td>
                    <td><textarea class="native-english-logic" placeholder="Transform it into a clear purpose..."></textarea></td>
                    <td><button class="star-button"><i class="far fa-star"></i></button></td>
                    <td><button class="copy-row-button"><i class="fas fa-copy"></i> Copy Row</button></td>
                `;
                tbody.appendChild(newRow);
                newRow.querySelector('.star-button').addEventListener('click', (e) => toggleStar(e.currentTarget));
                newRow.querySelector('.copy-row-button').addEventListener('click', () => copyRowContent(newRow));
            });

            const copyTableBtn = newTableCard.querySelector('.copy-table-button');
            copyTableBtn.addEventListener('click', () => copyTableContent(newTableCard));

            // Initial row buttons
            newTableCard.querySelector('.star-button').addEventListener('click', (e) => toggleStar(e.currentTarget));
            newTableCard.querySelector('.copy-row-button').addEventListener('click', () => copyRowContent(newTableCard.querySelector('tbody tr')));
        });
    }


    function toggleStar(button) {
        button.classList.toggle('starred');
        const icon = button.querySelector('i');
        if (button.classList.contains('starred')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    }

    function copyRowContent(row) {
        const brazilianThinking = row.querySelector('.brazilian-thinking').value;
        const nativeEnglishLogic = row.querySelector('.native-english-logic').value;
        const isStarred = row.querySelector('.star-button').classList.contains('starred') ? '⭐' : '';

        const textToCopy = `Brazilian Thinking (Literal): ${brazilianThinking}\nNative English Logic: ${nativeEnglishLogic} ${isStarred}`;
        navigator.clipboard.writeText(textToCopy)
            .then(() => alert('Row content copied to clipboard!'))
            .catch(err => console.error('Failed to copy row content: ', err));
    }

    function copyTableContent(tableCard) {
        const keyTitle = tableCard.querySelector('.key-title-input').value;
        const situation = tableCard.querySelector('.situation-input').value;

        let tableText = `Key Title: ${keyTitle}\nSituation: ${situation}\n\n`;

        tableCard.querySelectorAll('tbody tr').forEach(row => {
            const brazilianThinking = row.querySelector('.brazilian-thinking').value;
            const nativeEnglishLogic = row.querySelector('.native-english-logic').value;
            const isStarred = row.querySelector('.star-button').classList.contains('starred') ? '⭐' : '';
            tableText += `Brazilian Thinking (Literal): ${brazilianThinking}\nNative English Logic: ${nativeEnglishLogic} ${isStarred}\n---\n`;
        });

        navigator.clipboard.writeText(tableText)
            .then(() => alert('Exercise content copied to clipboard!'))
            .catch(err => console.error('Failed to copy exercise content: ', err));
    }
});