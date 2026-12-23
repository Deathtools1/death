import { LINKS } from './site'

export const COMMISSIONS = {
  lead: 'code commissions: discord bots, servers, python, golang, and websites.',
  stats: [
    { value: 'open', label: 'status' },
    { value: 'python', label: 'stack' },
    { value: 'discord', label: 'start' },
  ],
  clients: [
    { label: 'bloxify.services', href: LINKS.website },
    { label: '@death.codes', href: LINKS.tiktok },
    { label: 'discord.gg/rPUZ6f5CC', href: LINKS.discordService },
  ],
  services: [
    {
      title: 'discord bots',
      detail: 'custom bots, tickets, moderation, and automation.',
      icon: 'bot',
    },
    {
      title: 'servers',
      detail: 'full discord server setups and service communities.',
      icon: 'server',
    },
    {
      title: 'python & golang',
      detail: 'scripts, apis, backends, and custom tools.',
      icon: 'code',
    },
    {
      title: 'websites',
      detail: 'landing pages, service sites, and the business package.',
      icon: 'layers',
    },
  ],
  steps: [
    { title: 'brief', detail: 'you describe the job' },
    { title: 'quote', detail: 'we lock a price and timeline' },
    { title: 'build', detail: 'i start after we agree' },
    { title: 'handoff', detail: 'you get the code' },
  ],
  note: 'discord is the fastest way to start. email works too.',
  policies: [
    {
      title: 'discord first',
      detail: 'most work starts in dms on the service discord.',
      icon: 'chat',
    },
    {
      title: 'private work',
      detail: 'client code, secrets, and project details stay between us.',
      icon: 'eye',
    },
    {
      title: 'custom quotes',
      detail: 'scope sets the price after we talk through the job.',
      icon: 'wallet',
    },
  ],
  faq: [
    {
      question: 'How do we start?',
      answer:
        'Message me on Discord with what you need, any stack limits, a deadline if you have one, and a rough budget. I will reply with whether it fits and a quote.',
    },
    {
      question: 'What should I send you first?',
      answer:
        'A clear description of the bot, server, site, or script, links if it already exists, must-haves vs nice-to-haves, and any hard deadlines. Screenshots and examples help.',
    },
    {
      question: 'Will my code stay private?',
      answer:
        'Yes. Client code, secrets, and project details stay between us and do not go public.',
    },
    {
      question: "What's in the business package?",
      answer:
        'Discord services work: servers, bots, and the surrounding site or tools. We scope the pieces on Discord before anything starts.',
    },
    {
      question: 'Do you take python and golang work?',
      answer:
        'Yes. Bots, scripts, apis, and backend tools can be python, golang, or whatever the job actually needs.',
    },
    {
      question: 'Can I reach you by email?',
      answer: `Discord is fastest. Email also works at ${LINKS.email}.`,
    },
  ],
}
