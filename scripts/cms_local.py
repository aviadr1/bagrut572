"""A local Sveltia repository scoped to one temporary browser profile."""
SETUP = """async (files) => {
  const root = await navigator.storage.getDirectory();
  const put = async (path, text) => {
    const parts = path.split('/'); let dir = root;
    for (const p of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(p, { create: true });
    const w = await (await dir.getFileHandle(parts.at(-1), { create: true })).createWritable(); await w.write(text); await w.close();
  };
  await put('.git/HEAD', 'ref: refs/heads/main\\n'); await put('.git/config', '');
  for (const [k, v] of Object.entries(files)) await put(k, v);
}"""
READ = """async (path) => {
  const parts = path.split('/'); let dir = await navigator.storage.getDirectory();
  for (const p of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(p);
  return (await (await dir.getFileHandle(parts.at(-1))).getFile()).text();
}"""
