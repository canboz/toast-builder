export const getPosLabel = (pos: string): string => {
	if (!pos) return '';
	return pos
		.split('-')
		.map((word) => word[0].toUpperCase())
		.join('');
};

export const formatConfigToCode = (config: any): string => {
	return `const notify = ${JSON.stringify(
		config,
		(key, value) => {
			if (key.startsWith('$') || key.startsWith('_')) {
				return undefined;
			}
			return value;
		},
		2
	)};`;
};
