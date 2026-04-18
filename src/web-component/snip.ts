export type Qualifier =
	| 'inline'
	| 'block'
	| 'inline-start'
	| 'inline-end'
	| 'block-start'
	| 'block-end';

type SnipState = {
	propertyName: string;
	propertyKey: string;
	propertyValue: string;
	qualifier: Qualifier | '';
	variant: string;
	isLongKey: boolean;
	keyLines: string[];
};

const DEFAULTS = {
	propertyName: 'margin',
	propertyValue: '12px',
	variant: 'primary',
} as const;

const QUALIFIERS = new Set<Qualifier>([
	'inline',
	'block',
	'inline-start',
	'inline-end',
	'block-start',
	'block-end',
]);

const QUALIFIER_SUFFIXES = [
	'inline-start',
	'inline-end',
	'block-start',
	'block-end',
	'inline',
	'block',
] as const;

export const SNIP_TAG_NAME = 'snip-css';
const BLOCK_NAME = SNIP_TAG_NAME;
const FONT_URL = './JetBrainsMono.ttf';
const ELEMENT_CLASSES = {
	root: BLOCK_NAME,
	pose: `${BLOCK_NAME}__pose`,
	box: `${BLOCK_NAME}__box`,
	key: `${BLOCK_NAME}__key`,
	value: `${BLOCK_NAME}__value`,
} as const;

function createModifierClass(modifier: string): string {
	return `${BLOCK_NAME}_${modifier}`;
}

const templateMarkup = `
	<style>
		@font-face {
			font-family: "JetBrains Mono";
			src: url("${FONT_URL}") format("truetype");
			font-style: normal;
			font-weight: 100 800;
		}

		:host {
			--snip-accent: #663399;
			--snip-surface: #202020;
			--snip-text: #ebebeb;
			--snip-radius: 2px;
			--snip-font-family:
				"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono",
				Menlo, monospace;
			display: inline-block;
			color-scheme: dark;
			line-height: 0;
			vertical-align: top;
		}

		* {
			box-sizing: border-box;
		}

		.${ELEMENT_CLASSES.root} {
			display: inline-grid;
			grid-template-columns: 32px auto;
			column-gap: 4px;
			color: var(--snip-text);
		}

		.${ELEMENT_CLASSES.pose} {
			display: flex;
			inline-size: 32px;
			block-size: 24px;
		}

		.${ELEMENT_CLASSES.box} {
			display: flex;
			inline-size: 32px;
			block-size: 24px;
		}

		.${ELEMENT_CLASSES.key} {
			display: inline-flex;
			flex-shrink: 0;
			align-items: center;
			justify-content: center;
			inline-size: 32px;
			min-inline-size: 32px;
			block-size: 24px;
			padding-inline: 2px;
			background: var(--snip-accent);
			border-radius: var(--snip-radius);
			color: var(--snip-text);
			font: 700 14px/1 var(--snip-font-family);
			text-align: center;
			white-space: nowrap;
		}

		.${createModifierClass('long-key')} .${ELEMENT_CLASSES.key} {
			font-size: 10px;
		}

		.${ELEMENT_CLASSES.value} {
			display: inline-flex;
			align-items: center;
			block-size: 24px;
			padding-inline: 6px;
			background: var(--snip-surface);
			border: 2px solid var(--snip-accent);
			border-radius: var(--snip-radius);
			color: var(--snip-text);
			font: 400 14px/1 var(--snip-font-family);
		}

		.${createModifierClass('inline')} .${ELEMENT_CLASSES.box},
		.${createModifierClass('inline-start')} .${ELEMENT_CLASSES.box},
		.${createModifierClass('inline-end')} .${ELEMENT_CLASSES.box} {
			align-items: center;
			column-gap: 2px;
		}

		.${createModifierClass('inline')} .${ELEMENT_CLASSES.key},
		.${createModifierClass('inline-start')} .${ELEMENT_CLASSES.key},
		.${createModifierClass('inline-end')} .${ELEMENT_CLASSES.key} {
			flex-shrink: 1;
			inline-size: 3ch;
			min-inline-size: 0;
			flex-direction: column;
			line-height: 0.9;
			word-break: break-all;
			white-space: normal;
		}

		.${createModifierClass('inline')} .${ELEMENT_CLASSES.box}::before,
		.${createModifierClass('inline')} .${ELEMENT_CLASSES.box}::after {
			content: '';
			display: block;
			flex: 0 0 4px;
			inline-size: 4px;
			block-size: 24px;
			background: var(--snip-accent);
			border-radius: 1px;
		}

		.${createModifierClass('inline-start')} .${ELEMENT_CLASSES.box}::before,
		.${createModifierClass('inline-end')} .${ELEMENT_CLASSES.box}::after {
			content: '';
			display: block;
			flex: 0 0 6px;
			inline-size: 6px;
			block-size: 24px;
			background: var(--snip-accent);
			border-radius: 1px;
		}

		.${createModifierClass('block')} .${ELEMENT_CLASSES.box},
		.${createModifierClass('block-start')} .${ELEMENT_CLASSES.box},
		.${createModifierClass('block-end')} .${ELEMENT_CLASSES.box} {
			flex-direction: column;
			row-gap: 2px;
		}

		.${createModifierClass('block')} .${ELEMENT_CLASSES.key},
		.${createModifierClass('block-start')} .${ELEMENT_CLASSES.key},
		.${createModifierClass('block-end')} .${ELEMENT_CLASSES.key} {
			flex: 1 1 auto;
			inline-size: 100%;
			min-inline-size: 0;
			min-block-size: 0;
			font-size: 12px;
		}

		.${createModifierClass('block')} .${ELEMENT_CLASSES.box}::before,
		.${createModifierClass('block')} .${ELEMENT_CLASSES.box}::after {
			content: '';
			display: block;
			flex: 0 0 4px;
			inline-size: 100%;
			block-size: 4px;
			background: var(--snip-accent);
			border-radius: 1px;
		}

		.${createModifierClass('block-start')} .${ELEMENT_CLASSES.box}::before,
		.${createModifierClass('block-end')} .${ELEMENT_CLASSES.box}::after {
			content: '';
			display: block;
			flex: 0 0 6px;
			inline-size: 100%;
			block-size: 6px;
			background: var(--snip-accent);
			border-radius: 1px;
		}
	</style>
	<div class="${ELEMENT_CLASSES.root}" part="base">
		<span class="${ELEMENT_CLASSES.pose}" part="pose">
			<span class="${ELEMENT_CLASSES.box}" part="box">
				<span class="${ELEMENT_CLASSES.key}" part="key" aria-hidden="true"></span>
			</span>
		</span>
		<span class="${ELEMENT_CLASSES.value}" part="value"></span>
	</div>
`;

