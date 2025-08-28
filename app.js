// Employee Management System with Glassmorphism Theme
class EmployeeManagementSystem {
    constructor() {
        this.currentRole = null;
        this.currentSection = 'overview';
        this.sidebarCollapsed = false;
        
        // Application data
        this.data = {
            roles: ["admin", "manager", "employee", "customer", "telemarketing"],
            dashboards: {
                admin: {
                    title: "Admin Dashboard",
                    stats: [
                        {label: "Total Employees", value: "142", icon: "users", trend: "+5.2%"},
                        {label: "Active Tasks", value: "38", icon: "tasks", trend: "+12%"},
                        {label: "System Changes", value: "24", icon: "edit", trend: "+8%"},
                        {label: "Performance", value: "94%", icon: "chart-line", trend: "+2%"}
                    ],
                    tables: ["employees", "tasks", "attendance", "users"]
                },
                manager: {
                    title: "Manager Dashboard", 
                    stats: [
                        {label: "Team Members", value: "12", icon: "user-friends", trend: "+1"},
                        {label: "Active Projects", value: "8", icon: "project-diagram", trend: "+2"},
                        {label: "Pending Reviews", value: "3", icon: "clipboard-check", trend: "-1"},
                        {label: "Team Performance", value: "85%", icon: "chart-bar", trend: "+5%"}
                    ],
                    tables: ["team_tasks", "staff_attendance", "project_progress"]
                },
                employee: {
                    title: "Employee Dashboard",
                    stats: [
                        {label: "My Tasks", value: "7", icon: "check-circle", trend: "+2"},
                        {label: "Completed", value: "23", icon: "check", trend: "+4"},
                        {label: "Pending", value: "4", icon: "clock", trend: "-1"},
                        {label: "Attendance Rate", value: "96%", icon: "calendar-check", trend: "+1%"}
                    ],
                    tables: ["my_tasks", "personal_info", "salary_info"]
                },
                customer: {
                    title: "Customer Dashboard",
                    stats: [
                        {label: "Active Orders", value: "5", icon: "shopping-cart", trend: "+2"},
                        {label: "Completed Orders", value: "24", icon: "check-double", trend: "+8"},
                        {label: "Support Tickets", value: "2", icon: "headset", trend: "0"},
                        {label: "Satisfaction", value: "4.8", icon: "star", trend: "+0.2"}
                    ],
                    tables: ["orders", "billing", "support_history", "documents"]
                },
                telemarketing: {
                    title: "Telemarketing Dashboard",
                    stats: [
                        {label: "Assigned Leads", value: "45", icon: "phone", trend: "+12"},
                        {label: "Calls Today", value: "18", icon: "phone-alt", trend: "+6"},
                        {label: "Converted", value: "3", icon: "handshake", trend: "+1"},
                        {label: "Follow-ups", value: "8", icon: "redo", trend: "+2"}
                    ],
                    tables: ["leads", "call_history", "performance_metrics"]
                }
            },
            sampleData: {
                employees: [
                    {id: "EMP001", name: "John Smith", department: "IT", position: "Developer", salary: "$75,000", status: "Active"},
                    {id: "EMP002", name: "Sarah Johnson", department: "HR", position: "Manager", salary: "$68,000", status: "Active"},
                    {id: "EMP003", name: "Mike Davis", department: "Sales", position: "Representative", salary: "$52,000", status: "Active"},
                    {id: "EMP004", name: "Emily Brown", department: "Marketing", position: "Coordinator", salary: "$48,000", status: "Active"},
                    {id: "EMP005", name: "David Wilson", department: "Finance", position: "Analyst", salary: "$62,000", status: "Inactive"}
                ],
                tasks: [
                    {id: "TSK001", name: "System Maintenance", assignee: "John Smith", priority: "High", dueDate: "2025-09-05", status: "In Progress"},
                    {id: "TSK002", name: "Employee Training", assignee: "Sarah Johnson", priority: "Medium", dueDate: "2025-09-08", status: "Pending"},
                    {id: "TSK003", name: "Sales Report", assignee: "Mike Davis", priority: "High", dueDate: "2025-09-03", status: "Completed"},
                    {id: "TSK004", name: "Budget Review", assignee: "David Wilson", priority: "Medium", dueDate: "2025-09-10", status: "Pending"},
                    {id: "TSK005", name: "Website Updates", assignee: "Emily Brown", priority: "Low", dueDate: "2025-09-12", status: "In Progress"}
                ],
                leads: [
                    {id: "LED001", name: "ABC Corporation", contact: "Jane Doe", phone: "+1-555-0123", status: "Interested", lastContact: "2025-08-27"},
                    {id: "LED002", name: "XYZ Industries", contact: "Bob Wilson", phone: "+1-555-0124", status: "Follow-up", lastContact: "2025-08-26"},
                    {id: "LED003", name: "Global Tech", contact: "Alice Brown", phone: "+1-555-0125", status: "Contacted", lastContact: "2025-08-28"},
                    {id: "LED004", name: "Future Systems", contact: "Tom Clark", phone: "+1-555-0126", status: "Qualified", lastContact: "2025-08-29"},
                    {id: "LED005", name: "Smart Solutions", contact: "Lisa Green", phone: "+1-555-0127", status: "Interested", lastContact: "2025-08-25"}
                ]
            }
        };
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.bindEvents();
        this.initializeIntersectionObserver();
        this.animateBackground();
    }

