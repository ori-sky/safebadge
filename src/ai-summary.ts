const LAYOUT = 'div.Layout-sc-1xcs6mc-0';
// U+00B7 is the little dot in the middle of the description
const SUMMARY_LABEL = 'p[title="AI Summary \u00B7 May be inaccurate"]';
const PREFERENCE_KEY = 'safebadge:ai-summaries';

export function getAISummaryPreference(): string | null {
	try {
		return window.localStorage.getItem(PREFERENCE_KEY);
	} catch {
		return 'keep';
	}
}

function saveAISummaryPreference(preference: 'keep' | 'hide'): boolean {
	try {
		window.localStorage.setItem(PREFERENCE_KEY, preference);
		return true;
	} catch {
		return false;
	}
}

export function showAISummaryPrompt(): void {
	const preference = getAISummaryPreference();
	if(preference === 'keep' || preference === 'hide') {
		return;
	}

	const prompt = document.createElement('aside');
	prompt.className = 'safebadge-ai-summary-prompt';
	prompt.setAttribute('aria-label', 'Safe Badge');

	const message = document.createElement('p');
	message.textContent = 'Twitch has added AI stream summaries. Safe Badge can disable these the next time Twitch loads.';
	prompt.append(message);

	for(const [choice, label, bg] of [
		['hide', 'Disable AI summaries', '#005500'],
		['keep', 'Keep AI summaries', '#550088']
	] as const) {
		const button = document.createElement('button');
		button.type = 'button';
		button.textContent = label;
		button.style.background = bg;
		button.addEventListener('click', () => {
			if(!saveAISummaryPreference(choice)) {
				message.textContent = 'Safe Badge couldn\'t save your choice.';
				return;
			}
			prompt.remove();
		});
		prompt.append(button);
	}

	document.body.append(prompt);
}

export function removeAISummaries(): void {
	for(const summary of document.querySelectorAll(
		`${LAYOUT}:has(> ${LAYOUT} > ${LAYOUT} > ${SUMMARY_LABEL})`
	)) {
		summary.remove();
	}
}
