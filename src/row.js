export default function Row({ item, onDelete }) {
  return (
    <li>
      {item.description}
      <button className="delete-button" onClick={() => onDelete(item.id)}>
        Delete
      </button>
    </li>
  );
}