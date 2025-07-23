interface PickupLine {
  id: string;
  text: string;
  category: 'smooth' | 'funny' | 'cheesy' | 'classic';
}

const pickupLines: PickupLine[] = [
  // Smooth lines
  {
    id: '1',
    text: "Do you have a map? Because I just got lost in your eyes.",
    category: 'smooth',
  },
  {
    id: '2',
    text: "Are you a magician? Because every time I look at you, everyone else disappears.",
    category: 'smooth',
  },
  {
    id: '3',
    text: "If you were a vegetable, you'd be a cute-cumber.",
    category: 'smooth',
  },
  {
    id: '4',
    text: "Do you have a name, or can I call you mine?",
    category: 'smooth',
  },
  {
    id: '5',
    text: "Are you made of copper and tellurium? Because you're Cu-Te.",
    category: 'smooth',
  },

  // Funny lines
  {
    id: '6',
    text: "Are you a parking ticket? Because you've got 'fine' written all over you.",
    category: 'funny',
  },
  {
    id: '7',
    text: "Do you work at Starbucks? Because I like you a latte.",
    category: 'funny',
  },
  {
    id: '8',
    text: "Are you a bank loan? Because you have my interest.",
    category: 'funny',
  },
  {
    id: '9',
    text: "Do you have a Band-Aid? I scraped my knee falling for you.",
    category: 'funny',
  },
  {
    id: '10',
    text: "Are you WiFi? Because I'm feeling a connection.",
    category: 'funny',
  },

  // Cheesy lines
  {
    id: '11',
    text: "Are you the sun? Because you light up my world.",
    category: 'cheesy',
  },
  {
    id: '12',
    text: "Do you believe in love at first sight, or should I walk by again?",
    category: 'cheesy',
  },
  {
    id: '13',
    text: "Are you a camera? Because every time I look at you, I smile.",
    category: 'cheesy',
  },
  {
    id: '14',
    text: "If beauty were time, you'd be an eternity.",
    category: 'cheesy',
  },
  {
    id: '15',
    text: "Are you a star? Because your beauty lights up the night.",
    category: 'cheesy',
  },

  // Classic lines
  {
    id: '16',
    text: "What's your sign? I want to make sure our stars align.",
    category: 'classic',
  },
  {
    id: '17',
    text: "Come here often?",
    category: 'classic',
  },
  {
    id: '18',
    text: "Can I buy you a drink?",
    category: 'classic',
  },
  {
    id: '19',
    text: "Is it hot in here, or is it just you?",
    category: 'classic',
  },
  {
    id: '20',
    text: "What's a nice person like you doing in a place like this?",
    category: 'classic',
  },
];

export const categories = ['smooth', 'funny', 'cheesy', 'classic'] as const;

export function getRandomLine(): PickupLine {
  const randomIndex = Math.floor(Math.random() * pickupLines.length);
  return pickupLines[randomIndex];
}

export function getLinesByCategory(category: string): PickupLine[] {
  return pickupLines.filter(line => line.category === category);
}

export function getLineById(id: string): PickupLine | undefined {
  return pickupLines.find(line => line.id === id);
}

export default pickupLines;