    bindEvents() {
        // Role selection - ensure elements exist before binding
        const roleButtons = document.querySelectorAll('.role-btn');
        roleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const role = e.currentTarget.dataset.role;
                console.log('Role selected:', role);
                this.loginAs(role);
            });
        });

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
        });

        // Sidebar toggle
        const menuToggle = document.getElementById('menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        // Modal events
        const modalClose = document.getElementById('modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }

        const modalCancel = document.getElementById('modal-cancel');
        if (modalCancel) {
            modalCancel.addEventListener('click', () => {
                this.closeModal();
            });
        }

        const modalOverlay = document.getElementById('modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    this.closeModal();
                }
            });
        }

        // Search and filter
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterTable(e.target.value);
            });
        }

        const filterSelect = document.getElementById('filter-select');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.filterTableByStatus(e.target.value);
            });
        }

        // Action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.handleQuickAction(action);
            });
        });

        // Task management
        const addTaskBtn = document.getElementById('add-task-btn');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => {
                this.showAddTaskModal();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });

        // Responsive sidebar
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) {
                const sidebar = document.getElementById('sidebar');
                if (sidebar) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }

    loginAs(role) {
        console.log('Attempting to login as:', role);
        this.currentRole = role;
        this.showToast(`Welcome! Logging in as ${role}`, 'success');
        this.showLoadingState();
        
        setTimeout(() => {
            this.hideLoadingState();
            const loginScreen = document.getElementById('login-screen');
            const mainApp = document.getElementById('main-app');
            
            if (loginScreen && mainApp) {
                loginScreen.classList.add('hidden');
                mainApp.classList.remove('hidden');
                this.initializeDashboard(role);
                this.animatePageTransition();
            } else {
                console.error('Login screen or main app not found');
            }
        }, 1500);
    }

    initializeDashboard(role) {
        const dashboard = this.data.dashboards[role];
        
        // Update titles
        const sidebarTitle = document.getElementById('sidebar-title');
        const pageTitle = document.getElementById('page-title');
        const userName = document.getElementById('user-name');
        
        if (sidebarTitle) sidebarTitle.textContent = dashboard.title;
        if (pageTitle) pageTitle.textContent = 'Dashboard Overview';
        if (userName) userName.textContent = this.getUserName(role);
        
        // Generate stats cards
        this.generateStatsCards(dashboard.stats);
        
        // Initialize charts with delay to ensure DOM is ready
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
        
        // Load initial data
        this.loadTableData();
        
        // Load tasks
        this.loadTasks();
        
        // Animate elements
        this.animateElements();
    }

    generateStatsCards(stats) {
        const container = document.getElementById('stats-cards');
        if (!container) return;
        
        container.innerHTML = '';
        
        stats.forEach((stat, index) => {
            const card = document.createElement('div');
            card.className = 'glass glass-card stat-card hover-float reveal';
            card.style.animationDelay = `${index * 100}ms`;
            
            const trendClass = stat.trend.startsWith('+') ? 'positive' : 
                             stat.trend.startsWith('-') ? 'negative' : '';
            
            card.innerHTML = `
                <div class="stat-header">
                    <div class="stat-icon">
                        <i class="fas fa-${stat.icon}"></i>
                    </div>
                    <div class="stat-trend ${trendClass}">${stat.trend}</div>
                </div>
                <div class="stat-value">${stat.value}</div>
                <div class="stat-label">${stat.label}</div>
            `;
            
            container.appendChild(card);
        });
    }

    initializeCharts() {
        // Performance Chart
        const performanceCtx = document.getElementById('performanceChart');
        if (performanceCtx && typeof Chart !== 'undefined') {
            new Chart(performanceCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Completed', 'In Progress', 'Pending'],
                    datasets: [{
                        data: [65, 25, 10],
                        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                usePointStyle: true,
                                padding: 20
                            }
                        }
                    }
                }
            });
        }

        // Trends Chart
        const trendsCtx = document.getElementById('trendsChart');
        if (trendsCtx && typeof Chart !== 'undefined') {
            new Chart(trendsCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Performance',
                        data: [65, 72, 68, 75, 82, 89],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        }
                    }
                }
            });
        }
    }

    loadTableData() {
        const tableBody = document.getElementById('table-body');
        if (!tableBody) return;
        
        let data = [];
        
        switch (this.currentRole) {
            case 'admin':
            case 'manager':
                data = this.data.sampleData.employees;
                break;
            case 'employee':
                data = this.data.sampleData.tasks.filter(task => task.assignee === 'John Smith');
                break;
            case 'customer':
                data = [
                    {id: "ORD001", name: "Premium Package", department: "Subscription", status: "Active"},
                    {id: "ORD002", name: "Basic Plan", department: "Monthly", status: "Active"},
                    {id: "ORD003", name: "Enterprise", department: "Annual", status: "Pending"}
                ];
                break;
            case 'telemarketing':
                data = this.data.sampleData.leads;
                break;
        }
        
        tableBody.innerHTML = '';
        data.forEach((item, index) => {
            const row = document.createElement('tr');
            row.style.animationDelay = `${index * 50}ms`;
            row.className = 'fade-in';
            
            const statusClass = this.getStatusClass(item.status);
            
            row.innerHTML = `
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.department || item.priority || item.contact || 'N/A'}</td>
                <td><span class="status-badge ${statusClass}">${item.status}</span></td>
                <td>
                    <button class="btn-glass btn-sm" onclick="ems.editItem('${item.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-glass btn-sm" onclick="ems.deleteItem('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            
            tableBody.appendChild(row);
        });
    }

    loadTasks() {
        const tasks = this.data.sampleData.tasks;
        const pendingContainer = document.getElementById('pending-tasks');
        const progressContainer = document.getElementById('progress-tasks');
        const completedContainer = document.getElementById('completed-tasks');
        
        [pendingContainer, progressContainer, completedContainer].forEach(container => {
            if (container) container.innerHTML = '';
        });
        
        tasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            
            switch (task.status) {
                case 'Pending':
                    if (pendingContainer) pendingContainer.appendChild(taskElement);
                    break;
                case 'In Progress':
                    if (progressContainer) progressContainer.appendChild(taskElement);
                    break;
                case 'Completed':
                    if (completedContainer) completedContainer.appendChild(taskElement);
                    break;
            }
        });
    }

    createTaskElement(task) {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item glass glass-card';
        taskDiv.draggable = true;
        taskDiv.dataset.taskId = task.id;
        
        const priorityClass = task.priority.toLowerCase();
        
        taskDiv.innerHTML = `
            <div class="task-title">${task.name}</div>
            <div class="task-meta">
                <span class="priority-${priorityClass}">${task.priority}</span>
                <span>${task.dueDate}</span>
            </div>
        `;
        
        // Add drag and drop functionality
        taskDiv.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', task.id);
            taskDiv.style.opacity = '0.5';
        });
        
        taskDiv.addEventListener('dragend', () => {
            taskDiv.style.opacity = '1';
        });
        
        return taskDiv;
    }

    navigateToSection(section) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-section="${section}"]`);
        if (activeLink) {
            activeLink.parentElement.classList.add('active');
        }
        
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(`${section}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update page title
        const titles = {
            overview: 'Dashboard Overview',
            data: 'Data Management',
            tasks: 'Task Management',
            reports: 'Reports & Analytics'
        };
        
        const pageTitle = document.getElementById('page-title');
        if (pageTitle) {
            pageTitle.textContent = titles[section];
        }
        
        this.currentSection = section;
        this.animatePageTransition();
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainApp = document.getElementById('main-app');
        
        if (!sidebar || !mainApp) return;
        
        if (window.innerWidth <= 1024) {
            sidebar.classList.toggle('active');
        } else {
            mainApp.classList.toggle('sidebar-collapsed');
            this.sidebarCollapsed = !this.sidebarCollapsed;
        }
    }

    showModal(title, content, onConfirm = null) {
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        const modalOverlay = document.getElementById('modal-overlay');
        const modalConfirm = document.getElementById('modal-confirm');
        
        if (modalTitle) modalTitle.textContent = title;
        if (modalBody) modalBody.innerHTML = content;
        if (modalOverlay) modalOverlay.classList.remove('hidden');
        
        if (onConfirm && modalConfirm) {
            modalConfirm.onclick = onConfirm;
        }
        
        // Focus management
        setTimeout(() => {
            const modalClose = document.getElementById('modal-close');
            if (modalClose) modalClose.focus();
        }, 100);
    }

    closeModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        if (modalOverlay) {
            modalOverlay.classList.add('hidden');
        }
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${this.getToastIcon(type)}"></i>
            <span>${message}</span>
        `;
        
        const toastContainer = document.getElementById('toast-container');
        if (toastContainer) {
            toastContainer.appendChild(toast);
            
            setTimeout(() => {
                toast.style.animation = 'slide-out-right 0.3s ease-in-out forwards';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    showLoadingState() {
        const loading = document.getElementById('loading-skeleton');
        if (loading) {
            loading.classList.remove('hidden');
        }
    }

    hideLoadingState() {
        const loading = document.getElementById('loading-skeleton');
        if (loading) {
            loading.classList.add('hidden');
        }
    }

    filterTable(searchTerm) {
        const rows = document.querySelectorAll('#table-body tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(searchTerm.toLowerCase());
            row.style.display = matches ? '' : 'none';
        });
    }

    filterTableByStatus(status) {
        const rows = document.querySelectorAll('#table-body tr');
        
        rows.forEach(row => {
            if (status === 'all') {
                row.style.display = '';
            } else {
                const statusCell = row.querySelector('.status-badge');
                if (statusCell) {
                    const matches = statusCell.textContent.toLowerCase().includes(status.toLowerCase());
                    row.style.display = matches ? '' : 'none';
                }
            }
        });
    }

    handleQuickAction(action) {
        switch (action) {
            case 'add-employee':
                this.showAddEmployeeModal();
                break;
            case 'create-task':
                this.showAddTaskModal();
                break;
            case 'generate-report':
                this.generateReport();
                break;
        }
    }

    showAddEmployeeModal() {
        const content = `
            <form id="add-employee-form">
                <div class="form-group">
                    <label class="form-label">Name</label>
                    <input type="text" class="form-control" name="name" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Department</label>
                    <select class="form-control" name="department" required>
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Sales">Sales</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Finance">Finance</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Position</label>
                    <input type="text" class="form-control" name="position" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Salary</label>
                    <input type="text" class="form-control" name="salary" placeholder="$50,000" required>
                </div>
            </form>
        `;
        
        this.showModal('Add New Employee', content, () => {
            const form = document.getElementById('add-employee-form');
            const formData = new FormData(form);
            
            if (form.checkValidity()) {
                this.addEmployee(Object.fromEntries(formData));
                this.closeModal();
                this.showToast('Employee added successfully!', 'success');
            }
        });
    }

    showAddTaskModal() {
        const content = `
            <form id="add-task-form">
                <div class="form-group">
                    <label class="form-label">Task Name</label>
                    <input type="text" class="form-control" name="name" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Assignee</label>
                    <select class="form-control" name="assignee" required>
                        <option value="">Select Assignee</option>
                        <option value="John Smith">John Smith</option>
                        <option value="Sarah Johnson">Sarah Johnson</option>
                        <option value="Mike Davis">Mike Davis</option>
                        <option value="Emily Brown">Emily Brown</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Priority</label>
                    <select class="form-control" name="priority" required>
                        <option value="">Select Priority</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Due Date</label>
                    <input type="date" class="form-control" name="dueDate" required>
                </div>
            </form>
        `;
        
        this.showModal('Create New Task', content, () => {
            const form = document.getElementById('add-task-form');
            const formData = new FormData(form);
            
            if (form.checkValidity()) {
                this.addTask(Object.fromEntries(formData));
                this.closeModal();
                this.showToast('Task created successfully!', 'success');
            }
        });
    }

    addEmployee(employeeData) {
        const newId = `EMP${String(this.data.sampleData.employees.length + 1).padStart(3, '0')}`;
        const newEmployee = {
            id: newId,
            ...employeeData,
            status: 'Active'
        };
        
        this.data.sampleData.employees.push(newEmployee);
        this.loadTableData();
    }

    addTask(taskData) {
        const newId = `TSK${String(this.data.sampleData.tasks.length + 1).padStart(3, '0')}`;
        const newTask = {
            id: newId,
            ...taskData,
            status: 'Pending'
        };
        
        this.data.sampleData.tasks.push(newTask);
        this.loadTasks();
    }

    editItem(id) {
        this.showToast(`Editing item ${id}`, 'info');
        // Implementation would go here
    }

    deleteItem(id) {
        this.showModal('Confirm Delete', `Are you sure you want to delete item ${id}?`, () => {
            this.showToast(`Deleted item ${id}`, 'success');
            this.closeModal();
            // Implementation would go here
        });
    }

    generateReport() {
        this.showLoadingState();
        setTimeout(() => {
            this.hideLoadingState();
            this.showToast('Report generated successfully!', 'success');
        }, 2000);
    }

    logout() {
        this.showToast('Logging out...', 'info');
        setTimeout(() => {
            const mainApp = document.getElementById('main-app');
            const loginScreen = document.getElementById('login-screen');
            
            if (mainApp) mainApp.classList.add('hidden');
            if (loginScreen) {
                loginScreen.classList.remove('hidden');
                loginScreen.style.display = 'flex';
            }
            
            this.currentRole = null;
            this.currentSection = 'overview';
        }, 1000);
    }

    handleKeyboardNavigation(e) {
        // ESC to close modal
        if (e.key === 'Escape') {
            const modal = document.getElementById('modal-overlay');
            if (modal && !modal.classList.contains('hidden')) {
                this.closeModal();
            }
        }
        
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('search-input');
            if (searchInput) searchInput.focus();
        }
    }

    getStatusClass(status) {
        const statusMap = {
            'Active': 'status-active',
            'Inactive': 'status-pending',
            'Pending': 'status-pending',
            'In Progress': 'status-active',
            'Completed': 'status-completed',
            'Interested': 'status-active',
            'Follow-up': 'status-pending',
            'Contacted': 'status-active',
            'Qualified': 'status-completed'
        };
        return statusMap[status] || 'status-pending';
    }

    getUserName(role) {
        const names = {
            admin: 'Admin User',
            manager: 'Manager Smith',
            employee: 'John Doe',
            customer: 'Customer ABC',
            telemarketing: 'Sales Rep'
        };
        return names[role] || 'User';
    }

    animatePageTransition() {
        const content = document.querySelector('.content-section.active');
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                content.style.transition = 'all 0.3s ease-out';
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            }, 50);
        }
    }

    animateElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }

    initializeIntersectionObserver() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        // Observe elements that should animate on scroll
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => {
                observer.observe(el);
            });
        }, 500);
    }

    animateBackground() {
        // Add subtle movement to background blobs
        const blobs = document.querySelectorAll('.gooey-blob');
        
        blobs.forEach((blob, index) => {
            setInterval(() => {
                const randomX = (Math.random() - 0.5) * 20;
                const randomY = (Math.random() - 0.5) * 20;
                blob.style.transform += ` translate(${randomX}px, ${randomY}px)`;
            }, 5000 + index * 1000);
        });
    }
}

// Initialize the application when DOM is ready
const ems = new EmployeeManagementSystem();

// Export for global access
window.ems = ems;

// CSS keyframes for additional animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slide-out-right {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .priority-high { color: var(--color-error); font-weight: 600; }
    .priority-medium { color: var(--color-warning); font-weight: 600; }
    .priority-low { color: var(--color-success); font-weight: 600; }
`;

document.head.appendChild(additionalStyles);