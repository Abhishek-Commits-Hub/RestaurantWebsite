const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// name, category, price, description, image
const dishes = [
    ['Dal Makhani', 'Main Course', 249, 'Creamy black lentils cooked slowly.', 'dal'],
    ['Paneer Butter Masala', 'Main Course', 279, 'Paneer in a rich, buttery tomato gravy.', 'paneer'],
    ['Veg Biryani', 'Biryani', 269, 'Fragrant basmati rice with vegetables.', 'biryani'],
    ['Garlic Naan', 'Breads', 49, 'Soft naan topped with garlic and butter.', 'naan'],
    ['Paneer Tikka', 'Starters', 229, 'Char-grilled paneer with spices.', 'tikka'],
    ['Hara Bhara Kebab', 'Starters', 199, 'Crisp spinach and pea patties.', 'kebab'],
    ['Gulab Jamun', 'Desserts', 99, 'Warm milk dumplings in syrup.', 'jamun'],
    ['Kesar Kulfi', 'Desserts', 119, 'Saffron-flavoured frozen dessert.', 'kulfi']
];

let filter = 'All', showAll = false;

function renderDishes() {
    let list = dishes.filter(d => filter === 'All' || d[1] === filter);
    if (filter === 'All' && !showAll) list = list.slice(0, 4);

    $('#dishes').innerHTML = list.map(([name, , price, text, img]) => `
    <article class="dish">
      ${name === 'Dal Makhani' ? '<span class="badge">Best Seller</span>' : ''}
      <div class="photo" style="--img:url(images/${img}.jpg)" role="img" aria-label="${name}"></div>
      <div class="info">
        <h3>${name}</h3><p>${text}</p>
        <div class="foot"><strong>₹${price}</strong>
        <button class="add" data-add="${name}" data-price="${price}" aria-label="Add ${name}">+</button></div>
      </div>
    </article>`).join('');

    $('#full').hidden = filter !== 'All';
    $('#full').textContent = showAll ? 'Show Less' : 'View Full Menu';
}

$$('[data-filter]').forEach(button => button.onclick = () => {
    filter = button.dataset.filter;
    $$('[data-filter]').forEach(b => b.classList.toggle('on', b === button));
    renderDishes();
});
$('#full').onclick = () => { showAll = !showAll; renderDishes(); };
renderDishes();

// Order list
const order = [];
let timer;

function renderOrder() {
    $('#count').textContent = order.length;
    $('#total').textContent = '₹' + order.reduce((sum, item) => sum + item.price, 0);
    $('#items').innerHTML = order.length
        ? order.map((item, i) => `<li><span>${item.name} – ₹${item.price}</span><button data-remove="${i}">Remove</button></li>`).join('')
        : '<li>Your order is empty.</li>';
}

document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    const remove = e.target.closest('[data-remove]');
    if (add) {
        order.push({ name: add.dataset.add, price: Number(add.dataset.price) });
        renderOrder();
        $('#toast').textContent = `${add.dataset.add} added`;
        $('#toast').classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => $('#toast').classList.remove('show'), 1800);
    }
    if (remove) {
        order.splice(Number(remove.dataset.remove), 1);
        renderOrder();
    }
});
renderOrder();

// Popups
$$('[data-open]').forEach(b => b.onclick = () => $(b.dataset.open).showModal());
$$('.close').forEach(b => b.onclick = () => b.closest('dialog').close());

// Booking
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$('#date').min = today.toISOString().split('T')[0];

$('#form').onsubmit = e => {
    e.preventDefault();
    $('#status').textContent = 'Demo form: your table is not booked. Please call us.';
};

// Mobile menu
const links = $('.links'), toggle = $('#toggle');
const setMenu = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
};
toggle.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = e => { if (e.target.closest('a')) setMenu(false); };

// Scroll animations
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    }), { threshold: 0.1 });
    $$('.reveal').forEach(el => observer.observe(el));
}

$('#year').textContent = new Date().getFullYear();