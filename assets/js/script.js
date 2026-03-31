function changeImg(src) {
    document.getElementById('current-img').src = src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
}

function switchPay(method) {
    const stk = document.getElementById('stk-method');
    const manual = document.getElementById('manual-method');
    const tabs = document.querySelectorAll('.pay-tab');

    tabs.forEach(tab => tab.classList.remove('active'));
    
    if (method === 'stk') {
        stk.style.display = 'block';
        manual.style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        stk.style.display = 'none';
        manual.style.display = 'block';
        tabs[1].classList.add('active');
    }
}

function updateTotal(fee) {
    const subtotal = 52.99; // In a real app, this would be dynamic
    const feeDisplay = document.getElementById('shipping-fee');
    const totalDisplay = document.getElementById('final-total');
    const locationNote = document.getElementById('pickup-location-note');

    // Update Fee Display
    if (fee === 0) {
        feeDisplay.innerText = "FREE";
        feeDisplay.style.color = "#27ae60";
        locationNote.style.display = "block";
    } else {
        feeDisplay.innerText = "$" + fee.toFixed(2);
        feeDisplay.style.color = "var(--text)";
        locationNote.style.display = "none";
    }

    // Update Final Total
    const finalTotal = subtotal + fee;
    totalDisplay.innerText = "$" + finalTotal.toFixed(2);
}

function toggleAuth(state) {
    const loginSide = document.getElementById('login-side');
    const signupSide = document.getElementById('signup-side');
    const overlayTitle = document.getElementById('overlay-title');
    const overlayDesc = document.getElementById('overlay-desc');

    if (state === 'signup') {
        // Switch to Sign Up
        loginSide.style.display = 'none';
        signupSide.style.display = 'block';
        
        // Update Overlay Text for Variety
        overlayTitle.innerHTML = "Join the <br>Community.";
        overlayDesc.innerText = "Create an account to save your 3D designs and track your orders.";
    } else {
        // Switch to Login
        signupSide.style.display = 'none';
        loginSide.style.display = 'block';
        
        // Reset Overlay Text
        overlayTitle.innerHTML = "Design your <br>own happiness.";
        overlayDesc.innerText = "Join thousands of creators making their mornings unique.";
    }
}