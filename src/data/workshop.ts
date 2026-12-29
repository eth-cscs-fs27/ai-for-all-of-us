/**
 * Everything the page shows. New material is one entry in the `links` of its
 * block: it appears as a chip on the block's row and, with its note, under
 * Materials.
 */

export type LinkKind = 'slides' | 'viz' | 'exercise' | 'example' | 'page';

export interface MaterialLink {
  label: string;
  /** SOON while the material is not published: a grey chip, and no entry under Materials. */
  url: string;
  /** Decides the colour of the chip; `page` is an official page of somebody else. */
  kind: LinkKind;
  /** One line under the entry in Materials. */
  note?: string;
}

export interface Block {
  /** What stands in front of the row: "Block 1", later perhaps a time. */
  label: string;
  title: string;
  text?: string;
  links: MaterialLink[];
}

/** Placeholder for material that is not published yet. */
export const SOON = '#';

/** A PDF of this site: public/slides/<file>. */
export const deck = (file: string): string => `${import.meta.env.BASE_URL}slides/${file}`;

/** A page of this site: public/viz/<name>/index.html. */
export const viz = (name: string): string => `${import.meta.env.BASE_URL}viz/${name}/index.html`;

/** A notebook of this repository, public/exercises/<file>, opened in Google Colab from `main`. */
export const colab = (file: string): string =>
  `https://colab.research.google.com/github/eth-cscs-fs27/ai-for-all-of-us/blob/main/public/exercises/${file}`;

export const WORKSHOP = {
  title: 'AI for All of Us',
  eyebrow: 'ETH Zürich · CSCS · Spring 2027',
  lead: 'How AI and LLMs work, how to use AI safely, how to develop your own things with it, and where it is heading.',
  dateISO: '2027-02-22',
  date: 'Monday 22 February 2027',
  time: 'To be announced',
  place: 'To be announced',
  lecturer: 'Carlos Cotrini',
  url: 'https://eth-cscs-fs27.github.io/ai-for-all-of-us/',
};

const slidesSoon: MaterialLink = { label: 'Slides', url: SOON, kind: 'slides' };

export const blocks: Block[] = [
  {
    label: 'Block 1',
    title: 'How does AI work?',
    text: 'Gradient descent in its simplest form: how a machine learns from its mistakes. Then a language model of six words.',
    links: [
      {
        label: 'Turn the knobs',
        url: viz('gradient-descent'),
        kind: 'viz',
        note: 'Turn a knob and watch the loss: from the square root of 47 over the prices in a bakery to a small neural network.',
      },
      {
        label: 'Cats sleep quietly',
        url: viz('language-model'),
        kind: 'viz',
        note: 'A very small language model: two numbers for every word, one matrix, and how it learns from eight sentences.',
      },
    ],
  },
  {
    label: 'Block 2',
    title: 'How do LLMs work?',
    text: 'A large language model (LLM) writes a text word by word. First a small one made of five sentences, then a real one.',
    links: [
      {
        label: 'My cat likes me',
        url: viz('how-llms-work'),
        kind: 'viz',
        note: 'Five sentences become three folders with a roulette in each: open a folder, spin, write the next word. Then a computer takes their place.',
      },
    ],
  },
  {
    label: 'Block 3',
    title: 'How to use AI safely',
    text: 'The rules of ETH Zürich and CSCS on what you may put into an AI tool.',
    links: [
      slidesSoon,
      {
        label: 'AI tools at ETH Zürich',
        url: 'https://unlimited.ethz.ch/en/help/apps/ai-tools-at-eth-zurich',
        kind: 'page',
        note: 'Which tools are approved, and for which data. A page of ETH IT Services.',
      },
      {
        label: 'ETH guidelines for the safe use of AI',
        url: 'https://ethz.ch/staffnet/en/news-and-events/internal-news/archive/2025/09/new-guidelines-for-the-safe-use-of-ai-at-eth-zurich.html',
        kind: 'page',
        note: 'The guide and the flyer of September 2025.',
      },
      {
        label: 'Classification system of ETH Zürich',
        url: 'https://ethz.ch/staffnet/en/service/information-security/classification.html',
        kind: 'page',
        note: 'What counts as public, internal, confidential and strictly confidential.',
      },
    ],
  },
  {
    label: 'Block 4',
    title: 'How to use AI to develop your own things',
    text: 'Loop engineering: an AI tries, is checked, and tries again until it passes. Introduction to Claude Code.',
    links: [
      {
        label: 'The sketching loop',
        url: viz('sketching-loop'),
        kind: 'viz',
        note: 'Four requests to an AI: tests, a first sketch, a script that tests it, and a loop that repeats until all the tests pass.',
      },
    ],
  },
  {
    label: 'Block 5',
    title: 'The future of AI, and how to stay up to date',
    links: [
      {
        label: 'Slides: 1,580 AI Authors',
        url: deck('future-of-ai.pdf'),
        kind: 'slides',
        note: 'What AI researchers expected in December 2024: automation of labour, milestones, outcomes and risk.',
      },
    ],
  },
];
