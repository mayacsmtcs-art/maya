// 1. قاعدة بيانات المنتجات
const productData = {
    'lipgloss': {
        name: 'Maya Lip Gloss',
        desc: 'Our signature high-shine lip gloss. Non-sticky formula enriched with oils.',
        basePrice: 190,
        shades: [
            {name: 'Light Gray 🩶', color: '#D3D3D3', imgName: 'lightgray'},
            {name: 'Cherry 💗', color: '#e30b5d', imgName: 'cherry'},
            {name: 'Chocolate 🍫', color: '#7B3F00', imgName: 'chocolate'},
            {name: 'Golden Berry 🌸', color: '#f08080', imgName: 'goldenberry'},
            {name: 'Royal Red 🥀', color: '#9B111E', imgName: 'royalred'},
            {name: 'Maya Soft Brown 🟤', color: '#964b00', imgName: 'softbrown'},
            {name: 'Shine Berry', color: '#ff4477', imgName: 'shineberry'}
        ],
        hasSizes: true
    },
    'tint': {
        name: 'Classic Tint',
        desc: 'Natural long-lasting tint for lips and cheeks.',
        basePrice: 130,
        shades: [
            {name: 'Ruby shock ❤️', color: '#9B111E', imgName: 'ruby'},
            {name: 'Coraltini 🧡', color: '#FF7F50', imgName: 'coral'}
        ]
    },
    'balm': {
        name: 'Lip Balm',
        desc: 'Soothing and hydrating balm for daily use.',
        options: [
            {name: 'Chocolate', p: 160, color: '#3D1F1F', imgName: 'chocolate'},
            {name: 'Pink', p: 160, color: '#FFC0CB', imgName: 'pink'}
        ]
    },
    'serum': {
        name: 'Eyelash & Eyebrow Serum',
        desc: 'Boost your growth with our natural oil blend. Jojoba for strength, Coconut for hydration.',
        options: [
            {name: 'Jojoba oil 🤍', p: 135, color: '#F3E5AB', imgName: 'jojoba'},
            {name: 'Coconut oil 🥥', p: 135, color: '#FFFFFF', imgName: 'coco'}
        ]
    },
    'ballet': {
        name: 'Ballet Lip Gloss Set',
        desc: 'Six different colours of your choice 🙈',
        basePrice: 200,
        isCustom: true,
        shades: [{name: 'Full Set', color: '#ff4477', imgName: 'set'}] 
    }
};

const params = new URLSearchParams(window.location.search);
const type = params.get('type') || 'lipgloss';
const data = productData[type];

let currentPrice = data.basePrice || (data.options ? data.options[0].p : 0);
let selectedVariant = data.shades ? data.shades[0].name : (data.options ? data.options[0].name : "");
let selectedSize = data.hasSizes ? "Small" : "";

document.getElementById('cartCount').innerText = "0";
document.getElementById('prodName').innerText = data.name;
document.getElementById('prodDesc').innerText = data.desc;
document.getElementById('prodPrice').innerText = currentPrice;

const initialItem = (data.shades ? data.shades[0] : (data.options ? data.options[0] : null));
if (initialItem && initialItem.imgName) {
    document.getElementById('mainImg').src = `${type}-${initialItem.imgName}-1.jpg`;
    setTimeout(() => updateThumbs(initialItem.imgName), 100);
}

const optArea = document.getElementById('optionsArea');
optArea.innerHTML = ''; 

if (data.shades || data.options) {
    let items = data.shades || data.options;
    let html = `
        <div class="options-group" style="margin-bottom: 20px;">
            <label style="display:block; margin-bottom:10px; font-weight:bold;">Choose Shade/Type:</label>
            <div class="color-swatches-nav" style="display:flex; flex-wrap:wrap; gap:10px; justify-content: flex-start;">`;
    
    items.forEach((item, index) => {
        let p = item.p || data.basePrice;
        html += `
            <div class="swatch-item ${index === 0 ? 'active' : ''}" 
                 style="background-color: ${item.color}; width:35px; height:35px; border-radius:50%; border:2px solid #eee; cursor:pointer;" 
                 onclick="selectVariant('${item.name}', ${p}, this)"></div>`;
    });
    
    html += `</div>
            <p id="selectedVariantName" style="font-size:13px; margin-top:8px; color:#666;">Selected: ${selectedVariant}</p>
        </div>`;
    optArea.innerHTML += html;
}

