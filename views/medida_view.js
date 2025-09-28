class MeasureView {
    constructor() {
        this.form = document.getElementById('measure-form');
        this.nameInput = document.getElementById('name');
        this.valueInput = document.getElementById('value');
        this.unitInput = document.getElementById('unit');
        this.tableBody = document.querySelector('#measures-table tbody');
    }

    getFormData() {
        return {
            name: this.nameInput.value,
            value: parseFloat(this.valueInput.value),
            unit: this.unitInput.value
        };
    }

    resetForm() {
        this.form.reset();
    }

    renderMeasures(measures) {
        this.tableBody.innerHTML = '';
        measures.forEach(measure => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${measure.name}</td>
                <td>${measure.value}</td>
                <td>${measure.unit}</td>
                <td><button class="remove-btn" data-id="${measure.id}">Remover</button></td>
            `;
            this.tableBody.appendChild(row);
        });
    }

    bindAddMeasure(handler) {
        this.form.addEventListener('submit', event => {
            event.preventDefault();
            const data = this.getFormData();
            if (data.name && !isNaN(data.value)) {
                handler(data);
            }
        });
    }

    bindRemoveMeasure(handler) {
        this.tableBody.addEventListener('click', event => {
            if (event.target.classList.contains('remove-btn')) {
                const id = parseInt(event.target.getAttribute('data-id'));
                handler(id);
            }
        });
    }
}