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
  `https://colab.research.google.com/github/eth-cscs-fs27/NONTECH-PAGE/blob/main/public/exercises/${file}`;

export const WORKSHOP = {
  title: 'AI for non-technical people',
  eyebrow: 'ETH Zürich · CSCS · Spring 2027',
  lead: 'How AI works, how to use it safely, how to develop your own things with it, and where it is heading.',
  dateISO: '2027-02-22',
  date: 'Monday 22 February 2027',
  time: 'To be announced',
  place: 'To be announced',
  lecturer: 'Carlos Cotrini',
  url: 'https://eth-cscs-fs27.github.io/NONTECH-PAGE/',
};

const slidesSoon: MaterialLink = { label: 'Slides', url: SOON, kind: 'slides' };

export const blocks: Block[] = [
  {
    label: 'Block 1',
    title: 'How does AI work?',
    text: 'Gradient descent in its simplest form: how a machine learns from its mistakes.',
    links: [slidesSoon],
  },
  {
    label: 'Block 2',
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
    label: 'Block 3',
    title: 'How to use AI to develop your own things',
    text: 'Loop engineering: an AI tries, is checked, and tries again until it passes. Introduction to Claude Code.',
    links: [slidesSoon],
  },
  {
    label: 'Block 4',
    title: 'The future of AI, and how to stay up to date',
    links: [slidesSoon],
  },
];

export const optionalBlocks: Block[] = [
  {
    label: 'Optional',
    title: 'How language models, reasoning models and agents work',
    links: [slidesSoon],
  },
  {
    label: 'Optional',
    title: 'Large-scale AI',
    links: [slidesSoon],
  },
];