if (data.hasSizes) {
    optArea.innerHTML += `
        <div class="options-group" style="margin-bottom: 20px;">
            <label style="display:block; margin-bottom:10px; font-weight:bold;">Size:</label>
            <div class="size-btns" style="display:flex; gap:10px;">
                <button class="size-btn active" onclick="updateSize(190, 'Small', this)" style="padding:8px 20px; border-radius:5px; border:1px solid #ddd; cursor:pointer;">S</button>
                <button class="size-btn" onclick="updateSize(200, 'Medium', this)" style="padding:8px 20px; border-radius:5px; border:1px solid #ddd; cursor:pointer;">M</button>
                <button class="size-btn" onclick="updateSize(200, 'Double', this)" style="padding:8px 20px; border-radius:5px; border:1px solid #ddd; cursor:pointer;">D</button>
            </div>
            <p id="selectedSizeName" style="font-size:13px; margin-top:8px; color:#666;">Selected Size: Small</p>
        </div>
        <div id="extraD" class="options-group" style="display:none; margin-bottom:20px;">
            <label style="display:block; margin-bottom:10px;">Option for D Size:</label>
            <select id="dChoice" style="width:100%; padding:8px; border-radius:5px; border:1px solid #ddd;">
                <option value="1: Lipgloss Only">1: Lipgloss Only</option>
                <option value="2: Lipoil + Lipgloss">2: Lipoil + Lipgloss</option>
            </select>
        </div>`;
}

if (data.isCustom) {
    optArea.innerHTML += `<div class="options-group"><label style="display:block; margin-bottom:10px; font-weight:bold;">Write your 6 colors:</label><textarea id="customNotes" style="width:100%; height:80px; padding:10px; border-radius:8px; border:1px solid #ddd;" placeholder="Example: 2 Cherry, 1 Candy..."></textarea></div>`;
}

function updateSize(price, sizeLabel, el) {
    selectedSize = sizeLabel;
    currentPrice = price;
    document.getElementById('prodPrice').innerText = currentPrice;
    document.getElementById('selectedSizeName').innerText = "Selected Size: " + sizeLabel;
    document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
    el.classList.add('active');

    if (type === 'lipgloss') {
        const items = data.shades || data.options;
        const selectedItem = items.find(i => i.name === selectedVariant);
        if (selectedItem) {
            let imgNum = 3; 
            if (sizeLabel === 'Medium') imgNum = 2;
            else if (sizeLabel === 'Double') imgNum = 4;
            document.getElementById('mainImg').src = `lipgloss-${selectedItem.imgName}-${imgNum}.jpg`;
        }
    }

    const extraD = document.getElementById('extraD');
    if(sizeLabel === 'Double') extraD.style.display = 'block';
    else extraD.style.display = 'none';

    if(document.getElementById('gov').value) updateFinalBill();
}

function selectVariant(name, price, el) {
    document.querySelectorAll('.swatch-item').forEach(s => {
        s.classList.remove('active');
        s.style.borderColor = '#eee';
    });
    el.classList.add('active');
    el.style.borderColor = '#e5989b';
    selectedVariant = name;
    document.getElementById('selectedVariantName').innerText = "Selected: " + name;

    const items = data.shades || data.options;
    const selectedItem = items.find(i => i.name === name);
    if (selectedItem && selectedItem.imgName) {
        let imgNum = 1;
        if (type === 'lipgloss') {
            if (selectedSize === 'Small') imgNum = 3;
            else if (selectedSize === 'Medium') imgNum = 2;
            else if (selectedSize === 'Double') imgNum = 4;
        }
        document.getElementById('mainImg').src = `${type}-${selectedItem.imgName}-${imgNum}.jpg`;
        updateThumbs(selectedItem.imgName);
    }

    if(!data.hasSizes) {
        currentPrice = price;
        document.getElementById('prodPrice').innerText = currentPrice;
        if(document.getElementById('gov').value) updateFinalBill();
    }
}

