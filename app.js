// 🍵 Chai Shop Tycoon - Enhanced with Bulletproof Role Assignment System
class ChaiShopTycoon {
    constructor() {
        this.gameState = {
            money: 1000000,
            level: 1,
            xp: 0,
            xpToNext: 100,
            customersServed: 0,
            revenue: 0,
            reputation: 50,
            currentCustomer: null,
            customerQueue: [],
            servingCustomer: null,
            tickets: [],
            shopOpen: false,
            rolesAssigned: false,
            currentDay: 1,
            gameTime: { hour: 9, minute: 0 },
            timeSpeed: 1000,
            dailyStats: {
                customers: 0,
                revenue: 0,
                tips: 0,
                startTime: Date.now()
            },
            employees: {
                raj: { id: 1, name: "Raj", avatar: "👨‍🍳", role: "none", status: "idle", stress: 0 },
                priya: { id: 2, name: "Priya", avatar: "👩‍💼", role: "none", status: "idle", stress: 0 },
                kumar: { id: 3, name: "Kumar", avatar: "👨‍🍳", role: "none", status: "idle", stress: 0 }
            },
            research: {
                automaticBrewing: { purchased: false, cost: 35000 },
                premiumKettle: { purchased: false, cost: 50000 },
                fasterService: { purchased: false, cost: 25000 },
                customerAttractor: { purchased: false, cost: 40000 }
            },
            settings: {
                volume: 0.5,
                animationSpeed: 1
            }
        };

        this.gameData = {
            chais: {
                masala_chai: { name: "Masala Chai", icon: "🍂", price: 25, cost: 12, time: 8, level: 1, category: "traditional", unlocked: true },
                adrak_chai: { name: "Adrak Chai", icon: "🫚", price: 30, cost: 15, time: 10, level: 1, category: "traditional", unlocked: true },
                darjeeling_chai: { name: "Darjeeling Chai", icon: "🍃", price: 45, cost: 22, time: 12, level: 3, category: "regional", unlocked: false },
                assam_chai: { name: "Assam Chai", icon: "🍂", price: 40, cost: 20, time: 11, level: 3, category: "regional", unlocked: false },
                chocolate_chai: { name: "Chocolate Chai", icon: "🍫", price: 65, cost: 32, time: 15, level: 5, category: "fusion", unlocked: false },
                kulfi_chai: { name: "Kulfi Chai", icon: "🍨", price: 70, cost: 35, time: 16, level: 5, category: "fusion", unlocked: false },
                kashmir_kahwa: { name: "Kashmir Kahwa", icon: "💛", price: 100, cost: 50, time: 20, level: 7, category: "premium", unlocked: false }
            },
            customerTypes: {
                student: {
                    type: "Student",
                    faces: ["👨‍🎓", "👩‍🎓", "🧑‍🎓"],
                    basePatience: 45,
                    preferred: ["masala_chai", "adrak_chai"],
                    tipRate: 0.1,
                    spawnWeight: 3,
                    paymentMultiplier: 0.9
                },
                office: {
                    type: "Office Worker", 
                    faces: ["👨‍💼", "👩‍💼", "🧑‍💼"],
                    basePatience: 35,
                    preferred: ["masala_chai", "adrak_chai", "darjeeling_chai"],
                    tipRate: 0.15,
                    spawnWeight: 4,
                    paymentMultiplier: 1.1,
                    rushHourImpatience: true
                },
                tourist: {
                    type: "Tourist",
                    faces: ["👨‍🦳", "👩‍🦳", "🧑‍🦲"],
                    basePatience: 55,
                    preferred: ["kashmir_kahwa", "darjeeling_chai", "assam_chai", "chocolate_chai"],
                    tipRate: 0.2,
                    spawnWeight: 1,
                    paymentMultiplier: 1.3,
                    unlockRep: 50
                }
            }
        };

        this.timers = {
            customerGeneration: null,
            cashierResponse: null,
            patienceTimer: null,
            autoBrewing: null,
            gameTime: null
        };

        this.brewingStations = {
            1: { brewing: false, ticket: null, timer: null, progress: 0 },
            2: { brewing: false, ticket: null, timer: null, progress: 0 }
        };

        this.debugMessages = [];
        this.audioContext = null;
        this.paused = false;
        this.canvasAnimations = {};
        this.dailyHistory = this.loadDailyHistory();
        
        const savedRep = localStorage.getItem('chaiShop_reputation');
        if (savedRep) {
            this.gameState.reputation = parseInt(savedRep, 10) || 50;
        }

        // Bind methods to ensure 'this' context is preserved
        this.saveRoles = this.saveRoles.bind(this);
        this.togglePause = this.togglePause.bind(this);
        this.resumeGame = this.resumeGame.bind(this);
    }

    init() {
        this.log("🎮 Chai Shop Tycoon Enhanced - Initializing with bulletproof role system");
        this.setupAudio();
        this.bindKeyboardShortcuts();
        this.renderUI();
        this.bindEvents();
        this.initializeCanvasAnimations();
        this.updateAnimationSpeed();
        this.startGameClock();
        
        // Show role assignment modal after a short delay to ensure DOM is ready
        setTimeout(() => {
            this.showRoleAssignmentModal();
        }, 100);
    }

    // BULLETPROOF ROLE ASSIGNMENT SYSTEM
    showRoleAssignmentModal() {
        this.log("📋 === BULLETPROOF ROLE ASSIGNMENT STARTING ===");
        
        const modal = document.getElementById('role-assignment-modal');
        if (!modal) {
            this.log("❌ FATAL: Role assignment modal not found in DOM!");
            alert("Critical Error: Role assignment modal not found. Please refresh the page.");
            return;
        }

        modal.classList.remove('hidden');
        this.log("✓ Modal displayed");
        
        // Setup bulletproof system with multiple retry attempts
        this.setupBulletproofRoleSystem();
    }

