import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hostAppDirectory = path.dirname(fileURLToPath(import.meta.url));

const normalizeRemoteBase = (value) => {
	const base = value?.trim().replace(/\/+$/, '');

	if (!base) {
		return '';
	}

	return /^https?:\/\//i.test(base) ? base : `https://${base}`;
};

export default defineConfig(({ command, mode }) => {
	const isDevelopmentServer = command === 'serve';
	const hostEnv = loadEnv(mode, hostAppDirectory, '');
	const rootEnv = loadEnv(mode, workspaceRoot, '');
	const remoteBase = normalizeRemoteBase(
		rootEnv.REMOTE_HOST || hostEnv.REMOTE_HOST || rootEnv.VITE_MFE_BASE_URL || process.env.URL,
	) || 'http://localhost:5000';
	const remotes = isDevelopmentServer
		? {}
		: {
				auth_mfe: `${remoteBase}/auth-mfe/assets/remoteEntry.js`,
				admin_mfe: `${remoteBase}/admin-mfe/assets/remoteEntry.js`,
				application_mfe: `${remoteBase}/application-mfe/assets/remoteEntry.js`,
			};

	return {
		envDir: '..',
		resolve: {
			alias: isDevelopmentServer
				? [
						{ find: 'auth_mfe', replacement: path.resolve(workspaceRoot, 'auth-mfe/src') },
						{ find: 'admin_mfe', replacement: path.resolve(workspaceRoot, 'admin-mfe/src') },
						{ find: 'application_mfe', replacement: path.resolve(workspaceRoot, 'application-mfe/src') },
					]
				: [],
		},
		plugins: [
			react(),
			federation({
				name: 'host_app',
				remotes,
				shared: [
					'react',
					'react-dom',
					'react-router-dom',
					'react-redux',
				],
			}),
		],
		server: {
			port: 5000,
			strictPort: true,
			host: true,
			fs: { allow: [workspaceRoot] },
		},
		build: {
			target: 'esnext',
			cssTarget: 'safari14',
			minify: false,
			modulePreload: false,
		},
	};
});