function updateThumbs(imgName) {
    const thumbArea = document.getElementById('thumbGallery');
    if(!thumbArea) return; 
    thumbArea.innerHTML = '';
    for (let i = 1; i <= 6; i++) {
        let imgSrc = `${type}-${imgName}-${i}.jpg`;
        let img = new Image();
        img.src = imgSrc;
        img.onload = function() {
            let thumb = document.createElement('img');
            thumb.src = imgSrc;
            thumb.style = "width:70px; height:70px; object-fit:cover; border-radius:8px; cursor:pointer; border:1px solid #eee; margin-right:10px;";
            thumb.onclick = function() { document.getElementById('mainImg').src = imgSrc; };
            thumbArea.appendChild(thumb);
        };
    }
}

function updateFinalBill() {
    const gov = document.getElementById('gov').value;
    if (!gov) return;
    let ship = 105; 
    if(gov === 'Suez') ship = 40;
    else if(gov === 'Cairo_Giza') ship = 100;
    const total = currentPrice + ship;
    const dep = (gov === 'Suez') ? Math.round(total / 2) : (ship + 50);
    document.getElementById('billBox').innerHTML = `
        <div style="background: #fff5f5; padding: 15px; border-radius: 12px; border: 2px solid #e5989b; margin-top: 15px; text-align: center;">
            <p style="margin:5px 0; text-align: left;">💰 المنتج: ${currentPrice} EGP</p>
            <p style="margin:5px 0; text-align: left;">🚚 الشحن: ${ship} EGP</p>
            <p style="margin:5px 0; font-size: 18px; text-align: left;"><b>المجموع: ${total} EGP</b></p>
            <hr style="border: 0.5px solid #e5989b;">
            <p style="color: #e63946; font-weight: bold;">⚠️ العربون المطلوب: ${dep} EGP</p>
            <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee;">
                <p style="font-size: 12px; color: #666;">رقم تحويل انستا باي (InstaPay):</p>
                <b id="numToCopy" style="font-size: 20px; color: #000;">01020127108</b>
                <button onclick="copyNum()" type="button" style="display:block; width:100%; margin-top:10px; background:#e5989b; color:#fff; border:none; padding:8px; border-radius:5px; cursor:pointer;">نسخ الرقم (Copy)</button>
            </div>
        </div>`;
}

function copyNum() {
    navigator.clipboard.writeText("01020127108").then(() => { alert("تم نسخ رقم انستا باي بنجاح! ✅"); });
}

function addToBag() {
    document.getElementById('orderSection').style.display = 'block';
    window.scrollTo({ top: document.getElementById('orderSection').offsetTop - 50, behavior: 'smooth' });
}

function sendWhatsApp(event) {
    event.preventDefault();
    const name = document.getElementById('custName').value;
    const phone1 = document.getElementById('custPhone').value;
    const phone2 = document.getElementById('custPhone2').value;
    const addr = document.getElementById('fullAddress').value;
    const city = document.getElementById('gov').value;
    const notes = document.getElementById('customNotes') ? document.getElementById('customNotes').value : "";
    const dChoice = document.getElementById('dChoice') ? document.getElementById('dChoice').value : "";
    
    if(!name || !phone1 || !addr || !city) { alert("Please fill all details"); return; }

    let message = `طلب جديد من MAYA!🌸%0A`;
    message += `*المنتج:* ${data.name}%0A`;
    message += `*النوع:* ${selectedVariant}%0A`;
    if(notes) message += `*الألوان المختارة:* ${notes}%0A`;
    message += `*الحجم:* ${selectedSize}%0A`;
    if(selectedSize === 'Double' && dChoice) message += `*خيار الحجم D:* ${dChoice}%0A`;
    message += `*الاسم:* ${name}%0A`;
    message += `*رقم الهاتف 1:* ${phone1}%0A`;
    if(phone2) message += `*رقم الهاتف 2:* ${phone2}%0A`;
    message += `*العنوان:* ${addr} - ${city}%0A`;
    message += `*المبلغ الكلي:* ${currentPrice} EGP + الشحن%0A`;
    message += `✅ جاري تحويل العربون..`;

    window.open(`https://wa.me/201020127108?text=${message}`, '_blank');
}