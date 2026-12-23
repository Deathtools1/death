const FILES = {
  typescript: 'typescript',
  javascript: 'javascript',
  python: 'python',
  golang: 'go',
  html: 'html5',
  css: 'css',
  react: 'react',
  nextjs: 'nextdotjs',
  tailwind: 'tailwindcss',
  nodejs: 'nodedotjs',
  git: 'git',
  github: 'github',
  linux: 'linux',
  pm2: 'pm2',
  docker: 'docker',
}

export default function StackIcon({ name }) {
  const file = FILES[name]
  if (!file) return null
  return <img src={`/stack/${file}.svg`} alt="" />
}
