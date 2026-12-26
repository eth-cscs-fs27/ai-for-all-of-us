import { SOON, type Block } from '../data/workshop';
import { linkProps } from '../lib/links';

/** Every published link of the blocks, under the title of its block. */
export function Materials({ blocks }: { blocks: Block[] }) {
  return (
    <div>
      {blocks.map((block) => {
        const links = block.links.filter((link) => link.url !== SOON);
        if (links.length === 0) return null;
        return (
          <div className="resgroup" key={block.title}>
            <h3 className="resgroup__title">
              {block.label}: {block.title}
            </h3>
            <ul className="reslist">
              {links.map((link) => {
                const { isFile, ...props } = linkProps(link.url);
                return (
                  <li key={link.label}>
                    <a className="reslink" {...props}>
                      <span>
                        {link.label}
                        {link.note && <span className="reslink__note">{link.note}</span>}
                      </span>
                      <span className="reslink__arrow" aria-hidden="true">
                        {isFile ? '↓' : '↗'}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
