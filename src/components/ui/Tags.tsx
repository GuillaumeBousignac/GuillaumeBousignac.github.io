interface TagsProps {
  items: string[];
  className?: string | undefined;
  tagClassName?: string | undefined;
}

export function Tags({ items, className = '', tagClassName = '' }: TagsProps) {
  return (
    <ul className={`tags ${className}`}>
      {items.map((item) => (
        <li key={item} className={`tag ${tagClassName}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
