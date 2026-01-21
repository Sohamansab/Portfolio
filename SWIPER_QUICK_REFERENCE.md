# Swiper Modal - Quick Reference

## 🎯 How It Works (Simple Explanation)

### The Problem
When you put Swiper.js inside a Bootstrap modal, you face these issues:
1. **Hidden Element Problem**: Swiper can't calculate sizes when modal is hidden
2. **Multiple Instances**: Opening modal twice creates duplicate Swipers
3. **Memory Leaks**: Swiper keeps running even after modal closes
4. **Wrong Slide**: Modal opens on last viewed slide instead of first

### The Solution
```javascript
// ❌ WRONG - Initialize immediately
new Swiper('.modal-swiper', config); // Modal is hidden!

// ✅ CORRECT - Initialize when modal shows
modalEl.addEventListener('shown.bs.modal', function() {
    if (!swiperEl.swiper) {
        new Swiper(swiperEl, config);
    }
});
```

---

## 📋 Key Code Sections

### 1. Configuration (Lines 1348-1405 in index.html)
```javascript
const MODAL_SWIPER_CONFIG = {
    grabCursor: true,        // Show grab cursor
    keyboard: { enabled: true },  // Arrow keys work
    loop: true,              // Infinite loop
    autoplay: { delay: 4000 } // Auto-advance
};
```

### 2. Initialization (Lines 1440-1465)
```javascript
function initializeModalSwiper(modalEl, modalId) {
    const swiperEl = modalEl.querySelector('.modal-swiper');
    
    // Check if already exists
    if (swiperEl.swiper && swiperEl.swiper.initialized) {
        swiperEl.swiper.slideTo(0, 0); // Reset to first
        return;
    }
    
    // Create new instance
    new Swiper(swiperEl, MODAL_SWIPER_CONFIG);
}
```

### 3. Cleanup (Lines 1467-1481)
```javascript
function cleanupModalSwiper(modalId) {
    const swiper = swiperInstances.get(modalId);
    if (swiper && swiper.autoplay) {
        swiper.autoplay.stop(); // Stop autoplay
    }
}
```

### 4. Event Listeners (Lines 1495-1512)
```javascript
// When modal opens
modalEl.addEventListener('shown.bs.modal', function() {
    initializeModalSwiper(modalEl, modalId);
});

// When modal closes
modalEl.addEventListener('hidden.bs.modal', function() {
    cleanupModalSwiper(modalId);
});
```

---

## 🎨 CSS Key Points

### Fullscreen Container
```css
.modal-swiper {
    height: 100vh;  /* Full viewport height */
    width: 100%;
}
```

### Centered Images
```css
.modal-swiper .swiper-slide {
    display: flex;
    align-items: center;      /* Vertical center */
    justify-content: center;  /* Horizontal center */
}
```

### Responsive Images
```css
.modal-swiper .swiper-slide img {
    max-width: 95%;
    max-height: 85vh;
    object-fit: contain;  /* No distortion */
}
```

---

## 🔧 Common Customizations

### Change Autoplay Speed
**File:** `index.html` line ~1361
```javascript
autoplay: {
    delay: 5000,  // Change from 4000 to 5000 (5 seconds)
}
```

### Disable Autoplay
```javascript
// Remove or comment out:
// autoplay: { ... },
```

### Change Slide Effect
```javascript
effect: 'fade',  // Options: 'slide', 'fade', 'cube', 'coverflow'
```

### Disable Loop
```javascript
loop: false,  // Change from true to false
```

### Add Slide Count
```javascript
pagination: {
    el: '.swiper-pagination',
    type: 'fraction',  // Shows "1 / 10" instead of dots
}
```

---

## 📱 Mobile Behavior

| Feature | Desktop | Mobile |
|---------|---------|--------|
| Swipe | ✅ Yes | ✅ Yes |
| Arrows | ✅ Yes | ❌ Hidden |
| Keyboard | ✅ Yes | ❌ N/A |
| Pagination | ✅ Yes | ✅ Yes |

---

## 🐛 Troubleshooting

### Swiper Not Showing
**Check:**
1. Is Swiper CSS loaded? (Line 22 in index.html)
2. Is Swiper JS loaded? (Line 1313 in index.html)
3. Does modal have class `modal-swiper`?

### Images Not Centered
**Check:**
```css
.modal-swiper .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
}
```

### Arrows Not Working
**Check:**
1. Do you have `swiper-button-next` and `swiper-button-prev` in HTML?
2. Is navigation enabled in config?

### Doesn't Reset to First Slide
**Check:**
```javascript
swiperInstance.slideTo(0, 0); // Should be in initializeModalSwiper
```

---

## ✅ Testing Checklist

- [ ] Click eye icon → modal opens
- [ ] Swiper shows first slide
- [ ] Click next arrow → goes to slide 2
- [ ] Click prev arrow → goes back
- [ ] Click pagination dot → jumps to that slide
- [ ] Press → key → next slide
- [ ] Press ← key → previous slide
- [ ] Swipe left/right on mobile → changes slide
- [ ] Close modal → autoplay stops
- [ ] Reopen modal → starts from slide 1 again
- [ ] Images are centered and not distorted

---

## 📚 Resources

- [Swiper.js Documentation](https://swiperjs.com/swiper-api)
- [Bootstrap Modal Events](https://getbootstrap.com/docs/5.3/components/modal/#events)

---

**Quick Help:**
- Configuration: `index.html` lines 1348-1405
- Initialization: `index.html` lines 1440-1465
- Styling: `css/style.css` lines 847-1004
- Modal IDs: `index.html` line 1489

