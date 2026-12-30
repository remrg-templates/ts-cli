import { AppConfig, configure } from 'ts-appconfig';

const nodeEnv = process.env['NODE_ENV'] ?? 'production';

/**
 * Environment Variables Schema
 */
export class Environment extends AppConfig {
	readonly NODE_ENV = nodeEnv;
	readonly APP_TITLE = '{{ remrg:var project-name }}';
}

/**
 * Load & export environment variables
 */
export const env: Environment = configure(Environment, {
	environment: nodeEnv,
});
