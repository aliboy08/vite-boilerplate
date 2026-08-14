import mkcert from 'vite-plugin-mkcert';
// import main_entrypoints from './vite-entrypoints.json';
// export const vite_port = 5173;

export default {
	build: {
		manifest: true,
		rollupOptions: {
			input: {
				main: 'src/main.js',
			},
		},
	},
	server: {
		// host: '0.0.0.0',
		https: true,
		cors: true,
		// origin: `https://localhost:${vite_port}`,
		// hmr: {
		// 	host: 'localhost',
		// 	protocol: 'wss',
		// 	port: vite_port,
		// },
	},
	plugins: [
		mkcert(),
	],
	css: {
		preprocessorOptions: {
			scss: {
				api: 'modern-compiler',
			},
		},
	},
	resolve: {
		alias: {
			src: '/src',
		},
	},
};