function createTemplate(): HTMLTemplateElement {
	const template = document.createElement('template');
	template.innerHTML = templateMarkup;
	return template;
}

const HTMLElementBase =
	typeof HTMLElement === 'undefined'
		? (class {} as unknown as typeof HTMLElement)
		: HTMLElement;

export class Snip extends HTMLElementBase {
	static get observedAttributes(): string[] {
		return ['name', 'value', 'variant'];
	}

	private readonly rootElement: HTMLDivElement;
	private readonly keyElement: HTMLSpanElement;
	private readonly valueElement: HTMLSpanElement;

	constructor() {
		super();

		const shadowRoot = this.attachShadow({ mode: 'open' });
		shadowRoot.appendChild(createTemplate().content.cloneNode(true));

		this.rootElement = shadowRoot.querySelector(
			`.${ELEMENT_CLASSES.root}`,
		) as HTMLDivElement;
		this.keyElement = shadowRoot.querySelector(
			`.${ELEMENT_CLASSES.key}`,
		) as HTMLSpanElement;
		this.valueElement = shadowRoot.querySelector(
			`.${ELEMENT_CLASSES.value}`,
		) as HTMLSpanElement;
	}

	connectedCallback(): void {
		this.render();
	}

	attributeChangedCallback(): void {
		this.render();
	}

	private render(): void {
		const state = this.getState();
		const rootClasses = [
			ELEMENT_CLASSES.root,
			createModifierClass(`variant-${state.variant}`),
		];

		if (state.qualifier) {
			rootClasses.push(createModifierClass(state.qualifier));
		}

		if (state.isLongKey) {
			rootClasses.push(createModifierClass('long-key'));
		}

		this.rootElement.className = rootClasses.join(' ');
		this.rootElement.setAttribute(
			'aria-label',
			`${state.propertyName}: ${state.propertyValue}`,
		);
		this.rootElement.setAttribute('role', 'img');

		this.keyElement.replaceChildren(...this.createKeyNodes(state.keyLines));

		this.valueElement.textContent = state.propertyValue;
		this.valueElement.setAttribute('title', state.propertyName);
		this.valueElement.setAttribute('aria-label', state.propertyName);
	}

	private getState(): SnipState {
		const rawPropertyName = this.getAttribute('name') ?? DEFAULTS.propertyName;
		const parsedProperty = this.parseProperty(rawPropertyName);
		const propertyName = parsedProperty.name;
		const propertyKey = this.createPropertyKey(parsedProperty.name);
		const propertyValue = this.getAttribute('value') ?? DEFAULTS.propertyValue;
		const qualifier = this.normalizeQualifier(parsedProperty.qualifier);
		const variant = this.getAttribute('variant') ?? DEFAULTS.variant;
		const shouldSplitInlineKey =
			propertyKey.length === 4 &&
			(qualifier === 'inline' ||
				qualifier === 'inline-start' ||
				qualifier === 'inline-end');
		const keyLines = shouldSplitInlineKey
			? [propertyKey.slice(0, 2), propertyKey.slice(2)]
			: [propertyKey];

		return {
			propertyName,
			propertyKey,
			propertyValue,
			qualifier,
			variant,
			isLongKey: propertyKey.length > 2,
			keyLines,
		};
	}

	private parseProperty(value: string): { name: string; qualifier: Qualifier | '' } {
		const normalizedValue = value.trim().toLowerCase();

		for (const suffix of QUALIFIER_SUFFIXES) {
			const marker = `-${suffix}`;

			if (normalizedValue.endsWith(marker)) {
				return {
					name: normalizedValue.slice(0, -marker.length),
					qualifier: suffix,
				};
			}
		}

		return {
			name: normalizedValue,
			qualifier: '',
		};
	}

	private createPropertyKey(propertyName: string): string {
		return propertyName
			.split('-')
			.filter(Boolean)
			.map((part) => part[0]?.toUpperCase() ?? '')
			.join('');
	}

	private normalizeQualifier(value: string | null): Qualifier | '' {
		if (!value) {
			return '';
		}

		return QUALIFIERS.has(value as Qualifier) ? (value as Qualifier) : '';
	}

	private createKeyNodes(lines: string[]): Node[] {
		const nodes: Node[] = [];

		lines.forEach((line, index) => {
			if (index > 0) {
				nodes.push(document.createElement('br'));
			}

			nodes.push(document.createTextNode(line));
		});

		return nodes;
	}
}

export function defineSnip(tagName = SNIP_TAG_NAME): void {
	if (typeof window === 'undefined' || !('customElements' in window)) {
		return;
	}

	if (!window.customElements.get(tagName)) {
		window.customElements.define(
			tagName,
			Snip as unknown as CustomElementConstructor,
		);
	}
}

defineSnip();
