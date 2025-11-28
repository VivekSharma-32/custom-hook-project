import useToggle from "./hooks/useToggle";

const ToggleText = () => {
  const [isOpen, toggleOpen] = useToggle();
  const [isTest, toggleTest] = useToggle();

  return (
    <>
      <div>
        <button onClick={toggleOpen}>Toggle</button>
        {isOpen && <p>The text is now visible!</p>}
      </div>

      <div>
        <button onClick={toggleTest}>Toggle Test</button>
        {isTest && <p>Hey, you are ready for react profile</p>}
      </div>
    </>
  );
};

export default ToggleText;
