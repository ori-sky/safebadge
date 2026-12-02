// Twitch assigns its eppo config property before initializing its features
// based on the feature flags. We disable the AI stream summary fetch feature
// so that it never makes the request in the first place.

import { getAISummaryPreference } from './ai-summary';
import { exposeSidebarRoster } from './sidebar-roster';

exposeSidebarRoster();

interface EppoConfig {
	flags?: Record<string, { enabled: boolean }>;
}

const twitch = window as Window & { __eppoConfig?: EppoConfig };

function disableSummaryFetch(config: EppoConfig | undefined): void {
	const flag = config?.flags?.['twilight-stream-summary-fetch'];
	if(flag) {
		flag.enabled = false;
	}
}

if(getAISummaryPreference() === 'hide') {
	if(twitch.__eppoConfig) {
		disableSummaryFetch(twitch.__eppoConfig);
	} else {
		Object.defineProperty(twitch, '__eppoConfig', {
			configurable: true,
			set(config: EppoConfig | undefined) {
				disableSummaryFetch(config);
				Object.defineProperty(twitch, '__eppoConfig', {
					configurable: true,
					enumerable: true,
					value: config,
					writable: true
				});
			}
		});
	}
}
