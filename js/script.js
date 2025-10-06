
        // Global state
        let currentPage = 'login';
        let isLoggedIn = false;
        let currentUser = null;
        let cart = [];
        let favorites = [];
        let currentCategory = 'pizza';
        let selectedProduct = null;
        let productQuantity = 1;
        let orders = [];

        // Food data
        const foodData = {
            pizza: [
                { id: 1, name: "Pizza with Pepperoni", price: 12, image: "https://www.eatingonadime.com/wp-content/uploads/2024/08/200KB-Hot-Honey-Pepperoni-Pizza-13.jpg", rating: 4.5, time: "25-30 min", description: "Delicious pepperoni pizza with mozzarella cheese" },
                { id: 2, name: "Pizza with Cheese", price: 14, image: "https://www.oldenburger-professional.com/media/c5/dd/66/1669910692/OLB_Recipe-Pics_Watermark_970x480px_LY01_72dpi_Cheese_Pizza.jpg", rating: 4.8, time: "25-30 min", description: "Classic cheese pizza with extra mozzarella" },
                { id: 3, name: "Pizza with Mushrooms", price: 12, image: "https://www.savingdessert.com/wp-content/uploads/2024/05/Mushroom-Pizza-13-800x533.jpg", rating: 4.3, time: "25-30 min", description: "Fresh mushrooms with garlic sauce" },
                { id: 4, name: "Pizza with Vegetables", price: 13, image: "https://images.arla.com/recordid/F67E678C-299C-46E8-B52D14612437E31D/vegetable-pizza.jpg?width=1269&height=715&mode=crop&format=webp", rating: 4.6, time: "25-30 min", description: "Mixed vegetables with herbs" },
                { id: 5, name: "Pizza with Meat", price: 16, image: "https://thenessykitchen.com/wp-content/uploads/2022/12/pizza-with-hamburger-and-onions.jpg", rating: 4.7, time: "30-35 min", description: "Loaded with various meats" },
                { id: 6, name: "Pizza Margherita", price: 11, image: "https://www.foodandwine.com/thmb/7A7CYdDEKJUUhNcLSrlZ5N8wbHo=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/mozzarella-pizza-margherita-FT-RECIPE0621-11fa41ceb1a5465d9036a23da87dd3d4.jpg", rating: 4.4, time: "20-25 min", description: "Traditional Italian margherita" }
            ],
            burger: [
                { id: 7, name: "Classic Burger", price: 10, image: "https://cf-store.widencdn.net/mccormick/4/0/5/405f4288-99f5-4faa-a1d8-ae0adf6a13bd.png?response-content-disposition=inline%3B%20filename%3D%22frenchs_burger_styled-image_2000x1125.png%22&response-content-type=image%2Fpng&Expires=1759769063&Signature=aEUufEBZ-E8Ur6jnf2zGDPOd7-8kX46LuTK5XHZW2tyuosbuzDQdcZFegw4iukD~YEmntd4lSQBIEgKJXV-ZvCtRA3LbvKy8mLhQHUEIU23JRF6gdtlpSvQZ04A-C6vJ~auZ~XC7XiVcKj4PDB8Z9yVgOVeRikAIG9Pa4BV4dDiPBPS6UB1UKVbn9HXvI91ejaxpF96W4AqGTKgTQ9pc6FADVMk9fqVmK5~zis7c9nqlvmGFSz80bdyLt1GvLhPTRpA2F6amEx2WXpt4IqZQDdRZFjtkOI1RMZ3XZLxL8GsAV5Fot-HZvVWWhdnGElVzACS8lKGGbeFx8JuEUNS2~Q__&Key-Pair-Id=APKAJD5XONOBVWWOA65A", rating: 4.2, time: "15-20 min", description: "Classic beef patty with lettuce" },
                { id: 8, name: "Cheese Burger", price: 12, image: "https://assets.epicurious.com/photos/5c745a108918ee7ab68daf79/1:1/w_1600,c_limit/Smashburger-recipe-120219.jpg", rating: 4.5, time: "15-20 min", description: "Double cheese with special sauce" },
                { id: 9, name: "Bacon Burger", price: 14, image: "https://www.sargento.com/assets/Uploads/Recipe/Image/cheddarbaconcheeseburger__FocusFillWyIwLjAwIiwiMC4wMCIsODAwLDQ3OF0_CompressedW10.jpg", rating: 4.7, time: "20-25 min", description: "Crispy bacon with beef patty" },
                { id: 10, name: "Veggie Burger", price: 9, image: "https://www.realsimple.com/thmb/SU9YyxI_5dFIurutkkGUe0iieLI=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/real-simple-mushroom-black-bean-burgers-recipe-0c365277d4294e6db2daa3353d6ff605.jpg", rating: 4.1, time: "15-20 min", description: "Plant-based veggie patty" }
            ],
            fries: [
                { id: 11, name: "Regular Fries", price: 4, image: "https://thecozycook.com/wp-content/uploads/2020/02/Copycat-McDonalds-French-Fries-.jpg", rating: 4.0, time: "10-15 min", description: "Crispy golden fries" },
                { id: 12, name: "Cheese Fries", price: 6, image: "https://www.acouplecooks.com/wp-content/uploads/2022/06/Cheese-Fries-005.jpg", rating: 4.6, time: "15-20 min", description: "Fries topped with melted cheese" },
                { id: 13, name: "Sweet Potato Fries", price: 5, image: "https://www.2teaspoons.com/wp-content/uploads/2015/12/Sweet-Potato-Fries-IMG_9257-feature.jpg", rating: 4.3, time: "15-20 min", description: "Sweet and crispy fries" }
            ],
            pack: [
                { id: 14, name: "Family Pack", price: 35, image: "https://loveincorporated.blob.core.windows.net/contentimages/main/d84e3322-8112-4470-b8a4-19c4ca152f4d-marks-and-spencer-pizza.jpg", rating: 4.8, time: "35-40 min", description: "Perfect for family sharing" },
                { id: 15, name: "Party Pack", price: 50, image: "https://kababjeespizza.com/_next/image?url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1742285954-sharing-box-1.jpg%3Fq%3D10&w=640&q=75", rating: 4.9, time: "40-45 min", description: "Great for parties and events" },
                { id: 16, name: "Couple Pack", price: 25, image: "hhttps://instagram.fisb20-1.fna.fbcdn.net/v/t51.2885-15/274081463_940962736780228_2460283667263967651_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQuaW1hZ2VfdXJsZ2VuLjEwODB4MTA4MC5zZHIuZjI4ODUuZGVmYXVsdF9pbWFnZS5jMiJ9&_nc_ht=instagram.fisb20-1.fna.fbcdn.net&_nc_cat=104&_nc_oc=Q6cZ2QFYQ338u2IHO8liI_jBAGHPjmeDS0_yh9cZHZCT2f8_j5o2flFJNGog7ngcXrPzYL4&_nc_ohc=zd0mQ-YpD_oQ7kNvwHkgory&_nc_gid=Fvx8JHMG0rnZ0dAlUdVeEQ&edm=APs17CUBAAAA&ccb=7-5&ig_cache_key=Mjc3MzIxNTI4NzA0MDAxODQ2Nw%3D%3D.3-ccb7-5&oh=00_AfetJE8TkAXdMW-HHJLlWWnw4fSjKFU3x1Y5YGg9RlBgNg&oe=68E9C623&_nc_sid=10d13b", rating: 4.5, time: "30-35 min", description: "Perfect for two people" }
            ],
            drinks: [
                { id: 18, name: "Coca Cola", price: 3, image: "https://www.donnybrookfair.ie/cdn/shop/files/54491472Coca-Cola500mlDonnybrookFairCatering_720x.jpg?v=1682526209", rating: 4.5, time: "5 min", description: "Refreshing cola drink" },
                { id: 19, name: "Orange Juice", price: 4, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.7, time: "5 min", description: "Fresh orange juice" },
                { id: 20, name: "Lemonade", price: 3, image: "https://www.eazypeazymealz.com/wp-content/uploads/2022/08/Pineapple-Lemonade-10-683x1024.jpg", rating: 4.3, time: "5 min", description: "Freshly squeezed lemonade" }
            ]
        };

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            setupEventListeners();
            checkAuthStatus();
        });

        // Check authentication status
        function checkAuthStatus() {
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                isLoggedIn = true;
                showMainApp();
            }
        }

        // Show main app after login
        function showMainApp() {
            document.getElementById('mainNavbar').classList.remove('hidden');
            document.getElementById('mobileHeader').classList.remove('hidden');
            updateUserInfo();
            renderPopularItems();
            renderFoodItems(currentCategory);
            renderCart();
            updateCartCounts();
            updateFavoriteCounts();
            initializeNotifications();
        }

        // Update user info across the app
        function updateUserInfo() {
            const name = currentUser.firstName + ' ' + currentUser.lastName;
            document.getElementById('mobileUserName').textContent = currentUser.firstName;
            document.getElementById('desktopUserName').textContent = name;
            document.getElementById('dropdownUserName').textContent = name;
            document.getElementById('dropdownUserEmail').textContent = currentUser.email;
            document.getElementById('welcomeUserName').textContent = currentUser.firstName;
            document.getElementById('profileName').textContent = name;
            document.getElementById('profileEmail').textContent = currentUser.email;
            document.getElementById('profileFirstName').value = currentUser.firstName;
            document.getElementById('profileLastName').value = currentUser.lastName;
            document.getElementById('profileEmailInput').value = currentUser.email;
            document.getElementById('profilePhone').value = currentUser.phone;
        }

        // Navigation
        function navigateTo(page) {
            if (!isLoggedIn && page !== 'login' && page !== 'register' && page !== 'forgotPassword') {
                navigateTo('login');
                showNotification('Please login first', 'warning');
                return;
            }
            
            // Hide all pages
            document.querySelectorAll('.page').forEach(p => {
                p.classList.remove('active');
            });
            
            // Show selected page
            const targetPage = document.getElementById(page + 'Page');
            if (targetPage) {
                targetPage.classList.add('active', 'page-transition');
                currentPage = page;
                
                // Page-specific initialization
                switch(page) {
                    case 'home':
                        renderPopularItems();
                        break;
                    case 'menu':
                        renderFoodItems(currentCategory);
                        break;
                    case 'favorites':
                        renderFavorites();
                        break;
                    case 'cart':
                        renderCartPage();
                        break;
                    case 'checkout':
                        renderCheckoutPage();
                        break;
                    case 'orders':
                        renderOrders();
                        break;
                }
            }
            
            // Close mobile menu
            closeMobileMenu();
        }

        // Authentication handlers
        function handleLogin(event) {
            event.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
            
            // Validation
            let isValid = true;
            
            if (!email) {
                showError('loginEmailError', 'Email is required');
                isValid = false;
            }
            
            if (!password) {
                showError('loginPasswordError', 'Password is required');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Simulate login (in real app, this would be an API call)
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                isLoggedIn = true;
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                showNotification('Login successful! Welcome back!', 'success');
                showMainApp();
                navigateTo('home');
            } else {
                showError('loginEmailError', 'Invalid email or password');
                document.getElementById('loginEmail').classList.add('input-error');
            }
        }

        function handleRegister(event) {
            event.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('registerEmail').value;
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
            
            // Validation
            let isValid = true;
            
            if (!firstName) {
                showError('firstNameError', 'First name is required');
                isValid = false;
            }
            
            if (!lastName) {
                showError('lastNameError', 'Last name is required');
                isValid = false;
            }
            
            if (!email) {
                showError('registerEmailError', 'Email is required');
                isValid = false;
            }
            
            if (!phone) {
                showError('phoneError', 'Phone is required');
                isValid = false;
            }
            
            if (!password) {
                showError('registerPasswordError', 'Password is required');
                isValid = false;
            }
            
            if (password !== confirmPassword) {
                showError('confirmPasswordError', 'Passwords do not match');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email === email)) {
                showError('registerEmailError', 'Email already exists');
                return;
            }
            
            // Create new user
            const newUser = {
                firstName,
                lastName,
                email,
                phone,
                password,
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            showNotification('Registration successful! Please login.', 'success');
            navigateTo('login');
        }

        function handleForgotPassword(event) {
            event.preventDefault();
            
            const email = document.getElementById('forgotEmail').value;
            
            if (!email) {
                showError('forgotEmailError', 'Email is required');
                return;
            }
            
            // Simulate sending reset email
            showNotification('Password reset link sent to your email!', 'success');
            navigateTo('login');
        }

        function logout() {
            currentUser = null;
            isLoggedIn = false;
            localStorage.removeItem('currentUser');
            cart = [];
            favorites = [];
            
            document.getElementById('mainNavbar').classList.add('hidden');
            document.getElementById('mobileHeader').classList.add('hidden');
            
            navigateTo('login');
            showNotification('Logged out successfully', 'info');
        }

        // Setup event listeners
        function setupEventListeners() {
            // Mobile menu
            document.getElementById('mobileMenuBtn').addEventListener('click', openMobileMenu);
            document.getElementById('closeMobileMenu').addEventListener('click', closeMobileMenu);
            document.getElementById('mobileMenuOverlay').addEventListener('click', closeMobileMenu);
            
            // Category buttons
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.category-btn').forEach(b => {
                        b.classList.remove('active');
                        b.classList.add('bg-gray-100', 'hover:bg-gray-200');
                    });
                    
                    this.classList.add('active');
                    this.classList.remove('bg-gray-100', 'hover:bg-gray-200');
                    
                    currentCategory = this.dataset.category;
                    renderFoodItems(currentCategory);
                });
            });
            
            // Search
            document.getElementById('desktopSearch').addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                if (searchTerm.length > 2) {
                    searchFood(searchTerm);
                } else if (searchTerm.length === 0) {
                    renderFoodItems(currentCategory);
                }
            });
            
            // Notifications
            document.getElementById('notificationBtn').addEventListener('click', () => {
                showNotification('You have 3 new notifications', 'info');
            });
            
            document.getElementById('mobileNotificationBtn').addEventListener('click', () => {
                showNotification('You have 3 new notifications', 'info');
            });
        }

        // Mobile menu functions
        function openMobileMenu() {
            document.getElementById('mobileMenu').classList.remove('closed');
            document.getElementById('mobileMenuOverlay').classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenu').classList.add('closed');
            document.getElementById('mobileMenuOverlay').classList.add('hidden');
            document.body.style.overflow = '';
        }

        // Render popular items on home page
        function renderPopularItems() {
            const container = document.getElementById('popularItems');
            const popularItems = [...foodData.pizza.slice(0, 3), ...foodData.burger.slice(0, 3)];
            
            container.innerHTML = '';
            popularItems.forEach(item => {
                const card = createFoodCard(item);
                container.appendChild(card);
            });
            
            setupAddToCartButtons();
        }

        // Create food card element
        function createFoodCard(item) {
            const card = document.createElement('div');
            const isFavorite = favorites.some(fav => fav.id === item.id);
            
            card.className = 'food-card bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg cursor-pointer fade-in';
            card.innerHTML = `
                <div class="relative">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-32 sm:h-40 lg:h-48 object-cover">
                    ${item.rating ? `
                        <div class="absolute top-2 right-2 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
                            <i class="fas fa-star text-yellow-400 text-xs"></i>
                            <span class="text-xs font-medium">${item.rating}</span>
                        </div>
                    ` : ''}
                    <button onclick="toggleFavoriteQuick(${item.id}, event)" class="absolute top-2 left-2 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition">
                        <i class="fas fa-heart ${isFavorite ? 'text-red-500' : 'text-gray-400'}"></i>
                    </button>
                </div>
                <div class="p-2 sm:p-3 lg:p-4">
                    <h3 class="font-bold text-xs sm:text-sm lg:text-lg mb-1 sm:mb-2 line-clamp-2">${item.name}</h3>
                    ${item.time ? `<p class="text-xs text-gray-500 mb-2"><i class="fas fa-clock mr-1"></i>${item.time}</p>` : ''}
                    <div class="flex justify-between items-center">
                        <span class="text-sm sm:text-base lg:text-xl font-bold text-orange-500">$${item.price}</span>
                        <button class="add-to-cart bg-orange-500 hover:bg-orange-600 text-white px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg transition duration-200 text-xs sm:text-sm lg:text-base" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">
                            <i class="fas fa-plus mr-0.5 sm:mr-1"></i> Add
                        </button>
                    </div>
                </div>
            `;
            
            // Add click event for product detail
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart') && !e.target.closest('.fa-heart')) {
                    showProductDetail(item);
                }
            });
            
            return card;
        }

        // Setup add to cart buttons
        function setupAddToCartButtons() {
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const id = parseInt(this.dataset.id);
                    const name = this.dataset.name;
                    const price = parseFloat(this.dataset.price);
                    
                    addToCart(id, name, price);
                });
            });
        }

        // Render food items
        function renderFoodItems(category) {
            const container = document.getElementById('foodItems');
            const items = foodData[category];
            
            container.innerHTML = '';
            items.forEach(item => {
                const card = createFoodCard(item);
                container.appendChild(card);
            });
            
            setupAddToCartButtons();
        }

        // Search food
        function searchFood(searchTerm) {
            const allItems = Object.values(foodData).flat();
            const filteredItems = allItems.filter(item => 
                item.name.toLowerCase().includes(searchTerm)
            );
            
            const container = document.getElementById('foodItems');
            container.innerHTML = '';
            
            if (filteredItems.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full text-center py-8">
                        <i class="fas fa-search text-4xl text-gray-300 mb-4"></i>
                        <p class="text-gray-500">No items found for "${searchTerm}"</p>
                    </div>
                `;
                return;
            }
            
            filteredItems.forEach(item => {
                const card = createFoodCard(item);
                container.appendChild(card);
            });
            
            setupAddToCartButtons();
        }

        // Show product detail
        function showProductDetail(product) {
            selectedProduct = product;
            productQuantity = 1;
            
            document.getElementById('productImage').src = product.image;
            document.getElementById('productName').textContent = product.name;
            document.getElementById('productDescription').textContent = product.description;
            document.getElementById('productPrice').textContent = `$${product.price}`;
            document.getElementById('productTime').textContent = product.time;
            document.getElementById('productQuantity').textContent = productQuantity;
            
            // Update favorite button
            const isFavorite = favorites.some(fav => fav.id === product.id);
            const favoriteBtn = document.getElementById('favoriteBtn');
            favoriteBtn.innerHTML = `<i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>`;
            favoriteBtn.className = `text-2xl ${isFavorite ? 'text-red-500' : 'text-gray-400'} hover:text-red-500 transition`;
            
            // Rating
            const ratingHtml = Array(5).fill(0).map((_, i) => 
                `<i class="fas fa-star ${i < Math.floor(product.rating) ? '' : 'text-gray-300'}"></i>`
            ).join('');
            document.getElementById('productRating').innerHTML = ratingHtml;
            document.getElementById('productReviews').textContent = `(${product.rating} • 234 reviews)`;
            
            navigateTo('productDetail');
        }

        // Product quantity functions
        function increaseQuantity() {
            productQuantity++;
            document.getElementById('productQuantity').textContent = productQuantity;
        }

        function decreaseQuantity() {
            if (productQuantity > 1) {
                productQuantity--;
                document.getElementById('productQuantity').textContent = productQuantity;
            }
        }

        // Add to cart from detail page
        function addToCartFromDetail() {
            if (selectedProduct) {
                for (let i = 0; i < productQuantity; i++) {
                    addToCart(selectedProduct.id, selectedProduct.name, selectedProduct.price);
                }
                navigateTo('menu');
            }
        }

        // Cart functions
        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity++;
                showNotification(`${name} quantity updated!`, 'success');
            } else {
                cart.push({ id, name, price, quantity: 1 });
                showNotification(`${name} added to cart!`, 'success');
            }
            
            renderCart();
            updateCartCounts();
            
            // Pulse animation
            document.getElementById('mobileCartBadge').classList.add('pulse');
            document.getElementById('desktopCartBadge').classList.add('pulse');
            setTimeout(() => {
                document.getElementById('mobileCartBadge').classList.remove('pulse');
                document.getElementById('desktopCartBadge').classList.remove('pulse');
            }, 300);
        }

        function removeFromCart(id) {
            const item = cart.find(item => item.id === id);
            if (item) {
                cart = cart.filter(item => item.id !== id);
                showNotification(`${item.name} removed from cart`, 'info');
            }
            renderCart();
            updateCartCounts();
        }

        function updateQuantity(id, quantity) {
            const item = cart.find(item => item.id === id);
            if (item) {
                if (quantity <= 0) {
                    removeFromCart(id);
                } else {
                    item.quantity = quantity;
                    renderCart();
                }
            }
        }

        function renderCart() {
            const container = document.getElementById('cartItems');
            
            if (cart.length === 0) {
                container.innerHTML = '<p class="text-gray-500 text-center py-4 text-sm">Your cart is empty</p>';
            } else {
                container.innerHTML = '';
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item bg-gray-50 rounded-lg p-2 sm:p-3 flex justify-between items-center';
                    cartItem.innerHTML = `
                        <div class="flex-1 min-w-0">
                            <h4 class="font-medium text-xs sm:text-sm lg:text-base truncate">${item.name}</h4>
                            <p class="text-xs text-gray-500">$${item.price.toFixed(2)} x ${item.quantity}</p>
                        </div>
                        <div class="flex items-center space-x-1 sm:space-x-2">
                            <button class="decrease-qty w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center" data-id="${item.id}">
                                <i class="fas fa-minus text-xs"></i>
                            </button>
                            <span class="w-5 sm:w-6 lg:w-8 text-center text-xs sm:text-sm lg:text-base">${item.quantity}</span>
                            <button class="increase-qty w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center" data-id="${item.id}">
                                <i class="fas fa-plus text-xs"></i>
                            </button>
                            <button class="remove-item ml-1 sm:ml-2 text-red-500 hover:text-red-700" data-id="${item.id}">
                                <i class="fas fa-trash text-xs sm:text-sm"></i>
                            </button>
                        </div>
                    `;
                    container.appendChild(cartItem);
                });
                
                // Add event listeners
                document.querySelectorAll('.decrease-qty').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = parseInt(this.dataset.id);
                        const item = cart.find(item => item.id === id);
                        if (item) updateQuantity(id, item.quantity - 1);
                    });
                });
                
                document.querySelectorAll('.increase-qty').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = parseInt(this.dataset.id);
                        const item = cart.find(item => item.id === id);
                        if (item) updateQuantity(id, item.quantity + 1);
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = parseInt(this.dataset.id);
                        removeFromCart(id);
                    });
                });
            }
            
            updateTotals();
        }

        function renderCartPage() {
            const container = document.getElementById('cartPageItems');
            
            if (cart.length === 0) {
                container.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty</p>';
            } else {
                container.innerHTML = '';
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'flex items-center justify-between p-4 border-b';
                    cartItem.innerHTML = `
                        <div class="flex items-center space-x-4">
                            <img src="https://picsum.photos/seed/item${item.id}/80/80.jpg" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                            <div>
                                <h4 class="font-medium">${item.name}</h4>
                                <p class="text-gray-500">$${item.price.toFixed(2)} x ${item.quantity}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <button class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                                <i class="fas fa-minus text-xs"></i>
                            </button>
                            <span class="w-8 text-center">${item.quantity}</span>
                            <button class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                <i class="fas fa-plus text-xs"></i>
                            </button>
                            <button class="text-red-500 hover:text-red-700 ml-2" onclick="removeFromCart(${item.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    container.appendChild(cartItem);
                });
            }
            
            updateCartTotals();
        }

        function renderCheckoutPage() {
            const container = document.getElementById('checkoutOrderItems');
            
            container.innerHTML = '';
            cart.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'flex justify-between text-sm';
                itemDiv.innerHTML = `
                    <span>${item.name} x ${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                `;
                container.appendChild(itemDiv);
            });
            
            updateCheckoutTotals();
        }

        function updateTotals() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.1;
            const delivery = cart.length > 0 ? 2.99 : 0;
            const total = subtotal + tax + delivery;
            
            document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('delivery').textContent = `$${delivery.toFixed(2)}`;
            document.getElementById('total').textContent = `$${total.toFixed(2)}`;
        }

        function updateCartTotals() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.1;
            const delivery = cart.length > 0 ? 2.99 : 0;
            const total = subtotal + tax + delivery;
            
            document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('cartTax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('cartDelivery').textContent = `$${delivery.toFixed(2)}`;
            document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
        }

        function updateCheckoutTotals() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.1;
            const delivery = cart.length > 0 ? 2.99 : 0;
            const total = subtotal + tax + delivery;
            
            document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('checkoutDelivery').textContent = `$${delivery.toFixed(2)}`;
            document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
        }

        function updateCartCounts() {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('mobileCartBadge').textContent = count;
            document.getElementById('desktopCartBadge').textContent = count;
        }

        // Favorites functions
        function toggleFavorite(id, event) {
            event.stopPropagation();
            const allItems = Object.values(foodData).flat();
            const item = allItems.find(i => i.id === id);
            
            if (!item) return;
            
            const index = favorites.findIndex(fav => fav.id === id);
            
            if (index > -1) {
                favorites.splice(index, 1);
                showNotification(`${item.name} removed from favorites`, 'info');
            } else {
                favorites.push(item);
                showNotification(`${item.name} added to favorites!`, 'success');
                
                // Heart animation
                const heart = event.target.closest('button').querySelector('.fa-heart');
                heart.classList.add('heart-beat');
                setTimeout(() => {
                    heart.classList.remove('heart-beat');
                }, 800);
            }
            
            updateFavoriteCounts();
            
            // Update UI if on favorites page
            if (currentPage === 'favorites') {
                renderFavorites();
            }
        }

        function toggleFavoriteQuick(id, event) {
            toggleFavorite(id, event);
            
            // Update the heart icon
            const heart = event.target.closest('button').querySelector('.fa-heart');
            const isFavorite = favorites.some(fav => fav.id === id);
            heart.className = `fas fa-heart ${isFavorite ? 'text-red-500' : 'text-gray-400'}`;
        }

        function toggleFavorite() {
            if (!selectedProduct) return;
            
            const index = favorites.findIndex(fav => fav.id === selectedProduct.id);
            
            if (index > -1) {
                favorites.splice(index, 1);
                document.getElementById('favoriteBtn').innerHTML = '<i class="far fa-heart"></i>';
                document.getElementById('favoriteBtn').className = 'text-2xl text-gray-400 hover:text-red-500 transition';
                showNotification(`${selectedProduct.name} removed from favorites`, 'info');
            } else {
                favorites.push(selectedProduct);
                document.getElementById('favoriteBtn').innerHTML = '<i class="fas fa-heart text-red-500"></i>';
                document.getElementById('favoriteBtn').className = 'text-2xl text-red-500 hover:text-red-600 transition heart-beat';
                showNotification(`${selectedProduct.name} added to favorites!`, 'success');
            }
            
            updateFavoriteCounts();
        }

        function renderFavorites() {
            const container = document.getElementById('favoriteItems');
            const noFavoritesDiv = document.getElementById('noFavorites');
            
            if (favorites.length === 0) {
                container.innerHTML = '';
                noFavoritesDiv.classList.remove('hidden');
            } else {
                noFavoritesDiv.classList.add('hidden');
                container.innerHTML = '';
                favorites.forEach(item => {
                    const card = createFoodCard(item);
                    container.appendChild(card);
                });
                setupAddToCartButtons();
            }
        }

        function clearAllFavorites() {
            if (confirm('Are you sure you want to clear all favorites?')) {
                favorites = [];
                renderFavorites();
                updateFavoriteCounts();
                showNotification('All favorites cleared', 'info');
            }
        }

        function updateFavoriteCounts() {
            const count = favorites.length;
            document.getElementById('mobileFavoriteCount').textContent = count;
        }

        // Place order
        function placeOrder() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            const orderNumber = Math.floor(Math.random() * 90000) + 10000;
            const total = document.getElementById('checkoutTotal').textContent;
            
            // Add to orders
            orders.unshift({
                id: orderNumber,
                date: new Date().toISOString().split('T')[0],
                status: 'preparing',
                total: parseFloat(total.replace('$', '')),
                items: cart.map(item => item.name)
            });
            
            // Show confirmation
            document.getElementById('orderNumber').textContent = `#${orderNumber}`;
            document.getElementById('confirmationTotal').textContent = total;
            
            // Clear cart
            cart = [];
            renderCart();
            updateCartCounts();
            
            navigateTo('orderConfirmation');
            showNotification('Order placed successfully! 🎉', 'success');
        }

        // Render orders
        function renderOrders() {
            const container = document.getElementById('ordersList');
            
            if (orders.length === 0) {
                container.innerHTML = '<p class="text-gray-500 text-center py-8">No orders yet</p>';
            } else {
                container.innerHTML = '';
                orders.forEach(order => {
                    const orderDiv = document.createElement('div');
                    orderDiv.className = 'border rounded-lg p-4';
                    
                    const statusColor = {
                        preparing: 'text-yellow-600',
                        delivering: 'text-blue-600',
                        delivered: 'text-green-600'
                    }[order.status];
                    
                    orderDiv.innerHTML = `
                        <div class="flex justify-between items-start mb-2">
                            <div>
                                <h3 class="font-bold">Order #${order.id}</h3>
                                <p class="text-sm text-gray-500">${order.date}</p>
                            </div>
                            <span class="${statusColor} font-medium capitalize">${order.status}</span>
                        </div>
                        <div class="text-sm text-gray-600 mb-2">
                            ${order.items.join(', ')}
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="font-bold">$${order.total.toFixed(2)}</span>
                            <button class="text-orange-500 hover:text-orange-600 text-sm">
                                View Details
                            </button>
                        </div>
                    `;
                    container.appendChild(orderDiv);
                });
            }
        }

        // Settings functions
        function saveSettings() {
            showNotification('Settings saved successfully!', 'success');
        }

        function clearCache() {
            if (confirm('Clear all cached data?')) {
                localStorage.clear();
                showNotification('Cache cleared successfully', 'success');
            }
        }

        function deleteAccount() {
            if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                localStorage.removeItem('currentUser');
                logout();
                showNotification('Account deleted successfully', 'info');
            }
        }

        function updateProfile() {
            const firstName = document.getElementById('profileFirstName').value;
            const lastName = document.getElementById('profileLastName').value;
            const email = document.getElementById('profileEmailInput').value;
            const phone = document.getElementById('profilePhone').value;
            
            currentUser.firstName = firstName;
            currentUser.lastName = lastName;
            currentUser.email = email;
            currentUser.phone = phone;
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserInfo();
            
            showNotification('Profile updated successfully!', 'success');
        }

        // Utility functions
        function applyPromoCode(code) {
            showNotification(`Promo code ${code} applied!`, 'success');
        }

        function togglePassword(fieldId) {
            const field = document.getElementById(fieldId);
            const icon = field.nextElementSibling.querySelector('i');
            
            if (field.type === 'password') {
                field.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                field.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        }

        function showError(elementId, message) {
            const errorElement = document.getElementById(elementId);
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
        }

        // Initialize notifications
        function initializeNotifications() {
            setTimeout(() => {
                showNotification('Welcome back! Check out our new deals!', 'info');
            }, 1000);
        }

        // Show notification
        function showNotification(message, type = 'info') {
            const container = document.getElementById('notificationContainer');
            const notification = document.createElement('div');
            const id = Date.now();
            
            const icons = {
                success: 'fa-check-circle',
                error: 'fa-exclamation-circle',
                info: 'fa-info-circle',
                warning: 'fa-exclamation-triangle'
            };
            
            const colors = {
                success: 'bg-green-500',
                error: 'bg-red-500',
                info: 'bg-blue-500',
                warning: 'bg-yellow-500'
            };
            
            notification.className = `notification ${colors[type]} text-white px-4 py-3 rounded-lg shadow-lg slide-in-right`;
            notification.innerHTML = `
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <i class="fas ${icons[type]} mr-3"></i>
                        <span class="text-sm font-medium">${message}</span>
                    </div>
                    <button onclick="closeNotification(${id})" class="ml-4 text-white hover:text-gray-200">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            notification.id = `notification-${id}`;
            
            container.appendChild(notification);
            
            setTimeout(() => {
                closeNotification(id);
            }, 5000);
        }

        // Close notification
        function closeNotification(id) {
            const notification = document.getElementById(`notification-${id}`);
            if (notification) {
                notification.classList.add('slide-out-right');
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }

        // Make closeNotification globally available
        window.closeNotification = closeNotification;