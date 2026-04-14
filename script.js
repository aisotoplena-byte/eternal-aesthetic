document.addEventListener('DOMContentLoaded', () => {

    // --- State Management ---
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let orders = JSON.parse(localStorage.getItem('ea_orders')) || [];
    let currentSearch = '';

    const saveState = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        localStorage.setItem('ea_orders', JSON.stringify(orders));
        updateBadgeCounts();
    };

    // --- UI Elements ---
    const body = document.body;
    const navbar = document.getElementById('navbar');
    const themeToggle = document.getElementById('theme-toggle');
    const searchInput = document.getElementById('search-input');
    const container = document.getElementById('dynamic-products-container');
    const toast = document.getElementById('toast');

    const cartSidebar = document.getElementById('cart-sidebar');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const contactModal = document.getElementById('contact-modal');
    const trackingModal = document.getElementById('tracking-modal');
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutForm = document.getElementById('checkout-form');

    // --- Navbar & Theme ---
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));

    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        if(themeToggle) themeToggle.checked = true;
    }

    if(themeToggle) {
        themeToggle.addEventListener('change', () => {
            const isLight = themeToggle.checked;
            body.classList.toggle('light-mode', isLight);
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    // --- Enhanced Visual Assets ---
    const getUnsplashUrl = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`;

    // --- Devilnight Vampire Gothic Comprehensive Catalog ---
    const productDatabase = [
        // Womens Dresses 
        { id: 1, cat: 'Dresses', title: "Black & White Gothic Lace Halloween Dress", price: 6400, img: getUnsplashUrl('1549474843-ed830215bc97'), desc: "Monochromatic Victorian layers with high-neck obsidian lace detailing.", rating: 4.8, revCount: 92 },
        { id: 2, cat: 'Dresses', title: "Red Velvet Gothic Hooded Medieval Dress", price: 14900, img: getUnsplashUrl('1618354691373-d851c5c3a990'), desc: "Deep crimson ritual velvet with dramatic floor-length trumpet sleeves.", rating: 4.9, revCount: 115 },
        { id: 3, cat: 'Dresses', title: "Black Romantic Gothic Vampire Hooded Dress", price: 10500, img: getUnsplashUrl('Q_4K2qKckPc'), desc: "Sheer nocturnal chiffon with intricate corset lacing and built-in bodice.", rating: 4.7, revCount: 78 },
        { id: 4, cat: 'Dresses', title: "Black and Red Gothic Medieval Vampire Dress", price: 14900, img: getUnsplashUrl('1583743814966-8936f5b7be1a'), desc: "Contrast panelled velvet with silver celestial embroidery on the hem.", rating: 4.9, revCount: 134 },
        { id: 5, cat: 'Dresses', title: "White & Black Velvet Gothic Hooded Gown", price: 14600, img: getUnsplashUrl('1542302302-60191c95eeff'), desc: "Ghost-style white velvet with black lace overlays and skeletal silhouette.", rating: 4.6, revCount: 54 },
        { id: 6, cat: 'Dresses', title: "Deep Crimson Ritual Gown", price: 15200, img: getUnsplashUrl('1611048238354-94c9201242c1'), desc: "A masterpiece of dark romanticism in weighted silk and blood-red lace.", rating: 4.9, revCount: 220 },
        { id: 7, cat: 'Dresses', title: "Black Gothic Dress with Back Spider Net", price: 7100, img: getUnsplashUrl('1510018572596-e40e2619b412'), desc: "Minimalist front with a complex web-woven back pattern.", rating: 4.5, revCount: 67 },
        { id: 8, cat: 'Dresses', title: "Obsidian Lace High-Low Wedding Dress", price: 18500, img: getUnsplashUrl('1549416878-b9ca35c24346'), desc: "Dramatic high-low hem with layered Victorian lace ruffles.", rating: 5.0, revCount: 14 },
        
        // Outerwear (Cloaks & Coats)
        { id: 9, cat: 'Outerwear', title: "Black Noble Gothic Vampire Long Cloak", price: 11700, img: getUnsplashUrl('1551028719-00167b16eac5'), desc: "Traditional 360-degree cloak with stiffened vampire collar and silk lining.", rating: 4.9, revCount: 45 },
        { id: 10, cat: 'Outerwear', title: "Black Gothic Vampire Dark Queen Coat", price: 11900, img: getUnsplashUrl('1551488831-00ddcb6c6bd3'), desc: "Professional vampire attire with silver sigil buttons and flared cuffs.", rating: 4.8, revCount: 38 },
        { id: 11, cat: 'Outerwear', title: "Black Gothic Night Count Vampire Long Cloak", price: 15200, img: getUnsplashUrl('PuWxLpGpStQ'), desc: "Master-grade formal cloak in obsidian velvet with antique metal claps.", rating: 4.9, revCount: 12 },
        { id: 12, cat: 'Outerwear', title: "Black Gothic Lace Dark Queen Long Cape", price: 10000, img: getUnsplashUrl('1605100804763-247f67b454e4'), desc: "Ethereal floor-length lace cape with strategic beadwork and high hood.", rating: 4.6, revCount: 29 },
        { id: 13, cat: 'Outerwear', title: "Obsidian Velvet Hooded Mantle", price: 9200, img: getUnsplashUrl('K050zgWCGFg'), desc: "Short shoulder mantle for swift nocturnal movement.", rating: 4.7, revCount: 56 },
        { id: 14, cat: 'Outerwear', title: "Midnight Sovereign Trench Coat", price: 16800, img: getUnsplashUrl('mxfMB8cZ7CA'), desc: "Heavy-duty waxed cotton trench with custom occult hardware.", rating: 4.9, revCount: 81 },
        
        // Jackets & Tops
        { id: 15, cat: 'Tops', title: "Black Gothic Dark Vampire Queen Style Jacket", price: 14600, img: getUnsplashUrl('upOjeS6d_0g'), desc: "Tight-fit tailored jacket with internal boning for a sharpened silhouette.", rating: 4.8, revCount: 52 },
        { id: 16, cat: 'Tops', title: "Victorian Mourning Blouse", price: 5800, img: getUnsplashUrl('1566433331575-51498d3d5c55'), desc: "Traditional funeral-style blouse with high lace ruffs and pearl buttons.", rating: 4.7, revCount: 102 },
        { id: 17, cat: 'Tops', title: "Black Gothic Witch Sexy Hooded Dress", price: 4800, img: getUnsplashUrl('1551488831-00ddcb6c6bd3'), desc: "Form-fitting ritual piece in breathable midnight hemp fabric.", rating: 4.4, revCount: 104 },
        
        // Accessories
        { id: 18, cat: 'Accessories', title: "Raven Claw Signet Ring", price: 2200, img: getUnsplashUrl('GkQiIOyGVg4'), desc: "Heavy aged-silver claw protecting a dark obsidian core.", rating: 4.9, revCount: 88 },
        { id: 19, cat: 'Accessories', title: "Bloodstone Velvet Choker", price: 2400, img: getUnsplashUrl('1611080626919-7cf5a9dbab5b'), desc: "Deep red resin gem on a premium 2-inch silk velvet ribbon.", rating: 4.9, revCount: 156 },
        { id: 20, cat: 'Accessories', title: "Coffin Wallet Chain", price: 1800, img: getUnsplashUrl('RZPuLHVqAt0'), desc: "Custom industrial chain featuring hand-cast micro-coffin charms.", rating: 4.7, revCount: 310 }
    ];

    // --- Rendering ---
    const renderProducts = (items) => {
        container.innerHTML = items.length === 0 ? '<p class="no-results">No products found.</p>' : '';
        items.forEach(item => {
            const inWishlist = wishlist.some(w => w.id === item.id);
            const cardHTML = `
                <div class="product-card fade-in">
                    <div class="image-container">
                        <img src="${item.img}" onerror="this.src='https://images.unsplash.com/photo-1542302302-60191c95eeff?q=80&w=400';" class="product-img">
                        <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${item.id}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                    </div>
                    <div class="product-info">
                        <div class="product-top">
                            <h3 class="product-title">${item.title}</h3>
                            <div class="product-rating"><span class="stars">★★★★★</span><span class="rev-count">(${item.revCount})</span></div>
                        </div>
                        <p class="product-desc">${item.desc}</p>
                        <div class="price-action">
                            <p class="product-price">₹${item.price.toLocaleString('en-IN')}</p>
                            <button class="btn-icon add-to-cart-btn" data-id="${item.id}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', cardHTML);
        });
        initObserver();
    };

    const renderSidebar = (type) => {
        const list = type === 'cart' ? cart : wishlist;
        const containerEl = document.getElementById(`${type}-items`);
        containerEl.innerHTML = list.length === 0 ? `<p class="empty-msg">${type === 'cart' ? 'Your cart is empty.' : 'Your wishlist is empty.'}</p>` : '';
        
        list.forEach((item, index) => {
            const itemHtml = `
                <div class="sidebar-item">
                    <img src="${item.img}" alt="${item.title}">
                    <div class="sidebar-item-info">
                        <div class="sidebar-item-title">${item.title}</div>
                        <div class="sidebar-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    </div>
                    <button class="remove-item" data-type="${type}" data-index="${index}">&times;</button>
                </div>
            `;
            containerEl.insertAdjacentHTML('beforeend', itemHtml);
        });

        if(type === 'cart') {
            const total = cart.reduce((acc, item) => acc + item.price, 0);
            const totalStr = '₹' + total.toLocaleString('en-IN');
            document.getElementById('cart-total-price').textContent = totalStr;
            document.getElementById('checkout-total-price').textContent = totalStr;
        }
    };

    // --- Order Placement System ---
    const openCheckout = () => {
        if(cart.length === 0) {
            showToast("Your cart is empty.");
            return;
        }
        toggleSidebar(cartSidebar, false);
        checkoutModal.classList.add('active');
    };

    const closeCheckout = () => checkoutModal.classList.remove('active');
    
    document.getElementById('close-checkout-modal').addEventListener('click', closeCheckout);
    document.getElementById('open-checkout-btn').addEventListener('click', openCheckout);

    // --- Order Tracking: 4-Stage System ---
    const ORDER_STAGES = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];
    const STAGE_ICONS = ['📦', '⚙️', '🚚', '✅'];

    // Calculate current stage based on time elapsed since order (demo simulation)
    const getOrderStep = (order) => {
        if (!order.placedAt) return 3; // Legacy orders → mark as delivered
        const elapsedMin = (Date.now() - order.placedAt) / 60000;
        if (elapsedMin < 2) return 0;   // Order Placed
        if (elapsedMin < 5) return 1;   // Processing
        if (elapsedMin < 10) return 2;  // Shipped
        return 3;                       // Delivered
    };

    const buildTrackerHTML = (currentStep) => {
        let html = '<div class="order-tracker">';
        ORDER_STAGES.forEach((label, i) => {
            const isCompleted = i < currentStep;
            const isCurrent = i === currentStep;
            const isActive = i <= currentStep;

            html += `
                <div class="tracker-step ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}">
                    <div class="step-dot">${isCompleted ? '✓' : STAGE_ICONS[i]}</div>
                    <div class="step-label">${label}</div>
                </div>
            `;
            if (i < ORDER_STAGES.length - 1) {
                html += `<div class="tracker-line ${i < currentStep ? 'completed' : ''}"></div>`;
            }
        });
        html += '</div>';
        return html;
    };

    const placeOrder = (e) => {
        if(e) e.preventDefault();
        
        if (cart.length === 0) {
            showToast("Your cart is empty.");
            return;
        }

        const customerInfo = {
            name: document.getElementById('checkout-name').value,
            email: document.getElementById('checkout-email').value,
            phone: document.getElementById('checkout-phone').value,
            address: document.getElementById('checkout-address').value
        };

        const placedTime = Date.now();
        // Estimated delivery: 5-7 days from now
        const deliveryEstimate = new Date(placedTime + (5 * 24 * 60 * 60 * 1000)).toLocaleDateString('en-IN', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });

        const newOrder = {
            id: 'EA-' + Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleDateString(),
            placedAt: placedTime,
            estimate: deliveryEstimate,
            total: cart.reduce((acc, item) => acc + item.price, 0),
            items: [...cart],
            customer: customerInfo
        };

        orders.unshift(newOrder); // Add to beginning of history
        cart = []; // Clear current cart
        saveState();
        renderSidebar('cart');
        closeCheckout();
        checkoutForm.reset();
        showToast(`Order ${newOrder.id} placed successfully!`);
        
        // Show success animation
        setTimeout(() => {
            openTracking();
        }, 1500);
    };

    const renderOrders = () => {
        const listEl = document.getElementById('orders-list');
        if(!listEl) return;
        
        listEl.innerHTML = orders.length === 0 ? '<p class="empty-msg">No orders placed yet.</p>' : '';
        
        orders.forEach(order => {
            const step = getOrderStep(order);
            const statusLabel = ORDER_STAGES[step];
            
            // Build customer info block if it exists
            let customerBlock = '';
            if(order.customer) {
                customerBlock = `
                    <div class="order-customer-info">
                        <div class="info-item"><b>Name</b> ${order.customer.name}</div>
                        <div class="info-item"><b>Phone</b> ${order.customer.phone}</div>
                        <div class="info-item"><b>Address</b> ${order.customer.address}</div>
                        <div class="info-item"><b>Email</b> ${order.customer.email}</div>
                    </div>
                `;
            }

            const orderHtml = `
                <div class="order-record">
                    <div class="order-record-header">
                        <span class="order-id">${order.id}</span>
                        <span class="order-date">${order.date}</span>
                    </div>
                    <div class="order-record-details">
                        <p style="font-weight: 600;">${order.items.length} items - ₹${order.total.toLocaleString('en-IN')}</p>
                        ${customerBlock}
                    </div>
                    ${buildTrackerHTML(step)}
                    <div class="delivery-estimate">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                        <span>Estimated Delivery: ${order.estimate || '5-7 Business Days'}</span>
                    </div>
                </div>
            `;
            listEl.insertAdjacentHTML('beforeend', orderHtml);
        });
    };

    // --- Toggles & Modals ---
    const toggleSidebar = (sidebar, show) => {
        sidebar.classList.toggle('active', show);
        sidebarOverlay.classList.toggle('active', show);
    };

    document.getElementById('cart-toggle').addEventListener('click', () => { renderSidebar('cart'); toggleSidebar(cartSidebar, true); });
    document.getElementById('wishlist-toggle').addEventListener('click', () => { renderSidebar('wishlist'); toggleSidebar(wishlistSidebar, true); });
    document.getElementById('close-cart').addEventListener('click', () => toggleSidebar(cartSidebar, false));
    document.getElementById('close-wishlist').addEventListener('click', () => toggleSidebar(wishlistSidebar, false));
    sidebarOverlay.addEventListener('click', () => { 
        toggleSidebar(cartSidebar, false); 
        toggleSidebar(wishlistSidebar, false); 
        closeTracking();
    });

    const openContact = (e) => { if(e) e.preventDefault(); contactModal.classList.add('active'); };
    const closeContact = () => contactModal.classList.remove('active');
    document.getElementById('contact-link').addEventListener('click', openContact);
    document.querySelectorAll('.contact-trigger').forEach(el => el.addEventListener('click', openContact));
    document.getElementById('close-contact-modal').addEventListener('click', closeContact);
    
    // Tracking Modal
    const openTracking = (e) => { if(e) e.preventDefault(); renderOrders(); trackingModal.classList.add('active'); };
    const closeTracking = () => trackingModal.classList.remove('active');
    document.getElementById('track-link').addEventListener('click', openTracking);
    document.getElementById('close-tracking-modal').addEventListener('click', closeTracking);

    // Close on overlay
    [contactModal, trackingModal, checkoutModal].forEach(modal => {
        modal.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('active'); });
    });

    if(checkoutForm) {
        checkoutForm.addEventListener('submit', placeOrder);
    }



    // --- Search ---
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            const filtered = productDatabase.filter(p => 
                p.title.toLowerCase().includes(currentSearch) || 
                p.cat.toLowerCase().includes(currentSearch) ||
                p.desc.toLowerCase().includes(currentSearch)
            );
            renderProducts(filtered);
        });
    }

    // --- Interaction Delegation ---
    container.addEventListener('click', (e) => {
        const cartBtn = e.target.closest('.add-to-cart-btn');
        if (cartBtn) {
            const id = parseInt(cartBtn.getAttribute('data-id'));
            cart.push(productDatabase.find(p => p.id === id));
            saveState();
            showToast("Added to cart!");
        }

        const wishBtn = e.target.closest('.wishlist-btn');
        if (wishBtn) {
            const id = parseInt(wishBtn.getAttribute('data-id'));
            const index = wishlist.findIndex(w => w.id === id);
            if(index > -1) {
                wishlist.splice(index, 1);
                wishBtn.classList.remove('active');
                wishBtn.querySelector('svg').setAttribute('fill', 'none');
            } else {
                wishlist.push(productDatabase.find(p => p.id === id));
                wishBtn.classList.add('active');
                wishBtn.querySelector('svg').setAttribute('fill', 'currentColor');
            }
            saveState();
        }
    });

    document.body.addEventListener('click', (e) => {
        if(e.target.classList.contains('remove-item')) {
            const type = e.target.getAttribute('data-type');
            const index = e.target.getAttribute('data-index');
            if(type === 'cart') cart.splice(index, 1);
            else {
                const removedId = wishlist[index].id;
                wishlist.splice(index, 1);
                const heart = document.querySelector(`.wishlist-btn[data-id="${removedId}"]`);
                if(heart) {
                    heart.classList.remove('active');
                    heart.querySelector('svg').setAttribute('fill', 'none');
                }
            }
            saveState();
            renderSidebar(type);
        }
    });

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Message sent successfully!");
        closeContact();
        e.target.reset();
    });

    document.getElementById('wish-to-cart-all').addEventListener('click', () => {
        if(wishlist.length === 0) return;
        cart = [...cart, ...wishlist];
        wishlist = [];
        saveState();
        renderSidebar('wishlist');
        showToast("All items moved to cart!");
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.querySelector('svg').setAttribute('fill', 'none');
        });
    });

    // --- Chatbot Messaging Logic ---
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const typingIndicator = document.getElementById('bot-typing');
    const chatInput = document.querySelector('.chat-input input');
    const chatSend = document.getElementById('send-chat');
    const chatMessages = document.getElementById('chat-messages');

    if(chatToggle) chatToggle.addEventListener('click', () => chatWindow.classList.toggle('active'));
    if(closeChat) closeChat.addEventListener('click', () => chatWindow.classList.remove('active'));

    const handleSendMessage = () => {
        const text = chatInput.value.trim();
        if(!text) return;
        
        appendMessage(text, 'user');
        chatInput.value = '';

        if(typingIndicator) typingIndicator.classList.add('active');

        setTimeout(() => {
            const response = getBotResponse(text.toLowerCase());
            if(typingIndicator) typingIndicator.classList.remove('active');
            appendMessage(response, 'bot');
        }, 1200);
    };

    const getBotResponse = (input) => {
        const text = input.toLowerCase().trim();

        // 1. Core Greeting
        if (text === 'hi' || text === 'hello' || text === 'hey') {
            return "Greetings! Welcome to Eternal Aesthetics. I can help you with product details, pricing, and order tracking. What seeking your heart today?";
        }

        // 2. Intent Detection
        const isAskingPrice = text.includes('price') || text.includes('how much') || text.includes('cost');
        const isAskingDescription = text.includes('detail') || text.includes('tell me about') || text.includes('describe') || text.includes('what is') || text.includes('info');
        const isAskingCategory = text.includes('category') || text.includes('show me') || text.includes('what kind of') || text.includes('any');

        // 3. Product Search Logic (Improved fuzzy matching)
        // Clean the input text for better searching
        const cleanInput = text.replace(/tell me about the|how much is the|what is the|price of|detail of/g, '').trim();
        
        const productMatch = productDatabase.find(p => {
            const title = p.title.toLowerCase();
            // Check for direct title inclusion first
            if (cleanInput.length > 3 && title.includes(cleanInput)) return true;
            // Check if significant words match
            const inputWords = cleanInput.split(' ').filter(w => w.length > 3);
            const titleWords = title.split(' ');
            return inputWords.some(word => titleWords.includes(word));
        });

        if (productMatch) {
            if (isAskingPrice) return `The ${productMatch.title} is priced at ₹${productMatch.price.toLocaleString('en-IN')}. A worthy investment for any nocturnal spirit.`;
            if (isAskingDescription) return `Behold the ${productMatch.title}. ${productMatch.desc} It is one of our most coveted ${productMatch.cat} items. Would you like to add it to your collection?`;
            return `I found the ${productMatch.title} in our ${productMatch.cat} collection. It costs ₹${productMatch.price.toLocaleString('en-IN')}. It is described as: ${productMatch.desc}`;
        }

        // 4. Category Search
        const categories = ['dresses', 'outerwear', 'tops', 'accessories'];
        const categoryMatch = categories.find(cat => text.includes(cat) || text.includes(cat.slice(0, -1)));
        if (categoryMatch) {
            const count = productDatabase.filter(p => p.cat.toLowerCase() === categoryMatch || p.cat.toLowerCase() === categoryMatch + 's').length;
            return `We have a fine selection of ${categoryMatch} items. Currently, our collection features ${count} unique ${categoryMatch}. Feel free to browse the catalog below!`;
        }

        // 5. Practical Intents
        if (text.includes('track') || text.includes('order status') || text.includes('where is my order') || text.includes('tracking')) {
            if (orders.length === 0) return "You haven't placed any orders yet. Once you do, you can track them in the 'Track Orders' section of the menu!";
            return `You have ${orders.length} order(s) in your history. You can track their status via the 'Track Orders' link in the top menu to see if they are processing, shipped, or delivered.`;
        }

        if (text.includes('shipping') || text.includes('delivery')) {
            return "Standard ritual shipping typically takes 5-7 business days. You can check the estimated delivery date on your tracking page after placing an order.";
        }

        // 6. Generic/Fallback
        return "I'm not quite sure which artifact you seek. Try asking about a specific item (like 'red velvet dress') or a category (like 'accessories'). I am here to guide you through our dark collection.";
    };

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `${sender}-msg`;
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    if(chatSend) chatSend.addEventListener('click', handleSendMessage);
    if(chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') handleSendMessage();
        });
    }

    // --- Helpers ---
    function updateBadgeCounts() {
        document.getElementById('cart-count').textContent = cart.length;
        document.getElementById('wishlist-count').textContent = wishlist.length;
    }

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function initObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in:not(.appear)').forEach(f => observer.observe(f));
    }

    // Init
    renderProducts(productDatabase);
    updateBadgeCounts();
});
