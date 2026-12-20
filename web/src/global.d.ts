/// <reference types="@sveltejs/kit" />
interface ImportMetaEnv {
	VITE_GITHUB_TOKEN: string;
	VITE_HCAPTCHA_SITEKEY: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
