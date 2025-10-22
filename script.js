const btn = document.getElementById('show')
const contacts = document.getElementById('contacts')

btn.addEventListener('click', () => {
	contacts.hidden = !contacts.hidden
})
