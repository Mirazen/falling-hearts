const container = document.querySelector('#container');
const button = document.querySelector('#toggle');

let raining = false;
let intervalId = null;
const EMOJIS = ['❤️', '💙', '💚', '💛', '💜', '💖'];

function createHeart() {
	const heart = document.createElement('span');
	heart.className = 'heart';

	const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
	heart.textContent = emoji;
	const left = Math.random() * 100;
	const size = 12 + Math.random() * 20;
	const duration = 3 + Math.random() * 3;
	const drift = -10 + Math.random() * 20;
	heart.style.setProperty('--start-left', `${left}vw`);
	heart.style.setProperty('--drift', `${drift}vw`);
	heart.style.setProperty('--duration', `${duration}s`);
	heart.style.fontSize = `${size}px`;
	container.appendChild(heart);

	let timeoutId = setTimeout(() => {
		if (heart.parentNode) {
			heart.remove();
		}
	}, duration * 1000 + 1500);

	heart.addEventListener('animationend', (e) => {
		if (e.animationName === 'fall') {
			clearTimeout(timeoutId);
			heart.remove();
		}
	});
}

button.addEventListener('click', () => {
	if (raining) {
		raining = false;
		button.textContent = '💖 Запустить';
		button.setAttribute('aria-pressed', 'false');
		clearInterval(intervalId);
	} else {
		raining = true;
		button.textContent = '💔 Остановить';
		button.setAttribute('aria-pressed', 'true');
		createHeart();
		intervalId = setInterval(createHeart, 1000);
	}
});