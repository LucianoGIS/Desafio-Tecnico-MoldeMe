class MeasureController {
    constructor() {
        this.measures = []; // O estado da nossa aplicação (Model)
        this.view = new MeasureView();

        this.view.bindAddMeasure(this.handleAddMeasure.bind(this));
        this.view.bindRemoveMeasure(this.handleRemoveMeasure.bind(this));

        this.updateView();
    }

    handleAddMeasure(data) {
        const newMeasure = new Measure(data.name, data.value, data.unit);
        this.measures.push(newMeasure);
        this.updateView();
        this.view.resetForm();
    }

    handleRemoveMeasure(id) {
        this.measures = this.measures.filter(measure => measure.id !== id);
        this.updateView();
    }

    updateView() {
        this.view.renderMeasures(this.measures);
    }
}