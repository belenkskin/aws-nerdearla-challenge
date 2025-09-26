class StudyPlanManager {
    constructor() {
        this.subjects = [];
        this.initializeEventListeners();
        this.loadFromStorage();
        this.updateVisualization();
    }

    initializeEventListeners() {
        document.getElementById('addSubjectBtn').addEventListener('click', () => this.showAddForm());
        document.getElementById('saveSubjectBtn').addEventListener('click', () => this.saveSubject());
        document.getElementById('cancelBtn').addEventListener('click', () => this.hideAddForm());
        document.getElementById('loadExampleBtn').addEventListener('click', () => this.loadExample());
    }

    showAddForm() {
        document.getElementById('addSubjectForm').style.display = 'block';
    }

    hideAddForm() {
        document.getElementById('addSubjectForm').style.display = 'none';
        this.clearForm();
    }

    clearForm() {
        document.getElementById('subjectName').value = '';
        document.getElementById('subjectYear').value = '';
        document.getElementById('subjectRequirements').value = '';
    }

    saveSubject() {
        const name = document.getElementById('subjectName').value.trim();
        const year = parseInt(document.getElementById('subjectYear').value);
        const requirementsText = document.getElementById('subjectRequirements').value.trim();
        
        if (!name || !year) {
            alert('Por favor completa nombre y año');
            return;
        }

        const requirements = requirementsText ? 
            requirementsText.split(',').map(req => req.trim()).filter(req => req) : [];

        const subject = {
            id: Date.now(),
            name,
            year,
            requirements,
            status: 'pendiente'
        };

        this.subjects.push(subject);
        this.saveToStorage();
        this.updateVisualization();
        this.hideAddForm();
    }

    loadExample() {
        this.subjects = [
            { id: 1, name: 'Matematica 1', year: 1, requirements: [], status: 'aprobada' },
            { id: 2, name: 'Pensamiento logico', year: 1, requirements: [], status: 'pendiente' },
            { id: 3, name: 'Matematica 2', year: 2, requirements: ['Matematica 1'], status: 'pendiente' },
            { id: 4, name: 'Fisica 1', year: 2, requirements: ['Matematica 1', 'Pensamiento logico'], status: 'pendiente' }
        ];
        this.saveToStorage();
        this.updateVisualization();
    }

    toggleSubjectStatus(subjectId) {
        const subject = this.subjects.find(s => s.id === subjectId);
        if (subject) {
            subject.status = subject.status === 'pendiente' ? 'aprobada' : 'pendiente';
            this.saveToStorage();
            this.updateVisualization();
        }
    }

    updateVisualization() {
        this.updateProgress();
        this.renderGraph();
        this.renderSubjectsList();
    }

    updateProgress() {
        const total = this.subjects.length;
        const approved = this.subjects.filter(s => s.status === 'aprobada').length;
        const percentage = total > 0 ? (approved / total) * 100 : 0;

        document.getElementById('progressFill').style.width = `${percentage}%`;

        let message;
        if (percentage < 50) {
            message = "Dale vos podes!";
        } else if (percentage < 75) {
            message = "Dale que ya tenes la mitad de la carrera adentro!";
        } else {
            message = "Ultimo tiron y ya te recibis!!";
        }
        document.getElementById('progressMessage').textContent = message;
    }

    renderGraph() {
        const svg = document.getElementById('studyPlanSvg');
        svg.innerHTML = '';

        if (this.subjects.length === 0) return;

        const yearGroups = this.groupByYear();
        const nodeWidth = 120;
        const nodeHeight = 60;
        const yearSpacing = 200;
        const nodeSpacing = 80;

        let totalWidth = 0;
        const positions = new Map();

        // Calcular posiciones
        Object.keys(yearGroups).sort((a, b) => parseInt(a) - parseInt(b)).forEach((year, yearIndex) => {
            const subjects = yearGroups[year];
            const x = yearIndex * yearSpacing + 100;
            totalWidth = Math.max(totalWidth, x + nodeWidth);

            subjects.forEach((subject, subjectIndex) => {
                const y = subjectIndex * nodeSpacing + 100;
                positions.set(subject.id, { x, y });
            });
        });

        svg.setAttribute('width', totalWidth + 100);

        // Dibujar conexiones
        this.subjects.forEach(subject => {
            const subjectPos = positions.get(subject.id);
            subject.requirements.forEach(reqName => {
                const reqSubject = this.subjects.find(s => s.name === reqName);
                if (reqSubject) {
                    const reqPos = positions.get(reqSubject.id);
                    this.drawConnection(svg, reqPos, subjectPos);
                }
            });
        });

        // Dibujar nodos
        this.subjects.forEach(subject => {
            const pos = positions.get(subject.id);
            this.drawSubjectNode(svg, subject, pos.x, pos.y, nodeWidth, nodeHeight);
        });
    }

    groupByYear() {
        const groups = {};
        this.subjects.forEach(subject => {
            if (!groups[subject.year]) {
                groups[subject.year] = [];
            }
            groups[subject.year].push(subject);
        });
        return groups;
    }

    drawConnection(svg, from, to) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const fromX = from.x + 120;
        const fromY = from.y + 30;
        const toX = to.x;
        const toY = to.y + 30;
        
        const midX = (fromX + toX) / 2;
        const d = `M ${fromX} ${fromY} Q ${midX} ${fromY} ${midX} ${(fromY + toY) / 2} Q ${midX} ${toY} ${toX} ${toY}`;
        
        line.setAttribute('d', d);
        line.setAttribute('class', 'connection-line');
        svg.appendChild(line);
    }

    drawSubjectNode(svg, subject, x, y, width, height) {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', 'subject-node');
        group.style.cursor = 'pointer';

        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', y);
        rect.setAttribute('width', width);
        rect.setAttribute('height', height);
        rect.setAttribute('rx', 10);
        rect.setAttribute('class', subject.status === 'aprobada' ? 'subject-approved' : 'subject-pending');

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x + width / 2);
        text.setAttribute('y', y + height / 2 - 5);
        text.setAttribute('class', 'subject-text');
        text.textContent = subject.name;

        const yearText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        yearText.setAttribute('x', x + width / 2);
        yearText.setAttribute('y', y + height / 2 + 10);
        yearText.setAttribute('class', 'subject-text');
        yearText.style.fontSize = '10px';
        yearText.textContent = `Año ${subject.year}`;

        group.appendChild(rect);
        group.appendChild(text);
        group.appendChild(yearText);

        group.addEventListener('click', () => this.toggleSubjectStatus(subject.id));

        svg.appendChild(group);
    }

    renderSubjectsList() {
        const container = document.getElementById('subjectsList');
        container.innerHTML = '';

        this.subjects.forEach(subject => {
            const item = document.createElement('div');
            item.className = `subject-item ${subject.status}`;

            const info = document.createElement('div');
            info.className = 'subject-info';

            const name = document.createElement('div');
            name.className = 'subject-name';
            name.textContent = subject.name;

            const details = document.createElement('div');
            details.className = 'subject-details';
            details.textContent = `Año ${subject.year} | Requisitos: ${subject.requirements.length > 0 ? subject.requirements.join(', ') : 'Ninguno'}`;

            const toggleBtn = document.createElement('button');
            toggleBtn.className = `toggle-btn ${subject.status}`;
            toggleBtn.textContent = subject.status === 'pendiente' ? 'Marcar Aprobada' : 'Marcar Pendiente';
            toggleBtn.addEventListener('click', () => this.toggleSubjectStatus(subject.id));

            info.appendChild(name);
            info.appendChild(details);
            item.appendChild(info);
            item.appendChild(toggleBtn);
            container.appendChild(item);
        });
    }

    saveToStorage() {
        localStorage.setItem('studyPlanSubjects', JSON.stringify(this.subjects));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('studyPlanSubjects');
        if (stored) {
            this.subjects = JSON.parse(stored);
        }
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    new StudyPlanManager();
});