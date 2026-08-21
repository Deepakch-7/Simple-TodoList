const Todoitem = (props) => {
  const { todoitem, onDelete } = props;
  const { id, title } = todoitem;
  const onDeleting = () => {
    onDelete(id);
  };
  return (
    <li>
      <p>{title}</p>
      <button type="button" onClick={onDeleting}>
        Delete
      </button>
    </li>
  );
};

export default Todoitem;