    setupBulletproofRoleSystem() {
        this.log("🛡️ Setting up bulletproof role assignment system...");
        
        // Step 1: Verify all required elements exist
        const requiredElements = {
            'raj-role': null,
            'priya-role': null,
            'kumar-role': null,
            'save-roles-btn': null,
            'role-validation-message': null
        };

        let missingElements = [];
        
        Object.keys(requiredElements).forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                requiredElements[id] = element;
                this.log(`✓ Found element: ${id}`);
            } else {
                missingElements.push(id);
                this.log(`❌ Missing element: ${id}`);
            }
        });

        if (missingElements.length > 0) {
            this.log(`🚨 FATAL: Missing ${missingElements.length} elements: ${missingElements.join(', ')}`);
            alert(`Critical Error: Missing required elements: ${missingElements.join(', ')}\nPlease refresh the page.`);
            return;
        }

        // Step 2: Set default values to ensure valid state
        const defaultRoles = { 'raj-role': 'cook', 'priya-role': 'cashier', 'kumar-role': 'none' };
        Object.entries(defaultRoles).forEach(([elementId, defaultValue]) => {
            const element = requiredElements[elementId];
            if (element) {
                element.value = defaultValue;
                this.log(`✓ Set default value for ${elementId}: ${defaultValue}`);
            }
        });

        // Step 3: Setup bulletproof event binding for save button
        this.setupSaveButtonEvents(requiredElements['save-roles-btn']);

        // Step 4: Add change listeners to dropdowns for immediate validation
        ['raj-role', 'priya-role', 'kumar-role'].forEach(elementId => {
            const element = requiredElements[elementId];
            if (element) {
                element.addEventListener('change', () => {
                    this.log(`📝 Role changed for ${elementId}: ${element.value}`);
                    this.validateRolesInRealTime(requiredElements);
                });
            }
        });

        // Step 5: Initial validation
        this.validateRolesInRealTime(requiredElements);

        // Step 6: Add escape key handler for modal
        const handleEscape = (e) => {
            if (e.key === 'Escape' && !document.getElementById('role-assignment-modal').classList.contains('hidden')) {
                e.preventDefault();
                e.stopPropagation();
                this.log("🔑 Escape pressed - but role assignment must be completed first");
                this.showNotification('Please assign roles first!', 'warning');
            }
        };
        document.addEventListener('keydown', handleEscape);

        this.log("🛡️ Bulletproof role system setup complete");
    }

    setupSaveButtonEvents(saveButton) {
        if (!saveButton) {
            this.log("❌ FATAL: Save button not found for event binding");
            return;
        }

        this.log("🔧 Setting up bulletproof save button events...");

        // Remove any existing event listeners by cloning the element
        const newSaveButton = saveButton.cloneNode(true);
        saveButton.parentNode.replaceChild(newSaveButton, saveButton);

        // Method 1: Direct onclick (already in HTML as backup)
        newSaveButton.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.log("🖱️ Save button clicked via onclick");
            this.executeRoleSave();
        };

        // Method 2: addEventListener with capture
        newSaveButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.log("🖱️ Save button clicked via addEventListener");
            this.executeRoleSave();
        }, true);

        // Method 3: Add mouse and touch events as fallbacks
        ['mousedown', 'touchstart'].forEach(eventType => {
            newSaveButton.addEventListener(eventType, (e) => {
                e.preventDefault();
                setTimeout(() => this.executeRoleSave(), 50);
            });
        });

        // Method 4: Keyboard accessibility
        newSaveButton.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.executeRoleSave();
            }
        });

        // Method 5: Global window function as ultimate fallback
        window.chaiShopTycoonSaveRoles = () => {
            this.log("🖱️ Save roles called via global function");
            this.executeRoleSave();
        };

        this.log("✓ Save button events setup complete with multiple fallbacks");
    }

    validateRolesInRealTime(elements) {
        const messageEl = elements['role-validation-message'];
        if (!messageEl) return;

        const roles = {
            raj: elements['raj-role']?.value || 'none',
            priya: elements['priya-role']?.value || 'none',
            kumar: elements['kumar-role']?.value || 'none'
        };

        const hasCook = Object.values(roles).includes('cook');
        const hasCashier = Object.values(roles).includes('cashier');

        if (hasCook && hasCashier) {
            messageEl.className = 'validation-message success';
            messageEl.textContent = '✅ Roles are valid! Ready to save.';
        } else {
            messageEl.className = 'validation-message error';
            const missing = [];
            if (!hasCook) missing.push('Cook');
            if (!hasCashier) missing.push('Cashier');
            messageEl.textContent = `❌ Missing required roles: ${missing.join(' and ')}`;
        }

        return { hasCook, hasCashier, roles };
    }

    executeRoleSave() {
        this.log("💾 === EXECUTING ROLE SAVE ===");

        try {
            // Step 1: Get fresh references to all elements
            const elements = {
                'raj-role': document.getElementById('raj-role'),
                'priya-role': document.getElementById('priya-role'),
                'kumar-role': document.getElementById('kumar-role'),
                'save-roles-btn': document.getElementById('save-roles-btn'),
                'role-validation-message': document.getElementById('role-validation-message'),
                'role-assignment-modal': document.getElementById('role-assignment-modal')
            };

            // Step 2: Verify elements still exist
            const missingElements = Object.entries(elements)
                .filter(([key, element]) => !element)
                .map(([key]) => key);

            if (missingElements.length > 0) {
                throw new Error(`Missing elements during save: ${missingElements.join(', ')}`);
            }

            // Step 3: Disable save button to prevent double-clicks
            elements['save-roles-btn'].disabled = true;
            elements['save-roles-btn'].textContent = 'Saving...';

            // Step 4: Get and validate current role assignments
            const validation = this.validateRolesInRealTime(elements);
            
            if (!validation.hasCook || !validation.hasCashier) {
                elements['save-roles-btn'].disabled = false;
                elements['save-roles-btn'].textContent = 'Save Roles & Continue';
                this.log("❌ Validation failed during save");
                return;
            }

            // Step 5: Apply role assignments to game state
            this.log("✅ Validation passed - applying roles...");
            
            Object.entries(validation.roles).forEach(([employee, role]) => {
                if (this.gameState.employees[employee]) {
                    const oldRole = this.gameState.employees[employee].role;
                    this.gameState.employees[employee].role = role;
                    this.gameState.employees[employee].status = role === 'none' ? 'idle' : 'active';
                    this.log(`👤 ${employee}: ${oldRole} → ${role}`);
                }
            });

            // Step 6: Mark roles as assigned
            this.gameState.rolesAssigned = true;
            this.log("✅ Roles assigned in game state");

            // Step 7: Show success message
            elements['role-validation-message'].className = 'validation-message success';
            elements['role-validation-message'].textContent = '🎉 Roles saved successfully! Opening shop...';

            // Step 8: Close modal and enable game after delay
            setTimeout(() => {
                this.log("🚪 Closing modal and enabling game");
                
                if (elements['role-assignment-modal']) {
                    elements['role-assignment-modal'].classList.add('hidden');
                    this.log("✅ Modal hidden");
                } else {
                    this.log("⚠️ Modal element missing during close");
                }

                // Update UI
                this.renderUI();
                this.updateShopControls();
                
                // Show success notification
                this.showNotification('🎉 Roles assigned successfully! You can now open your shop.', 'success');
                
                this.log("🎉 === ROLE ASSIGNMENT COMPLETED SUCCESSFULLY ===");

            }, 2000);

        } catch (error) {
            this.log(`🚨 CRITICAL ERROR in executeRoleSave: ${error.message}`);
            this.log(`Stack: ${error.stack}`);
            
            // Reset save button
            const saveBtn = document.getElementById('save-roles-btn');
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.textContent = 'Save Roles & Continue';
            }
            
            // Show error to user
            alert(`Error saving roles: ${error.message}\n\nPlease try again or refresh the page.`);
        }
    }

    // Compatibility method for HTML onclick
    saveRoles() {
        this.log("📞 saveRoles() called - delegating to executeRoleSave()");
        this.executeRoleSave();
    }

    // REST OF THE GAME LOGIC (keeping all existing functionality)
    loadDailyHistory() {
        try {
            const saved = localStorage.getItem('chaiShop_dailyHistory');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            this.log("❌ Failed to load daily history: " + error.message);
            return [];
        }
    }

    saveDailyHistory() {
        try {
            localStorage.setItem('chaiShop_dailyHistory', JSON.stringify(this.dailyHistory));
            localStorage.setItem('chaiShop_reputation', this.gameState.reputation.toString());
            this.log("💾 Daily history and reputation saved");
        } catch (error) {
            this.log("❌ Failed to save daily history: " + error.message);
        }
    }

    startGameClock() {
        this.timers.gameTime = setInterval(() => {
            if (!this.paused && this.gameState.shopOpen) {
                this.advanceGameTime();
            }
        }, this.gameState.timeSpeed);
    }

    advanceGameTime() {
        this.gameState.gameTime.minute += 1;
        if (this.gameState.gameTime.minute >= 60) {
            this.gameState.gameTime.minute = 0;
            this.gameState.gameTime.hour += 1;
        }

        if (this.gameState.gameTime.hour >= 21) {
            this.endDay();
            return;
        }

        this.updateTimeDisplay();
        this.updateEmployeeStress();
    }

    updateTimeDisplay() {
        const clockEl = document.getElementById('game-clock');
        const periodEl = document.getElementById('day-period');
        
        if (!clockEl || !periodEl) return;
        
        const { hour, minute } = this.gameState.gameTime;
        const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        
        clockEl.textContent = `${displayHour}:${minute.toString().padStart(2, '0')} ${ampm}`;
        
        let period = '';
        let isRush = false;
        
        if (hour >= 9 && hour < 11) {
            period = 'Morning Rush';
            isRush = true;
        } else if (hour >= 11 && hour < 14) {
            period = 'Lunch Time';
        } else if (hour >= 14 && hour < 16) {
            period = 'Afternoon';
        } else if (hour >= 16 && hour < 18) {
            period = 'Evening Rush';
            isRush = true;
        } else if (hour >= 18) {
            period = 'Evening';
        }
        
        periodEl.textContent = period;
        periodEl.className = `day-period ${isRush ? 'rush' : ''}`;
    }

    isRushHour() {
        const hour = this.gameState.gameTime.hour;
        return (hour >= 9 && hour < 11) || (hour >= 16 && hour < 18);
    }

    updateEmployeeStress() {
        const hour = this.gameState.gameTime.hour;
        const isRush = this.isRushHour();
        
        Object.values(this.gameState.employees).forEach(employee => {
            if (employee.role !== 'none') {
                if (isRush && employee.status === 'working') {
                    employee.stress = Math.min(100, employee.stress + 2);
                } else if (employee.stress > 0) {
                    employee.stress = Math.max(0, employee.stress - 0.5);
                }
            }
        });
        
        this.renderEmployees();
    }

    generateCustomer() {
        if (this.paused || !this.gameState.shopOpen) return;

        if (this.gameState.customerQueue.length >= 5) {
            return;
        }

        const customerType = this.selectCustomerType();
        if (!customerType) return;

        const template = this.gameData.customerTypes[customerType];
        const face = template.faces[Math.floor(Math.random() * template.faces.length)];
        
        const isVIP = this.gameState.reputation > 80 && Math.random() < 0.1;
        
        let patience = template.basePatience;
        
        if (template.rushHourImpatience && this.isRushHour()) {
            patience *= 0.7;
        }
        
        if (isVIP) {
            patience *= 0.5;
        }
        
        const customer = {
            id: Date.now() + Math.random(),
            type: template.type,
            typeKey: customerType,
            avatar: face,
            patience: Math.floor(patience),
            maxPatience: Math.floor(patience),
            preferred: template.preferred,
            tipRate: template.tipRate,
            paymentMultiplier: template.paymentMultiplier,
            isVIP: isVIP,
            order: null,
            timestamp: Date.now()
        };

        if (isVIP) {
            this.gameState.customerQueue.unshift(customer);
        } else {
            this.gameState.customerQueue.push(customer);
        }

        this.log(`👤 Customer arrived: ${customer.avatar} ${customer.type} ${isVIP ? '(VIP)' : ''}`);
        this.renderCustomerQueue();
        this.startPatienceDecay();
        
        if (!this.gameState.servingCustomer) {
            setTimeout(() => this.serveNextCustomer(), 1000);
        }
    }

    selectCustomerType() {
        const availableTypes = Object.entries(this.gameData.customerTypes).filter(([key, template]) => {
            if (template.unlockRep && this.gameState.reputation < template.unlockRep) {
                return false;
            }
            return true;
        });

        if (availableTypes.length === 0) return null;

        const totalWeight = availableTypes.reduce((sum, [key, template]) => {
            let weight = template.spawnWeight;
            
            if (this.isRushHour()) {
                weight *= 2;
            }
            
            if (this.gameState.reputation > 70) {
                if (key === 'tourist') weight *= 1.5;
            } else if (this.gameState.reputation < 30) {
                weight *= 0.5;
            }
            
            return sum + weight;
        }, 0);

        let random = Math.random() * totalWeight;
        
        for (const [key, template] of availableTypes) {
            let weight = template.spawnWeight;
            if (this.isRushHour()) weight *= 2;
            if (this.gameState.reputation > 70 && key === 'tourist') weight *= 1.5;
            else if (this.gameState.reputation < 30) weight *= 0.5;
            
            random -= weight;
            if (random <= 0) {
                return key;
            }
        }

        return availableTypes[0][0];
    }

    startPatienceDecay() {
        if (this.timers.patienceTimer) return;

        this.timers.patienceTimer = setInterval(() => {
            if (this.paused || !this.gameState.shopOpen) return;

            let customersLeft = false;

            this.gameState.customerQueue = this.gameState.customerQueue.filter(customer => {
                customer.patience -= 1;
                
                if (customer.patience <= 0) {
                    this.log(`😞 ${customer.type} left due to impatience`);
                    this.gameState.reputation = Math.max(0, this.gameState.reputation - 2);
                    this.showNotification(`${customer.type} left impatient! Reputation -2`, 'error');
                    customersLeft = true;
                    return false;
                }
                return true;
            });

            if (this.gameState.servingCustomer) {
                this.gameState.servingCustomer.patience -= 1;
                if (this.gameState.servingCustomer.patience <= 0) {
                    this.log(`😞 Serving ${this.gameState.servingCustomer.type} left due to impatience`);
                    this.gameState.reputation = Math.max(0, this.gameState.reputation - 3);
                    this.showNotification(`Serving customer left! Reputation -3`, 'error');
                    this.gameState.servingCustomer = null;
                    customersLeft = true;
                    setTimeout(() => this.serveNextCustomer(), 500);
                }
            }

            if (customersLeft) {
                this.renderCustomerQueue();
                this.renderCurrentService();
                this.renderStats();
                this.saveDailyHistory();
            }

            this.updatePatienceBars();

            if (this.gameState.customerQueue.length === 0 && !this.gameState.servingCustomer) {
                clearInterval(this.timers.patienceTimer);
                this.timers.patienceTimer = null;
            }
        }, 1000);
    }

    updatePatienceBars() {
        this.gameState.customerQueue.forEach((customer, index) => {
            const card = document.querySelector(`[data-customer-id="${customer.id}"]`);
            if (card) {
                const patienceBar = card.querySelector('.patience-bar');
                const patienceTime = card.querySelector('.patience-time');
                
                if (patienceBar && patienceTime) {
                    const percentage = (customer.patience / customer.maxPatience) * 100;
                    patienceBar.style.width = `${Math.max(0, percentage)}%`;
                    patienceTime.textContent = `${Math.max(0, customer.patience)}s`;
                    
                    if (percentage > 70) {
                        patienceBar.style.background = 'var(--color-success)';
                    } else if (percentage > 30) {
                        patienceBar.style.background = '#fbbf24';
                    } else if (percentage > 10) {
                        patienceBar.style.background = 'var(--color-orange-400)';
                    } else {
                        patienceBar.style.background = 'var(--color-error)';
                    }
                }
            }
        });
    }

    serveNextCustomer() {
        if (this.gameState.servingCustomer || this.gameState.customerQueue.length === 0 || this.paused) {
            return;
        }

        const customer = this.gameState.customerQueue.shift();
        this.gameState.servingCustomer = customer;

        this.log(`🛎️ Now serving: ${customer.avatar} ${customer.type}`);
        
        this.renderCustomerQueue();
        this.renderCurrentService();
        
        setTimeout(() => {
            if (this.gameState.servingCustomer && this.gameState.servingCustomer.id === customer.id) {
                this.takeCustomerOrder(customer);
            }
        }, 1000 + Math.random() * 1000);
    }

    takeCustomerOrder(customer) {
        const cashier = Object.values(this.gameState.employees).find(emp => 
            emp.role === 'cashier' && emp.status === 'active'
        );
        
        if (!cashier) {
            this.log("❌ No active cashier to take order");
            return;
        }

        let serviceTime = 1000;
        if (cashier.stress > 50) {
            serviceTime *= 1.5;
        }

        cashier.status = 'working';
        this.renderEmployees();

        if (this.gameState.research.fasterService.purchased) {
            serviceTime *= 0.5;
        }

        setTimeout(() => {
            if (!this.gameState.servingCustomer || this.gameState.servingCustomer.id !== customer.id) {
                return;
            }

            const availableChais = customer.preferred.filter(chaiId => 
                this.gameData.chais[chaiId] && this.gameData.chais[chaiId].unlocked
            );

            if (availableChais.length === 0) {
                availableChais.push('masala_chai', 'adrak_chai');
            }

            const selectedChaiId = availableChais[Math.floor(Math.random() * availableChais.length)];
            const selectedChai = this.gameData.chais[selectedChaiId];

            customer.order = selectedChai;

            const ticket = {
                id: Date.now() + Math.random(),
                customer: customer,
                chai: selectedChai,
                timestamp: Date.now(),
                brewing: false,
                completed: false,
                kettleId: null
            };

            this.gameState.tickets.push(ticket);

            this.log(`🎫 Order taken: ${selectedChai.name} for ${customer.type}`);
            
            cashier.status = 'active';
            this.renderEmployees();
            this.renderTickets();
            this.renderCurrentService();

            this.showNotification(`Order: ${selectedChai.name}`, 'success');

        }, serviceTime);
    }

    completeService(ticket) {
        const customer = ticket.customer;
        const basePrice = ticket.chai.price;
        let finalPrice = Math.floor(basePrice * customer.paymentMultiplier);
        
        if (customer.isVIP) {
            finalPrice *= 2;
        }

        this.showRatingModal(customer, ticket, finalPrice);
    }

    showRatingModal(customer, ticket, finalPrice) {
        const modal = document.getElementById('rating-modal');
        const avatar = document.getElementById('rating-customer-avatar');
        const name = document.getElementById('rating-customer-name');
        const order = document.getElementById('rating-order');
        const stars = document.querySelectorAll('.star');
        const message = document.getElementById('rating-message');
        const tipAmount = document.getElementById('tip-amount');

        if (!modal) return;

        avatar.textContent = customer.avatar;
        name.textContent = customer.type + (customer.isVIP ? ' (VIP)' : '');
        order.textContent = ticket.chai.name;
        message.textContent = "How was your chai experience?";
        tipAmount.textContent = "";

        stars.forEach(star => {
            star.classList.remove('active');
            star.onclick = () => this.handleStarRating(parseInt(star.dataset.rating), customer, ticket, finalPrice);
        });

        setTimeout(() => {
            if (!modal.classList.contains('hidden')) {
                const autoRating = this.calculateAutoRating(customer);
                this.handleStarRating(autoRating, customer, ticket, finalPrice);
            }
        }, 5000);

        modal.classList.remove('hidden');
    }

    calculateAutoRating(customer) {
        let rating = 3;
        
        const patienceRatio = customer.patience / customer.maxPatience;
        if (patienceRatio > 0.7) rating += 1;
        else if (patienceRatio < 0.3) rating -= 1;
        
        if (this.gameState.reputation > 70) rating += 1;
        else if (this.gameState.reputation < 30) rating -= 1;
        
        if (Math.random() < 0.1) rating += Math.random() < 0.5 ? 1 : -1;
        
        return Math.max(1, Math.min(5, rating));
    }

    handleStarRating(rating, customer, ticket, finalPrice) {
        const modal = document.getElementById('rating-modal');
        const stars = document.querySelectorAll('.star');
        const message = document.getElementById('rating-message');
        const tipAmount = document.getElementById('tip-amount');

        stars.forEach((star, index) => {
            star.classList.toggle('active', index < rating);
        });

        const tipPercentage = customer.tipRate * (rating / 5);
        const tip = Math.floor(finalPrice * tipPercentage);
        const total = finalPrice + tip;

        const messages = [
            "Terrible service! 😤",
            "Poor experience 😞", 
            "It was okay 😐",
            "Good chai! 😊",
            "Excellent! 🤩"
        ];
        
        message.textContent = messages[rating - 1];
        tipAmount.textContent = `Payment: ₹${finalPrice} + Tip: ₹${tip} = ₹${total}`;

        const repChange = rating - 3;
        this.gameState.reputation = Math.max(0, Math.min(100, this.gameState.reputation + repChange));

        setTimeout(() => {
            this.finalizeSale(ticket, total, tip, rating);
            modal.classList.add('hidden');
        }, 2000);
    }

    finalizeSale(ticket, total, tip, rating) {
        const profit = total - ticket.chai.cost;

        this.gameState.money += profit;
        this.gameState.revenue += profit;
        this.gameState.customersServed++;
        this.gameState.xp += rating;
        
        this.gameState.dailyStats.customers++;
        this.gameState.dailyStats.revenue += (total - tip);
        this.gameState.dailyStats.tips += tip;

        if (this.gameState.xp >= this.gameState.xpToNext) {
            this.levelUp();
        }

        this.gameState.tickets = this.gameState.tickets.filter(t => t.id !== ticket.id);
        this.gameState.servingCustomer = null;

        this.updateHeader();
        this.renderStats();
        this.renderTickets();
        this.renderCurrentService();
        this.saveDailyHistory();

        this.log(`💰 Sale completed: ₹${total} (₹${tip} tip) - ${rating}⭐`);
        this.showNotification(`₹${profit} profit! ${rating}⭐ rating`, 'success');

        setTimeout(() => this.serveNextCustomer(), 1000);
    }

    renderCustomerQueue() {
        const container = document.getElementById('customer-queue');
        if (!container) return;

        container.innerHTML = '';

        if (this.gameState.customerQueue.length === 0) {
            if (this.gameState.shopOpen) {
                container.innerHTML = '<div class="no-customers">Waiting for customers...</div>';
            } else {
                container.innerHTML = '<div class="no-customers">Shop is closed. Open to serve customers!</div>';
            }
            return;
        }

        this.gameState.customerQueue.forEach((customer, index) => {
            const card = document.createElement('div');
            card.className = `customer-card ${customer.isVIP ? 'vip' : ''}`;
            card.setAttribute('data-customer-id', customer.id);

            const patiencePercentage = (customer.patience / customer.maxPatience) * 100;

            card.innerHTML = `
                <div class="customer-avatar">${customer.avatar}</div>
                <div class="customer-details">
                    <div class="customer-type">${customer.type}${customer.isVIP ? ' (VIP)' : ''}</div>
                    <div class="customer-order">Position ${index + 1} in queue</div>
                </div>
                <div class="customer-patience">
                    <div class="patience-time">${customer.patience}s</div>
                    <div class="patience-bar-container">
                        <div class="patience-bar" style="width: ${patiencePercentage}%"></div>
                    </div>
                </div>
            `;

            container.appendChild(card);
        });
    }

    renderCurrentService() {
        const container = document.getElementById('serving-customer');
        if (!container) return;

        if (!this.gameState.servingCustomer) {
            container.innerHTML = '<div class="no-service">No customer being served</div>';
            return;
        }

        const customer = this.gameState.servingCustomer;
        
        container.innerHTML = `
            <div class="service-display">
                <div class="service-customer-avatar">${customer.avatar}</div>
                <div class="service-info">
                    <div class="service-customer-name">${customer.type}${customer.isVIP ? ' (VIP)' : ''}</div>
                    <div class="service-order">${customer.order ? customer.order.name : 'Taking order...'}</div>
                </div>
            </div>
        `;
    }

    setupAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.log("🔊 Audio system initialized");
        } catch (error) {
            this.log("❌ Audio not available: " + error.message);
        }
    }

    playBrewingSound() {
        if (!this.audioContext || this.gameState.settings.volume === 0) return;
        
        try {
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            const filterNode = this.audioContext.createBiquadFilter();
            
            oscillator.connect(filterNode);
            filterNode.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(150, this.audioContext.currentTime + 0.5);
            
            filterNode.type = 'highpass';
            filterNode.frequency.setValueAtTime(800, this.audioContext.currentTime);
            
            const volume = this.gameState.settings.volume;
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3 * volume, this.audioContext.currentTime + 0.2);
            gainNode.gain.linearRampToValueAtTime(0.2 * volume, this.audioContext.currentTime + 2);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 3);
            
        } catch (error) {
            this.log("❌ Audio playback error: " + error.message);
        }
    }

    playCompletionSound() {
        if (!this.audioContext || this.gameState.settings.volume === 0) return;
        
        try {
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659, this.audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(784, this.audioContext.currentTime + 0.2);
            
            const volume = this.gameState.settings.volume;
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.2 * volume, this.audioContext.currentTime + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.5);
            
        } catch (error) {
            this.log("❌ Audio playback error: " + error.message);
        }
    }

    initializeCanvasAnimations() {
        [1, 2].forEach(kettleId => {
            const canvas = document.querySelector(`#brewing-kettle-${kettleId} .brewing-canvas`);
            if (canvas) {
                const ctx = canvas.getContext('2d');
                this.canvasAnimations[kettleId] = {
                    canvas: canvas,
                    ctx: ctx,
                    beans: this.createBeans(8),
                    animationFrame: null
                };
            }
        });
    }

    createBeans(count) {
        const beans = [];
        for (let i = 0; i < count; i++) {
            beans.push({
                angle: (Math.PI * 2 * i) / count,
                radius: 15 + Math.random() * 10,
                speed: 0.02 + Math.random() * 0.01,
                size: 3 + Math.random() * 2
            });
        }
        return beans;
    }

    startCanvasAnimation(kettleId) {
        const animation = this.canvasAnimations[kettleId];
        if (!animation) return;

        const animate = () => {
            if (!this.brewingStations[kettleId].brewing) return;

            const { canvas, ctx, beans } = animation;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            beans.forEach(bean => {
                bean.angle += bean.speed * this.gameState.settings.animationSpeed;
                
                const x = centerX + Math.cos(bean.angle) * bean.radius;
                const y = centerY + Math.sin(bean.angle) * bean.radius;

                ctx.beginPath();
                ctx.fillStyle = '#8B4513';
                ctx.ellipse(x, y, bean.size, bean.size * 0.7, bean.angle, 0, Math.PI * 2);
                ctx.fill();

                ctx.beginPath();
                ctx.fillStyle = '#A0522D';
                ctx.ellipse(x - bean.size * 0.3, y - bean.size * 0.3, bean.size * 0.4, bean.size * 0.3, bean.angle, 0, Math.PI * 2);
                ctx.fill();
            });

            animation.animationFrame = requestAnimationFrame(animate);
        };

        animation.animationFrame = requestAnimationFrame(animate);
    }

    stopCanvasAnimation(kettleId) {
        const animation = this.canvasAnimations[kettleId];
        if (animation && animation.animationFrame) {
            cancelAnimationFrame(animation.animationFrame);
            animation.animationFrame = null;
            animation.ctx.clearRect(0, 0, animation.canvas.width, animation.canvas.height);
        }
    }

    updateAnimationSpeed() {
        const speed = this.gameState.settings.animationSpeed;
        document.documentElement.style.setProperty('--animation-speed', speed);
        this.log(`⚡ Animation speed updated to ${speed}x`);
    }

    log(message) {
        const timestamp = new Date().toLocaleTimeString();
        this.debugMessages.unshift(`[${timestamp}] ${message}`);
        if (this.debugMessages.length > 20) {
            this.debugMessages.pop();
        }
        console.log(message);
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notifications');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // ROBUST PAUSE FUNCTIONALITY
    pauseGame() {
        if (this.paused) return;
        
        this.paused = true;
        this.log("⏸️ Game paused");
        
        this.stopAllTimers();
        document.body.classList.add('paused');
        
        const pauseModal = document.getElementById('pause-modal');
        if (pauseModal) {
            pauseModal.classList.remove('hidden');
        }
        
        Object.keys(this.canvasAnimations).forEach(kettleId => {
            this.stopCanvasAnimation(kettleId);
        });
        
        this.showNotification('Game paused', 'info');
    }

    resumeGame() {
        if (!this.paused) return;
        
        this.paused = false;
        this.log("▶️ Game resumed");
        
        document.body.classList.remove('paused');
        
        const pauseModal = document.getElementById('pause-modal');
        if (pauseModal) {
            pauseModal.classList.add('hidden');
        }
        
        if (this.gameState.shopOpen) {
            this.restartGameTimers();
        }
        
        Object.keys(this.brewingStations).forEach(kettleId => {
            if (this.brewingStations[kettleId].brewing) {
                this.startCanvasAnimation(kettleId);
            }
        });
        
        this.showNotification('Game resumed', 'success');
    }

    togglePause() {
        if (this.paused) {
            this.resumeGame();
        } else {
            this.pauseGame();
        }
    }

    stopAllTimers() {
        Object.keys(this.timers).forEach(timerName => {
            if (this.timers[timerName]) {
                clearInterval(this.timers[timerName]);
                this.timers[timerName] = null;
            }
        });

        Object.keys(this.brewingStations).forEach(kettleId => {
            if (this.brewingStations[kettleId].timer) {
                clearInterval(this.brewingStations[kettleId].timer);
                this.brewingStations[kettleId].timer = null;
            }
        });
    }

    restartGameTimers() {
        if (this.paused) return;
        
        this.startGameClock();
        
        if (this.gameState.shopOpen) {
            this.startGameLoop();
        }
        
        this.startPatienceDecay();
        
        Object.keys(this.brewingStations).forEach(kettleId => {
            const station = this.brewingStations[kettleId];
            if (station.brewing && station.ticket) {
                this.continueBrewingProcess(kettleId, station.ticket);
            }
        });
    }

    saveGame() {
        try {
            const saveData = {
                gameState: this.gameState,
                gameData: this.gameData,
                brewingStations: this.brewingStations,
                dailyHistory: this.dailyHistory,
                timestamp: new Date().toISOString(),
                version: "3.1.0"
            };
            
            const dataStr = JSON.stringify(saveData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const exportFileDefaultName = `chai-shop-enhanced-${new Date().toISOString().slice(0, 19).replace(/:/g, '')}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.href = URL.createObjectURL(dataBlob);
            linkElement.download = exportFileDefaultName;
            document.body.appendChild(linkElement);
            linkElement.click();
            document.body.removeChild(linkElement);
            
            this.log(`💾 Game saved: ${exportFileDefaultName}`);
            this.showNotification('Game saved successfully!', 'success');
        } catch (error) {
            this.log(`❌ Save error: ${error.message}`);
            this.showNotification('Failed to save game', 'error');
        }
    }

    loadGame(fileData) {
        try {
            const saveData = JSON.parse(fileData);
            
            if (!saveData.gameState || !saveData.gameData) {
                throw new Error('Invalid save file format');
            }
            
            this.stopAllTimers();
            
            this.gameState = { ...this.gameState, ...saveData.gameState };
            this.gameData = { ...this.gameData, ...saveData.gameData };
            
            if (saveData.brewingStations) {
                this.brewingStations = saveData.brewingStations;
            }
            
            if (saveData.dailyHistory) {
                this.dailyHistory = saveData.dailyHistory;
            }
            
            this.paused = false;
            
            this.renderUI();
            this.updateShopControls();
            this.updateAnimationSpeed();
            this.updateTimeDisplay();
            
            if (this.gameState.shopOpen) {
                this.restartGameTimers();
            }
            
            this.log(`📁 Game loaded from save (${saveData.timestamp})`);
            this.showNotification('Game loaded successfully!', 'success');
            this.resumeGame();
            
        } catch (error) {
            this.log(`❌ Load error: ${error.message}`);
            this.showNotification('Failed to load game: Invalid save file', 'error');
        }
    }

    restartGame() {
        if (confirm('Are you sure you want to restart the game? All progress will be lost!')) {
            this.log("🔄 Game restart confirmed");
            localStorage.removeItem('chaiShop_reputation');
            localStorage.removeItem('chaiShop_dailyHistory');
            window.location.reload();
        }
    }

    quitGame() {
        if (confirm('Are you sure you want to quit? Any unsaved progress will be lost!')) {
            this.log("🚪 Game quit confirmed");
            window.location.reload();
        }
    }

    endDay() {
        if (!this.gameState.shopOpen) {
            this.showNotification('Shop must be open to end the day!', 'error');
            return;
        }

        this.log("🌙 Ending day " + this.gameState.currentDay);
        
        this.gameState.shopOpen = false;
        this.stopGameLoop();
        this.updateShopControls();
        
        this.completeAllBrewing();
        
        const dayDuration = Math.floor((Date.now() - this.gameState.dailyStats.startTime) / 1000);
        const dailySummary = {
            day: this.gameState.currentDay,
            customers: this.gameState.dailyStats.customers,
            revenue: this.gameState.dailyStats.revenue,
            tips: this.gameState.dailyStats.tips,
            duration: dayDuration,
            reputation: this.gameState.reputation,
            timestamp: new Date().toISOString()
        };
        
        this.dailyHistory.unshift(dailySummary);
        if (this.dailyHistory.length > 30) {
            this.dailyHistory.pop();
        }
        
        this.saveDailyHistory();
        this.showDailySummary(dailySummary);
    }

    showDailySummary(summary) {
        const modal = document.getElementById('daily-summary-modal');
        const content = document.getElementById('daily-summary-content');
        
        if (!modal || !content) return;
        
        const hours = Math.floor(summary.duration / 3600);
        const minutes = Math.floor((summary.duration % 3600) / 60);
        
        const repStars = '★'.repeat(Math.floor(summary.reputation / 20)) + '☆'.repeat(5 - Math.floor(summary.reputation / 20));
        
        content.innerHTML = `
            <h3>Day ${summary.day} Complete!</h3>
            <div class="daily-summary-stats">
                <div class="daily-stat">
                    <div class="daily-stat-value">${summary.customers}</div>
                    <div class="daily-stat-label">Customers Served</div>
                </div>
                <div class="daily-stat">
                    <div class="daily-stat-value">₹${summary.revenue}</div>
                    <div class="daily-stat-label">Revenue Earned</div>
                </div>
                <div class="daily-stat">
                    <div class="daily-stat-value">₹${summary.tips}</div>
                    <div class="daily-stat-label">Tips Received</div>
                </div>
                <div class="daily-stat">
                    <div class="daily-stat-value">${summary.reputation}/100 ${repStars}</div>
                    <div class="daily-stat-label">Final Reputation</div>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        this.log("📊 Daily summary displayed");
    }

    startNewDay() {
        this.gameState.currentDay++;
        this.gameState.gameTime = { hour: 9, minute: 0 };
        this.gameState.dailyStats = {
            customers: 0,
            revenue: 0,
            tips: 0,
            startTime: Date.now()
        };
        
        this.gameState.tickets = [];
        this.gameState.customerQueue = [];
        this.gameState.servingCustomer = null;
        
        Object.values(this.gameState.employees).forEach(emp => {
            emp.stress = 0;
            if (emp.role !== 'none') emp.status = 'active';
        });
        
        Object.keys(this.brewingStations).forEach(kettleId => {
            this.brewingStations[kettleId] = { brewing: false, ticket: null, timer: null, progress: 0 };
        });
        
        const modal = document.getElementById('daily-summary-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
        
        this.renderUI();
        this.updateShopControls();
        this.updateTimeDisplay();
        this.showNotification(`🌅 Day ${this.gameState.currentDay} started!`, 'success');
        this.log("🌅 New day started: " + this.gameState.currentDay);
    }

    completeAllBrewing() {
        Object.keys(this.brewingStations).forEach(kettleId => {
            const station = this.brewingStations[kettleId];
            if (station.brewing && station.ticket) {
                this.finishBrewing(kettleId, station.ticket, true);
            }
        });
    }

    showResearchModal() {
        const modal = document.getElementById('research-modal');
        const tree = document.getElementById('research-tree');
        
        if (!modal || !tree) return;
        
        tree.innerHTML = `
            <div class="research-category">
                <h4>🏭 Shop Facilities</h4>
                <div class="research-upgrades">
                    <div class="research-upgrade ${this.gameState.research.premiumKettle.purchased ? 'purchased' : ''}" data-upgrade="premiumKettle">
                        <div class="research-upgrade-info">
                            <div class="research-upgrade-name">Premium Kettle</div>
                            <div class="research-upgrade-desc">25% faster brewing</div>
                        </div>
                        <div class="research-upgrade-cost">${this.gameState.research.premiumKettle.purchased ? '✓' : '₹' + this.gameState.research.premiumKettle.cost}</div>
                    </div>
                    <div class="research-upgrade ${this.gameState.research.customerAttractor.purchased ? 'purchased' : ''}" data-upgrade="customerAttractor">
                        <div class="research-upgrade-info">
                            <div class="research-upgrade-name">Customer Magnet</div>
                            <div class="research-upgrade-desc">Attract customers faster</div>
                        </div>
                        <div class="research-upgrade-cost">${this.gameState.research.customerAttractor.purchased ? '✓' : '₹' + this.gameState.research.customerAttractor.cost}</div>
                    </div>
                </div>
            </div>
            <div class="research-category">
                <h4>🤖 Automation</h4>
                <div class="research-upgrades">
                    <div class="research-upgrade ${this.gameState.research.automaticBrewing.purchased ? 'purchased' : ''}" data-upgrade="automaticBrewing">
                        <div class="research-upgrade-info">
                            <div class="research-upgrade-name">Automatic Brewing</div>
                            <div class="research-upgrade-desc">Auto-assign tickets to available cooks</div>
                        </div>
                        <div class="research-upgrade-cost">${this.gameState.research.automaticBrewing.purchased ? '✓' : '₹' + this.gameState.research.automaticBrewing.cost}</div>
                    </div>
                    <div class="research-upgrade ${this.gameState.research.fasterService.purchased ? 'purchased' : ''}" data-upgrade="fasterService">
                        <div class="research-upgrade-info">
                            <div class="research-upgrade-name">Faster Service</div>
                            <div class="research-upgrade-desc">Cashier takes orders 50% faster</div>
                        </div>
                        <div class="research-upgrade-cost">${this.gameState.research.fasterService.purchased ? '✓' : '₹' + this.gameState.research.fasterService.cost}</div>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        this.bindResearchEvents();
    }

    bindResearchEvents() {
        const upgrades = document.querySelectorAll('.research-upgrade:not(.purchased)');
        upgrades.forEach(upgrade => {
            upgrade.onclick = () => {
                const upgradeKey = upgrade.dataset.upgrade;
                this.purchaseResearch(upgradeKey);
            };
        });
    }

    purchaseResearch(upgradeKey) {
        const upgrade = this.gameState.research[upgradeKey];
        if (!upgrade || upgrade.purchased) return;
        
        if (this.gameState.money < upgrade.cost) {
            this.showNotification('Not enough money!', 'error');
            return;
        }
        
        this.gameState.money -= upgrade.cost;
        upgrade.purchased = true;
        
        this.log(`🔬 Research purchased: ${upgradeKey}`);
        this.showNotification(`Research complete: ${upgradeKey.replace(/([A-Z])/g, ' $1')}`, 'success');
        
        if (upgradeKey === 'automaticBrewing' && this.gameState.shopOpen) {
            this.startAutomaticBrewing();
        }
        
        this.renderUI();
        this.showResearchModal();
    }

    bindKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                
                // Don't allow pause if role assignment modal is open
                const roleModal = document.getElementById('role-assignment-modal');
                if (roleModal && !roleModal.classList.contains('hidden')) {
                    this.log("🔑 Escape blocked - role assignment in progress");
                    this.showNotification('Please complete role assignment first!', 'warning');
                    return;
                }
                
                this.togglePause();
                return;
            }
            
            if (!this.paused) return;
            
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.saveGame();
                return;
            }
            
            if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                const loadFileInput = document.getElementById('load-file-input');
                if (loadFileInput) {
                    loadFileInput.click();
                }
                return;
            }
        });
    }

    updateShopControls() {
        const shopBtn = document.getElementById('shop-control-btn');
        const endDayBtn = document.getElementById('end-day-btn');
        const shopStatus = document.getElementById('shop-status');
        
        if (!shopBtn || !shopStatus) return;
        
        if (!this.gameState.rolesAssigned) {
            shopBtn.disabled = true;
            shopBtn.textContent = '🏪 Assign Roles First';
            shopBtn.className = 'btn btn--primary shop-control-btn';
            shopStatus.innerHTML = '<span class="status status--error">Roles Not Set</span>';
            if (endDayBtn) endDayBtn.classList.add('hidden');
            return;
        }
        
        shopBtn.disabled = false;
        
        if (this.gameState.shopOpen) {
            shopBtn.textContent = '🔒 Close Shop';
            shopBtn.className = 'btn btn--primary shop-control-btn close';
            shopStatus.innerHTML = '<span class="status status--success">Open</span>';
            if (endDayBtn) endDayBtn.classList.remove('hidden');
        } else {
            shopBtn.textContent = '🏪 Open Shop';
            shopBtn.className = 'btn btn--primary shop-control-btn open';
            shopStatus.innerHTML = '<span class="status status--error">Closed</span>';
            if (endDayBtn) endDayBtn.classList.add('hidden');
        }
    }

    toggleShop() {
        if (!this.gameState.rolesAssigned) {
            this.showNotification('Please assign employee roles first!', 'error');
            return;
        }
        
        this.gameState.shopOpen = !this.gameState.shopOpen;
        
        if (this.gameState.shopOpen) {
            this.startGameLoop();
            this.showNotification('Shop is now open! Customers will start arriving.', 'success');
        } else {
            this.stopGameLoop();
            this.showNotification('Shop is now closed.', 'info');
        }
        
        this.updateShopControls();
        this.renderCustomerQueue();
    }

    startGameLoop() {
        if (this.paused) return;
        
        this.unlockChaisForLevel();
        
        setTimeout(() => {
            if (this.gameState.shopOpen && !this.paused) {
                this.generateCustomer();
            }
        }, 3000);
        
        let interval = this.isRushHour() ? 5000 : 10000;
        if (this.gameState.research.customerAttractor.purchased) {
            interval *= 0.7;
        }
        
        this.timers.customerGeneration = setInterval(() => {
            if (this.gameState.shopOpen && !this.paused) {
                const newInterval = this.isRushHour() ? 5000 : 10000;
                if (newInterval !== interval) {
                    clearInterval(this.timers.customerGeneration);
                    interval = newInterval;
                    this.timers.customerGeneration = setInterval(() => {
                        if (this.gameState.shopOpen && !this.paused) {
                            this.generateCustomer();
                        }
                    }, interval);
                }
                this.generateCustomer();
            }
        }, interval);

        if (this.gameState.research.automaticBrewing.purchased) {
            this.startAutomaticBrewing();
        }
    }

    startAutomaticBrewing() {
        if (this.timers.autoBrewing) {
            clearInterval(this.timers.autoBrewing);
        }
        
        this.timers.autoBrewing = setInterval(() => {
            if (!this.paused && this.gameState.shopOpen && this.gameState.research.automaticBrewing.purchased) {
                this.dispatchTickets();
            }
        }, 1000);
        
        this.log("🤖 Automatic brewing system started");
    }

    dispatchTickets() {
        const availableTickets = this.gameState.tickets.filter(ticket => !ticket.brewing && !ticket.completed);
        const availableCooks = Object.values(this.gameState.employees).filter(emp => emp.role === 'cook' && emp.status === 'active');
        const availableStations = Object.keys(this.brewingStations).filter(id => !this.brewingStations[id].brewing);
        
        if (availableTickets.length > 0 && availableCooks.length > 0 && availableStations.length > 0) {
            const ticket = availableTickets[0];
            const stationId = availableStations[0];
            
            this.startBrewing(stationId, ticket);
            this.log(`🤖 Auto-brewing: ${ticket.chai.name} assigned to kettle ${stationId}`);
        }
    }

    stopGameLoop() {
        if (this.timers.customerGeneration) {
            clearInterval(this.timers.customerGeneration);
            this.timers.customerGeneration = null;
        }

        if (this.timers.autoBrewing) {
            clearInterval(this.timers.autoBrewing);
            this.timers.autoBrewing = null;
        }
    }

    renderUI() {
        this.updateHeader();
        this.renderEmployees();
        this.renderChaiMenu();
        this.renderTickets();
        this.renderStats();
        this.renderBrewingStations();
        this.renderResearchStatus();
        this.updateShopControls();
        this.renderCustomerQueue();
        this.renderCurrentService();
        this.updateTimeDisplay();
    }

    updateHeader() {
        const playerMoneyEl = document.getElementById('player-money');
        const playerLevelEl = document.getElementById('player-level');
        const xpProgressEl = document.getElementById('xp-progress');
        const currentDayEl = document.getElementById('current-day');
        
        if (playerMoneyEl) playerMoneyEl.textContent = this.gameState.money.toLocaleString();
        if (playerLevelEl) playerLevelEl.textContent = this.gameState.level;
        if (currentDayEl) currentDayEl.textContent = this.gameState.currentDay;
        if (xpProgressEl) {
            const xpPercentage = (this.gameState.xp / this.gameState.xpToNext) * 100;
            xpProgressEl.style.width = `${Math.min(100, xpPercentage)}%`;
        }
    }

    renderEmployees() {
        const container = document.getElementById('employees-list');
        if (!container) return;
        
        container.innerHTML = '';
        
        Object.values(this.gameState.employees).forEach(employee => {
            const employeeEl = document.createElement('div');
            let status = employee.status;
            
            if (employee.stress > 70) {
                status = 'stressed';
            }
            
            employeeEl.className = `employee ${status}`;
            
            employeeEl.innerHTML = `
                <div class="employee-avatar">${employee.avatar}</div>
                <div class="employee-info">
                    <div class="employee-name">${employee.name}</div>
                    <div class="employee-role">${employee.role}${employee.stress > 50 ? ` (Stress: ${Math.floor(employee.stress)}%)` : ''}</div>
                </div>
                <div class="employee-status ${status}">${status}</div>
            `;
            
            container.appendChild(employeeEl);
        });
    }

    renderChaiMenu() {
        const container = document.getElementById('chai-categories');
        if (!container) return;
        
        container.innerHTML = '';
        
        const categories = {
            traditional: { title: "Level 1: Traditional Chais", level: 1 },
            regional: { title: "Level 3: Regional Chais", level: 3 },
            fusion: { title: "Level 5: Fusion Chais", level: 5 },
            premium: { title: "Level 7: Premium Kahwa", level: 7 }
        };
        
        Object.entries(categories).forEach(([categoryKey, categoryData]) => {
            const categoryEl = document.createElement('div');
            categoryEl.className = 'chai-category';
            
            const isUnlocked = this.gameState.level >= categoryData.level;
            const titleClass = isUnlocked ? '' : ' locked';
            
            categoryEl.innerHTML = `
                <div class="category-title${titleClass}">${categoryData.title}</div>
                <div class="chai-items" id="chai-items-${categoryKey}"></div>
            `;
            
            container.appendChild(categoryEl);
            
            const itemsContainer = categoryEl.querySelector(`#chai-items-${categoryKey}`);
            Object.entries(this.gameData.chais)
                .filter(([_, chai]) => chai.category === categoryKey)
                .forEach(([chaiId, chai]) => {
                    const chaiEl = document.createElement('div');
                    chaiEl.className = `chai-item${chai.unlocked ? '' : ' locked'}`;
                    
                    chaiEl.innerHTML = `
                        <div class="chai-icon">${chai.icon}</div>
                        <div class="chai-name">${chai.name}</div>
                        <div class="chai-price">₹${chai.price}</div>
                    `;
                    
                    itemsContainer.appendChild(chaiEl);
                });
        });
    }

    renderTickets() {
        const container = document.getElementById('tickets-list');
        const countEl = document.getElementById('tickets-count');
        const autoBrewingStatus = document.getElementById('auto-brewing-status');
        
        if (countEl) {
            countEl.textContent = this.gameState.tickets.length;
        }

        if (autoBrewingStatus) {
            if (this.gameState.research.automaticBrewing.purchased) {
                autoBrewingStatus.textContent = 'Auto-brewing: Active';
                autoBrewingStatus.className = 'auto-brewing-status active';
            } else {
                autoBrewingStatus.textContent = 'Auto-brewing: Disabled';
                autoBrewingStatus.className = 'auto-brewing-status';
            }
        }
        
        if (!container) return;
        
        container.innerHTML = '';
        
        if (this.gameState.tickets.length === 0) {
            container.innerHTML = '<div class="no-tickets">No tickets yet...</div>';
            return;
        }
        
        this.gameState.tickets.forEach(ticket => {
            const ticketEl = document.createElement('div');
            let ticketClass = 'ticket';
            if (ticket.brewing) ticketClass += ' brewing';
            if (ticket.completed) ticketClass += ' completed';
            
            ticketEl.className = ticketClass;
            ticketEl.dataset.ticketId = ticket.id;
            
            const timeAgo = Math.floor((Date.now() - ticket.timestamp) / 1000);
            
            let statusText = '';
            if (ticket.completed) {
                statusText = '<div class="ticket-status completed">Ready for pickup!</div>';
            } else if (ticket.brewing) {
                statusText = `<div class="ticket-status brewing">Brewing on kettle ${ticket.kettleId}...</div>`;
            }
            
            ticketEl.innerHTML = `
                <div class="ticket-header">
                    <div class="ticket-chai">${ticket.chai.icon} ${ticket.chai.name}</div>
                    <div class="ticket-time">${timeAgo}s ago</div>
                </div>
                <div class="ticket-customer">
                    <span class="ticket-customer-avatar">${ticket.customer.avatar}</span>
                    <span>${ticket.customer.type}${ticket.customer.isVIP ? ' (VIP)' : ''}</span>
                </div>
                ${statusText}
            `;
            
            container.appendChild(ticketEl);
        });
    }

    renderStats() {
        const dailyCustomersEl = document.getElementById('daily-customers');
        const dailyRevenueEl = document.getElementById('daily-revenue');
        const dailyTipsEl = document.getElementById('daily-tips');
        const reputationEl = document.getElementById('reputation');
        
        if (dailyCustomersEl) dailyCustomersEl.textContent = this.gameState.dailyStats.customers;
        if (dailyRevenueEl) dailyRevenueEl.textContent = this.gameState.dailyStats.revenue;
        if (dailyTipsEl) dailyTipsEl.textContent = this.gameState.dailyStats.tips;
        if (reputationEl) {
            const stars = '★'.repeat(Math.floor(this.gameState.reputation / 20)) + '☆'.repeat(5 - Math.floor(this.gameState.reputation / 20));
            reputationEl.textContent = `${this.gameState.reputation}/100 ${stars}`;
        }
    }

    renderBrewingStations() {
        Object.keys(this.brewingStations).forEach(kettleId => {
            const station = this.brewingStations[kettleId];
            const statusEl = document.getElementById(`brewing-status-${kettleId}`);
            
            if (statusEl) {
                if (station.brewing) {
                    statusEl.textContent = `Brewing ${station.ticket.chai.name}`;
                    statusEl.className = 'brewing-status brewing';
                } else {
                    statusEl.textContent = 'Available';
                    statusEl.className = 'brewing-status';
                }
            }
        });
    }

    renderResearchStatus() {
        const statusEl = document.getElementById('upgrade-status');
        if (!statusEl) return;
        
        const activeUpgrades = [];
        Object.entries(this.gameState.research).forEach(([key, upgrade]) => {
            if (upgrade.purchased) {
                const name = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                activeUpgrades.push(name);
            }
        });
        
        if (activeUpgrades.length > 0) {
            statusEl.innerHTML = `<div class="upgrade-active">Active: ${activeUpgrades.join(', ')}</div>`;
        } else {
            statusEl.innerHTML = 'No research completed';
        }
    }

    unlockChaisForLevel() {
        Object.entries(this.gameData.chais).forEach(([chaiId, chai]) => {
            if (chai.level <= this.gameState.level) {
                chai.unlocked = true;
            }
        });
        this.renderChaiMenu();
    }

    levelUp() {
        this.gameState.level++;
        this.gameState.xp = 0;
        this.gameState.xpToNext = 20 * this.gameState.level;
        
        this.log(`🎉 Level Up! Now level ${this.gameState.level}`);
        this.showNotification(`🎉 Level Up! Welcome to Level ${this.gameState.level}!`, 'success');
        
        this.unlockChaisForLevel();
    }

    startBrewing(kettleId, ticket) {
        if (this.paused) return;
        
        const station = this.brewingStations[kettleId];
        if (station.brewing) {
            this.log(`❌ Kettle ${kettleId} is already brewing`);
            return;
        }
        
        const cook = Object.values(this.gameState.employees).find(emp => emp.role === 'cook' && emp.status === 'active');
        if (!cook) {
            this.log("❌ No active cook available for brewing");
            return;
        }
        
        cook.status = 'working';
        station.brewing = true;
        station.ticket = ticket;
        station.progress = 0;
        ticket.brewing = true;
        ticket.kettleId = kettleId;
        
        this.log(`👨‍🍳 ${cook.name} started brewing ${ticket.chai.name} on kettle ${kettleId}`);
        
        this.renderEmployees();
        this.renderTickets();
        this.renderBrewingStations();
        
        this.startBrewingAnimation(kettleId, ticket);
        this.playBrewingSound();
        
        this.showNotification(`Brewing ${ticket.chai.name} on kettle ${kettleId}`, 'info');
    }

    startBrewingAnimation(kettleId, ticket) {
        if (this.paused) return;
        
        const kettle = document.getElementById(`brewing-kettle-${kettleId}`);
        const progress = document.getElementById(`brewing-progress-${kettleId}`);
        
        if (kettle) {
            kettle.classList.add('brewing');
        }
        
        this.startCanvasAnimation(kettleId);
        
        let brewTime = ticket.chai.time * 1000;
        
        if (this.gameState.research.premiumKettle.purchased) {
            brewTime *= 0.75;
        }
        
        const cook = Object.values(this.gameState.employees).find(emp => emp.role === 'cook' && emp.status === 'working');
        if (cook && cook.stress > 50) {
            brewTime *= 1.3;
        }
        
        let currentTime = 0;
        const updateInterval = 50;
        const station = this.brewingStations[kettleId];
        
        station.timer = setInterval(() => {
            if (this.paused) return;
            
            currentTime += updateInterval;
            const percentage = Math.min(100, (currentTime / brewTime) * 100);
            station.progress = percentage;
            
            if (progress) {
                progress.style.width = `${percentage}%`;
            }
            
            if (currentTime >= brewTime) {
                clearInterval(station.timer);
                station.timer = null;
                this.finishBrewing(kettleId, ticket);
            }
        }, updateInterval);
    }

    continueBrewingProcess(kettleId, ticket) {
        this.startBrewingAnimation(kettleId, ticket);
    }

    finishBrewing(kettleId, ticket, forceComplete = false) {
        this.log(`🔥 Finishing brewing for ${ticket.chai.name} on kettle ${kettleId}`);
        
        const station = this.brewingStations[kettleId];
        const kettle = document.getElementById(`brewing-kettle-${kettleId}`);
        const progress = document.getElementById(`brewing-progress-${kettleId}`);
        
        if (kettle) {
            kettle.classList.remove('brewing');
        }
        if (progress) {
            progress.style.width = '0%';
        }
        
        this.stopCanvasAnimation(kettleId);
        
        const cook = Object.values(this.gameState.employees).find(emp => emp.role === 'cook' && emp.status === 'working');
        if (cook) {
            cook.status = 'active';
        }
        
        station.brewing = false;
        station.ticket = null;
        station.progress = 0;
        
        if (forceComplete) {
            this.completeService(ticket);
        } else {
            ticket.completed = true;
            ticket.brewing = false;
            this.playCompletionSound();
            this.log(`✅ ${ticket.chai.name} finished brewing on kettle ${kettleId}`);
            
            setTimeout(() => {
                this.completeService(ticket);
            }, 1000);
        }
        
        this.renderEmployees();
        this.renderTickets();
        this.renderBrewingStations();
    }

    // BULLETPROOF EVENT BINDING SYSTEM
    bindEvents() {
        this.log("🔗 Setting up bulletproof event binding system...");

        // Shop controls
        const shopControlBtn = document.getElementById('shop-control-btn');
        if (shopControlBtn) {
            shopControlBtn.onclick = (e) => {
                e.preventDefault();
                this.toggleShop();
            };
        }

        const endDayBtn = document.getElementById('end-day-btn');
        if (endDayBtn) {
            endDayBtn.onclick = (e) => {
                e.preventDefault();
                this.endDay();
            };
        }

        // Daily summary
        const startNewDayBtn = document.getElementById('start-new-day-btn');
        if (startNewDayBtn) {
            startNewDayBtn.onclick = (e) => {
                e.preventDefault();
                this.startNewDay();
            };
        }

        const viewHistoryBtn = document.getElementById('view-history-btn');
        if (viewHistoryBtn) {
            viewHistoryBtn.onclick = (e) => {
                e.preventDefault();
                this.showDailyHistory();
            };
        }

        // Pause menu with multiple binding methods
        const pauseBtn = document.getElementById('pause-btn');
        if (pauseBtn) {
            pauseBtn.onclick = (e) => {
                e.preventDefault();
                this.togglePause();
            };
        }

        const resumeBtn = document.getElementById('resume-btn');
        if (resumeBtn) {
            // Multiple binding methods for resume button
            resumeBtn.onclick = (e) => {
                e.preventDefault();
                this.log("🖱️ Resume clicked via onclick");
                this.resumeGame();
            };
            
            resumeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.log("🖱️ Resume clicked via addEventListener");
                this.resumeGame();
            });
            
            resumeBtn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                setTimeout(() => this.resumeGame(), 50);
            });
        }

        const restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.onclick = (e) => {
                e.preventDefault();
                this.restartGame();
            };
        }

        const saveBtn = document.getElementById('save-btn');
        if (saveBtn) {
            saveBtn.onclick = (e) => {
                e.preventDefault();
                this.saveGame();
            };
        }

        const loadBtn = document.getElementById('load-btn');
        if (loadBtn) {
            loadBtn.onclick = (e) => {
                e.preventDefault();
                const loadFileInput = document.getElementById('load-file-input');
                if (loadFileInput) {
                    loadFileInput.click();
                }
            };
        }

        const quitBtn = document.getElementById('quit-btn');
        if (quitBtn) {
            quitBtn.onclick = (e) => {
                e.preventDefault();
                this.quitGame();
            };
        }

        // File input
        const loadFileInput = document.getElementById('load-file-input');
        if (loadFileInput) {
            loadFileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file && file.type === 'application/json') {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        this.loadGame(e.target.result);
                    };
                    reader.readAsText(file);
                }
                e.target.value = '';
            };
        }

        // Research
        const openResearchBtn = document.getElementById('open-research-btn');
        if (openResearchBtn) {
            openResearchBtn.onclick = (e) => {
                e.preventDefault();
                this.showResearchModal();
            };
        }

        const closeResearchBtn = document.getElementById('close-research-btn');
        if (closeResearchBtn) {
            closeResearchBtn.onclick = (e) => {
                e.preventDefault();
                const modal = document.getElementById('research-modal');
                if (modal) {
                    modal.classList.add('hidden');
                }
            };
        }

        // Settings
        const volumeSlider = document.getElementById('volume-slider');
        const volumeDisplay = document.getElementById('volume-display');
        if (volumeSlider && volumeDisplay) {
            volumeSlider.value = this.gameState.settings.volume;
            volumeDisplay.textContent = `${Math.round(this.gameState.settings.volume * 100)}%`;
            
            volumeSlider.oninput = (e) => {
                this.gameState.settings.volume = parseFloat(e.target.value);
                volumeDisplay.textContent = `${Math.round(this.gameState.settings.volume * 100)}%`;
            };
        }

        const animationSpeedSelect = document.getElementById('animation-speed');
        if (animationSpeedSelect) {
            animationSpeedSelect.value = this.gameState.settings.animationSpeed;
            
            animationSpeedSelect.onchange = (e) => {
                this.gameState.settings.animationSpeed = parseFloat(e.target.value);
                this.updateAnimationSpeed();
            };
        }

        // Brewing station clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.kettle')) {
                const kettleContainer = e.target.closest('.kettle-container');
                if (kettleContainer) {
                    const kettleId = kettleContainer.dataset.kettleId;
                    this.handleKettleClick(kettleId);
                }
            }
        });

        this.log("✅ All events bound successfully");
    }

    handleKettleClick(kettleId) {
        if (this.brewingStations[kettleId].brewing) {
            this.showNotification('Kettle is already brewing!', 'warning');
            return;
        }

        const availableTicket = this.gameState.tickets.find(ticket => !ticket.brewing && !ticket.completed);
        if (!availableTicket) {
            this.showNotification('No tickets available for brewing!', 'warning');
            return;
        }

        this.startBrewing(kettleId, availableTicket);
    }

    showDailyHistory() {
        if (this.dailyHistory.length === 0) {
            this.showNotification('No daily history available', 'info');
            return;
        }

        console.log('📊 Daily History:', this.dailyHistory);
        this.showNotification('Daily history logged to console', 'info');
    }

    destroy() {
        this.stopAllTimers();

        Object.keys(this.brewingStations).forEach(kettleId => {
            if (this.brewingStations[kettleId].timer) {
                clearInterval(this.brewingStations[kettleId].timer);
            }
            this.stopCanvasAnimation(kettleId);
        });
        
        if (this.audioContext) {
            this.audioContext.close();
        }
        
        this.log("🛑 Game destroyed");
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log("🍵 Initializing Enhanced Chai Shop Tycoon with Bulletproof Role Assignment");
    window.chaiShopTycoon = new ChaiShopTycoon();
    window.chaiShopTycoon.init();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.chaiShopTycoon) {
        window.chaiShopTycoon.destroy();
    }
});

// Auto-resume audio context on user interaction
document.addEventListener('click', () => {
    if (window.chaiShopTycoon && window.chaiShopTycoon.audioContext && window.chaiShopTycoon.audioContext.state === 'suspended') {
        window.chaiShopTycoon.audioContext.resume();
    }
}, { once: true });