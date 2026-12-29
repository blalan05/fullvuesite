/**
 * The trial request: what the form asks for and what the Console accepts.
 * The form and /api/start-trial both use this, so they cannot disagree.
 */

/** The size bands the Console knows. Any other value is refused there. */
export const COMPANY_SIZES = [
	{ key: '1-5', label: '1 to 5 employees' },
	{ key: '6-10', label: '6 to 10 employees' },
	{ key: '11-20', label: '11 to 20 employees' },
	{ key: '21-50', label: '21 to 50 employees' },
	{ key: '51-250', label: '51 to 250 employees' },
	{ key: '250+', label: 'More than 250' }
];

export const MAX_LENGTH = { companyName: 120, firstName: 60, lastName: 60, phone: 40 };

const PHONE = /^[0-9+()\-.\s]{7,40}$/;
// The Console's own rule. A looser one here would let an address through that
// it then refuses.
const EMAIL =
	/^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;
const MODULE_KEY = /^[a-z][a-z0-9-]{0,31}$/;
const MAX_MODULES = 40;

export interface TrialRequest {
	companyName: string;
	firstName: string;
	lastName: string;
	contactEmail: string;
	phone: string;
	companySize: string;
	modules: string[];
	termsAccepted: boolean;
}

export type TrialField = Exclude<keyof TrialRequest, 'modules'>;

export const FIELD_MESSAGES: Record<TrialField, string> = {
	companyName: `Enter your company’s name, up to ${MAX_LENGTH.companyName} characters.`,
	firstName: 'Enter your first name.',
	lastName: 'Enter your last name.',
	contactEmail: 'Enter an email address we can reach, such as you@company.com. Your login goes there.',
	phone: 'Check the phone number. Use 7 or more digits, or leave it empty.',
	companySize: 'Pick a company size from the list, or leave it empty.',
	termsAccepted: 'Check the box to accept the agreement. We cannot open a workspace without it.'
};

/** One line of text: anything that breaks a line becomes a space. */
const line = (value: unknown): string =>
	(typeof value === 'string' ? value : '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

export function readTrial(
	raw: unknown
): { ok: true; trial: TrialRequest } | { ok: false; field: TrialField } {
	const body = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
	const modules = Array.isArray(body.modules) ? body.modules.map(line) : [];
	const trial: TrialRequest = {
		companyName: line(body.companyName),
		firstName: line(body.firstName),
		lastName: line(body.lastName),
		contactEmail: line(body.contactEmail),
		phone: line(body.phone),
		companySize: line(body.companySize),
		modules: [...new Set(modules.filter((key) => MODULE_KEY.test(key)))].slice(0, MAX_MODULES),
		termsAccepted: body.termsAccepted === true
	};

	const fits = (key: 'companyName' | 'firstName' | 'lastName') =>
		trial[key].length > 0 && trial[key].length <= MAX_LENGTH[key];

	const checks: [TrialField, boolean][] = [
		['companyName', fits('companyName')],
		['firstName', fits('firstName')],
		['lastName', fits('lastName')],
		['contactEmail', EMAIL.test(trial.contactEmail)],
		['phone', !trial.phone || PHONE.test(trial.phone)],
		[
			'companySize',
			!trial.companySize || COMPANY_SIZES.some((size) => size.key === trial.companySize)
		],
		['termsAccepted', trial.termsAccepted]
	];
	const wrong = checks.find(([, passes]) => !passes);
	return wrong ? { ok: false, field: wrong[0] } : { ok: true, trial };
}

/**
 * Why a trial was not created. `field` comes with 'field', `retryAfter` with
 * 'throttled'. With 'unsure' it may have been created: no clear answer came back.
 */
export type TrialRefusal =
	| 'field'
	| 'modules'
	| 'exists'
	| 'throttled'
	| 'unsure'
	| 'unavailable';

export interface TrialCreated {
	slug: string;
	instanceUrl: string | null;
	trialEndsAt: string | null;
	/** "queued": being built now. Anything else: a person finishes it. */
	provisioning: string | null;
	/** True only when the welcome email, with the login in it, is on its way. */
	emailQueued: boolean;
}

export type TrialAnswer =
	| ({ ok: true } & TrialCreated)
	| { ok: false; reason: TrialRefusal; field?: TrialField; retryAfter?: number };

/** A module the Console offers for a trial. */
export interface TrialModule {
	key: string;
	label: string;
	description: string;
	required: boolean;
}

export interface TrialModulesAnswer {
	/** Empty when the Console did not answer: the form then keeps its own list. */
	modules: TrialModule[];
}
