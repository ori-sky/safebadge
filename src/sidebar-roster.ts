import { Account, AccountSet } from './account';

const ROSTER_EVENT = 'safebadge-sidebar-roster';
const ROSTER_ATTRIBUTE = 'data-safebadge-sidebar-roster';

type ReactChild = { props?: ReactProps } | ReactChild[] | string | number | boolean | null | undefined;

interface ReactProps {
	children?: ReactChild;
	userLogin?: string;
	guestStarParticipants?: { guests?: readonly { login?: string }[] };
}

function guestLogins(child: ReactChild, login: string): string[] | undefined {
	if(Array.isArray(child)) {
		for(const element of child) {
			const logins = guestLogins(element, login);
			if(logins?.length) {
				return logins;
			}
		}
		return undefined;
	}

	const props = typeof child === 'object' ? child?.props : undefined;
	const guests = props?.userLogin === login ? props.guestStarParticipants?.guests : undefined;
	if(Array.isArray(guests)) {
		const logins = guests.map(guest => guest?.login);
		if(logins.every(guest => typeof guest === 'string')) {
			return logins;
		}
	}

	return props && guestLogins(props.children, login);
}

export function exposeSidebarRoster(): void {
	document.addEventListener(ROSTER_EVENT, ({ target }) => {
		if(!(target instanceof HTMLAnchorElement)) {
			return;
		}

		const login = Account.fromProfileUrl(target.href)?.login;
		if(!login) {
			return;
		}

		const key = Object.keys(target).find(name => name.startsWith('__reactProps$'));
		const props = key ? Reflect.get(target, key) as ReactProps | undefined : undefined;
		const guests = guestLogins(props?.children, login);
		if(guests?.length) {
			target.setAttribute(ROSTER_ATTRIBUTE, guests.join(','));
		}
	});
}

export function readSidebarRoster(link: HTMLElement, primary: Account): AccountSet | undefined {
	link.dispatchEvent(new Event(ROSTER_EVENT, { bubbles: true }));
	const logins = link.getAttribute(ROSTER_ATTRIBUTE);
	if(logins === null) {
		return;
	}
	link.removeAttribute(ROSTER_ATTRIBUTE);

	const guests = logins.split(',').map(Account.from);
	return guests.every(guest => guest !== null) ? new AccountSet([primary, ...guests]) : undefined;
}
