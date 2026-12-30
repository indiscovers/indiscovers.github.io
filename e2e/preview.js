import { preview } from 'vite';

export default async function startPreview(config) {
  const { hostname, port } = new URL(config.projects[0].use.baseURL);
  const server = await preview({
    preview: { host: hostname, port: Number(port), strictPort: true },
  });
  return () => server.close();
}
