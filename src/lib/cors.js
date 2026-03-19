const DEFAULT_DEV_ORIGINS = [
	"http://localhost:3000",
	"http://127.0.0.1:3000",
	"http://localhost:5173",
	"http://127.0.0.1:5173",
];

const splitOrigins = (value) =>
	(value || "")
		.split(",")
		.map((origin) => origin.trim())
		.filter(Boolean);

export const getAllowedOrigins = () => {
	const configuredOrigins = [
		...splitOrigins(process.env.CLIENT_URL),
		...splitOrigins(process.env.CORS_ALLOWED_ORIGINS),
	];

	const origins =
		process.env.NODE_ENV === "production"
			? configuredOrigins
			: [...DEFAULT_DEV_ORIGINS, ...configuredOrigins];

	return [...new Set(origins)];
};

export const isAllowedOrigin = (origin) => {
	if (!origin) {
		return true;
	}

	return getAllowedOrigins().includes(origin);
};
