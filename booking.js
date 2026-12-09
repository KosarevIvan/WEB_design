const modalSelects = document.querySelectorAll('#routeModal .aside-input');
const resetModalBtn = document.getElementById('resetModalBtn');

modalSelects.forEach(select => {
    select.addEventListener('change', function () {
        if (this.value !== '') {
            this.classList.add('selected');
        } else {
            this.classList.remove('selected');
        }
    });
});

resetModalBtn.addEventListener('click', () => {
    modalSelects.forEach(select => {
        select.selectedIndex = 0;
        select.classList.remove('selected');
    });
});

const bookingForm = document.getElementById('bookingForm');
const bookingDate = document.getElementById('bookingDate');
const bookingPeople = document.getElementById('bookingPeople');
const bookingName = document.getElementById('bookingName');
const bookingPhone = document.getElementById('bookingPhone');
const bookingEmail = document.getElementById('bookingEmail');
const bookingCraft = document.getElementById('bookingCraft');
const paySubmitBtn = document.getElementById('paySubmitBtn');

const validators = {
    date: () => bookingDate.value !== '',
    people: () => {
        const raw = bookingPeople.value.trim();
        if (raw === '') return false;
        const num = Number(raw);
        return Number.isInteger(num) && num > 0;
    },
    name: () => {
        const val = bookingName.value.trim();
        return val.length >= 2 && /^[A-Za-zА-Яа-яЁё\s-]+$/.test(val);
    },
    phone: () => {
        const val = bookingPhone.value.trim();
        if (!val.startsWith('+7')) return false;
        const rest = val.slice(2);
        if (!/^[\d\s()-]+$/.test(rest)) return false;
        const digits = rest.replace(/\D/g, '');
        return digits.length === 10;
    },
    email: () => {
        const val = bookingEmail.value.trim();
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    },
    craft: () => bookingCraft.value !== ''
};

const fields = [
    { el: bookingDate, hint: document.getElementById('hintDate'), check: validators.date, touched: false },
    { el: bookingPeople, hint: document.getElementById('hintPeople'), check: validators.people, touched: false },
    { el: bookingName, hint: document.getElementById('hintName'), check: validators.name, touched: false },
    { el: bookingPhone, hint: document.getElementById('hintPhone'), check: validators.phone, touched: false },
    { el: bookingEmail, hint: document.getElementById('hintEmail'), check: validators.email, touched: false },
    { el: bookingCraft, hint: document.getElementById('hintCraft'), check: validators.craft, touched: false }
];

function updateFieldState(field) {
    const isEmpty = field.el.value.trim() === '';
    const isValid = field.check();

    field.el.classList.remove('is-valid-field', 'is-invalid-field');
    field.hint.classList.remove('hint-valid', 'hint-error');

    if (isValid) {
        field.el.classList.add('is-valid-field');
        field.hint.classList.add('hint-valid');
    } else if (!isEmpty || field.touched) {
        field.el.classList.add('is-invalid-field');
        field.hint.classList.add('hint-error');
    }
}

function updateSubmitButton() {
    const allValid = fields.every(f => f.check());
    paySubmitBtn.disabled = !allValid;
}

fields.forEach(field => {
    const eventName = field.el.tagName === 'SELECT' ? 'change' : 'input';
    field.el.addEventListener(eventName, () => {
        field.touched = true;
        updateFieldState(field);
        updateSubmitButton();
    });
    field.el.addEventListener('blur', () => {
        if (field.el.value.trim() !== '') {
            field.touched = true;
        }
        updateFieldState(field);
        updateSubmitButton();
    });
});

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    fields.forEach(field => {
        field.touched = true;
        updateFieldState(field);
    });
    updateSubmitButton();

    if (!paySubmitBtn.disabled) {
        window.location.href = 'success.html';
    }
});
