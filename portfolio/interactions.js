document.getElementById('darkmode').addEventListener('click', () => {
	const isDark = body.classList.toggle('darkmode');
	// Remember the choice; index.html reads it on load. Unlike cookies, this also works when opened as a local file
	localStorage.setItem('theme', isDark ? 'dark' : 'light');
})
