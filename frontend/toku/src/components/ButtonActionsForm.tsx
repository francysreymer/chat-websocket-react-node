interface ButtonActionsFormProps {
  onAddClick: () => void;
}

function ButtonActionsForm({ onAddClick }: ButtonActionsFormProps) {
  return (
    <>
      <button type="button" onClick={onAddClick}>
        Add
      </button>
    </>
  );
}

export default ButtonActionsForm;
