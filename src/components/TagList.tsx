interface TagListProps {
  items: string[];
  label: string;
}

const TagList = ({ items, label }: TagListProps) => (
  <ul className="tag-list" aria-label={label}>
    {items.map((item) => (
      <li key={item} className="tag">
        {item}
      </li>
    ))}
  </ul>
);

export default TagList;
