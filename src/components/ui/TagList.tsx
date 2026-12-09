import "./TagList.css";

interface TagListProps {
    items: readonly string[];
    size?: "regular" | "small";
}

export function TagList({ items, size = "regular" }: TagListProps) {
    return (
        <ul className={size === "small" ? "tags tags--small" : "tags"}>
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}
