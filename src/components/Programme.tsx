import { SOON, type Block, type MaterialLink } from '../data/workshop';
import { linkProps } from '../lib/links';

/** A link in the colour of its kind, or a grey "Soon". */
function LinkChip({ link }: { link: MaterialLink }) {
  if (link.url === SOON) {
    return (
      <span className="lchip lchip--soon">
        {link.label}
        <span className="lchip__soon">Soon</span>
      </span>
    );
  }
  const { isFile, ...props } = linkProps(link.url);
  return (
    <a className={`lchip lchip--${link.kind}`} {...props}>
      {link.kind === 'example' && <span className="lchip__pre">Example:</span>}
      {link.label}
      <span className="lchip__ext" aria-hidden="true">
        {isFile ? '↓' : '↗'}
      </span>
    </a>
  );
}

export function Programme({ blocks }: { blocks: Block[] }) {
  return (
    <div className="schedule">
      {blocks.map((block) => (
        <div className="srow" key={block.title}>
          <div className="srow__label">{block.label}</div>
          <div className="srow__body">
            <h3 className="srow__title">{block.title}</h3>
            {block.text && <p className="srow__text">{block.text}</p>}
            <div className="srow__links">
              {block.links.map((link) => (
                <LinkChip key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
