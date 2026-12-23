const CONFIG = {
  java: '26.4.1',
  bedrock: 'none',
  ip: 'play.duskfort.com',
  bedrockPort: '19132',
  discord: 'https://discord.gg/VnM8eUQxu2',
  donate: 'https://ko-fi.com/duskfort',
  admins: [
    { name: 'KC1508', title: 'Admin', job: 'Project Developer', covering: 'Community Manager (for now)', minecraft: '/staff/kc1508-minecraft.png', discord: '/staff/kc1508-discord.png', handle: 'kchaney1508' },
    { name: 'Open role', title: 'Admin', job: 'Community Manager' },
  ],
  mods: [
    { name: 'Open role', title: 'Mod' },
    { name: 'AuntieIzzy', title: 'Mod', minecraft: '/staff/auntieizzy-minecraft.png' },
    { name: 'Open role', title: 'Mod' },
  ],
  faq: [
    { question: 'What is Duskfort?', answer: 'A survival server. It is free to play.' },
    { question: 'Where do I start?', answer: 'At a random safe spot in the world. There is no shared spawn.' },
    { question: 'How do I set a home?', answer: 'Type /sethome, then /home to go back. You can have 5.' },
    { question: 'How do I get to a friend?', answer: 'Type /tpa and their name. They have to accept.' },
    { question: 'Can other players attack me?', answer: 'Only if you turn PvP on. Type /pvp to turn it on or off.' },
    { question: 'Can I claim land?', answer: 'Yes. Type /claim, or right-click two corners with a stick. Griefing and stealing are against the rules everywhere.' },
    { question: 'What are the rules?', answer: 'Type /rules in the game, or read them at duskfort.com/rules' },
    { question: 'How do I get help?', answer: 'Open a ticket or a ban appeal in our Discord: duskfort.com/discord' },
    { question: 'Can I donate?', answer: 'Yes, at duskfort.com/donate' },
  ],
  rules: [
    { heading: 'Chat', list: [
      { title: '1. Disrespect', text: 'No insults, bullying, threats or targeting anyone, including staff.' },
      { title: '2. Hate speech', text: 'No slurs or attacks on who someone is. Dodging the filter counts.' },
      { title: '3. Inappropriate content', text: 'Keep chat, builds, skins and names family-friendly.' },
      { title: '4. Spam or advertising', text: 'No flooding chat and no promoting other servers or Discords.' },
      { title: '5. Personal info, threats or unsafe contact with another player', text: "No sharing anyone's private info and no DDoS, hack or doxx threats. Adults may not pursue minors." },
    ] },
    { heading: 'Cheating', list: [
      { title: '6. Cheating (hacks, x-ray, macros, etc)', text: 'No hacked clients, x-ray, auto-clickers or macros. Only allowed mods.' },
      { title: '7. Bug abuse or duping', text: 'No using bugs or dupes for gain. Report them instead.' },
      { title: '8. Alt abuse or ban evasion', text: 'One account at a time. No using alts to get around a ban or gain an advantage.' },
    ] },
    { heading: 'Builds & PvP', list: [
      { title: '9. Griefing or stealing', text: "If it isn't yours, don't break it, change it or take from it, claimed or not." },
      { title: '10. Claim abuse or landscape eyesore', text: "Don't claim next to people to box them in. Clean up pillars, holes and junk builds." },
      { title: '11. Forcing PvP', text: "PvP is opt-in. No traps, lava, fall-damage or other tricks to kill people who didn't agree." },
    ] },
    { heading: 'Trading', list: [
      { title: '12. Scamming', text: 'Deliver what you promise in every trade and shop.' },
      { title: '13. Real-money trading', text: 'No selling items, money or accounts for real money. The official store is the only real-money option.' },
    ] },
    { heading: 'Server', list: [
      { title: '14. Building lag machine', text: 'No builds that lag the server. Farms need an off switch and must stay within the limits.' },
      { title: '15. Attempting to crash others', text: 'No trying to crash the server or other players.' },
      { title: '16. Ignoring Staff instructions', text: 'Follow staff instructions. Disagree by ticket, not in chat.' },
    ] },
    { heading: 'Punishments', list: [
      { title: 'Light: rules 1, 3, 4, 10 and 16', text: 'Warning, then a 1-day ban, a 7-day ban and a 30-day ban.' },
      { title: 'Medium: rules 9, 11, 12, 13 and 14', text: '1-day ban, then a 7-day ban, a 30-day ban and a permanent ban.' },
      { title: 'Severe: rules 2, 6, 7 and 8', text: '14-day ban, then a permanent ban.' },
      { title: 'Instant: rules 5 and 15', text: 'Permanent ban.' },
      { title: 'For every punishment', text: 'Griefed, stolen or duped items get rolled back. Paid ranks are never removed. Appeal by ticket.' },
    ] },
  ],
};
