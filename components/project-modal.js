class ProjectModal extends HTMLElement {

    currentProjectID = '';
    previouslyFocused = null;

    constructor() {
        super();

        this.updateInnerHTML();
        this.bindEvents();
    }

    openModal(projectId) {
        this.currentProjectID = projectId;
        this.updateInnerHTML();

        document.body.style.overflow = 'hidden'; // Disable scroll overflow
        if (window.location.hash !== `#${projectId}`) history.pushState({}, '', `#${projectId}`);
        this.querySelector('#modal').classList.add('active');
        this.previouslyFocused = document.activeElement;
        this.querySelector('.close-modal').focus();
    }

    closeModal() {
        this.querySelector('#modal')?.classList.remove('active');
        if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
        document.body.style.overflow = 'auto'; // Re-enable scrolling
        this.previouslyFocused?.focus?.();
        this.previouslyFocused = null;
    }

    updateInnerHTML() {

        const modalContent = this.currentProjectID == "" ? '' :
            `<sl-include src="subpages/${this.currentProjectID}.html"></sl-include>`;

        this.innerHTML = `
            <div class="modal-overlay" id="modal" role="dialog" aria-modal="true" aria-label="Project details">
                <div class="modal-content">
                    <button class="close-modal" aria-label="Close project details">&times;</button>
                        <div class="modal-body">
                        ${modalContent}
                            <!-- Content will be injected here via JavaScript -->
                        </div>
                </div>
            </div>
        `;

        const self = this;

        this.querySelector(".close-modal").addEventListener('click', function () {
            self.closeModal();
        });
    }

    bindEvents() {

        const self = this;

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && self.querySelector('#modal')?.classList.contains('active')) {
                self.closeModal();
            }
        });

        // Handle back/forward navigation
        window.addEventListener('popstate', () => {
            const projectId = window.location.hash.substring(1);
            if (projectId) self.openModal(projectId);
            else self.closeModal();
        });

        window.addEventListener('load', () => {
            const projectId = window.location.hash.substring(1);
            if (projectId) self.openModal(projectId);
            else self.closeModal();
        });

        document.addEventListener('DOMContentLoaded', function () {
            document.querySelectorAll('project-card')
                .forEach(x => x.addEventListener("open-project-modal", (event) => {
                    self.openModal(event.detail.projectId);
                }));

            document.querySelectorAll('.blog-open-button')
                .forEach(x => x.addEventListener("click", (event) => {
                    self.openModal(event.target.getAttribute("blogID"));
                }));
        });
    }
}

customElements.define('project-modal', ProjectModal);