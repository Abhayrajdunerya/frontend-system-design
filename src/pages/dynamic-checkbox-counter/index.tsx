import { useState } from "react";
import Layout from "../../components/layout";

/**
 *  Dynamic checkbox counter
 *  Display 4 checkboxes with different names and a button named selectall
 *  User can select each checkbox 
 *  Select all button click will check all checkboxes
 *  Button should be disabled once all checkboxes are selected.
 *  Display selected checkboxes count and names in ui
 */

type CheckboxState = {
  label: string;
  id: string;
};

const ITEMS: CheckboxState[] = [
  { label: "Checkbox 1", id: "1" },
  { label: "Checkbox 2", id: "2" },
  { label: "Checkbox 3", id: "3" },
  { label: "Checkbox 4", id: "4" },
];

const DynamicCheckboxCounterPage = () => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const { id, checked } = e.target;
    setSelectedIds((prev) => {
      const next = new Set(prev);

      if (checked) next.add(id);
      else next.delete(id);

      return next;
    });
  };

  const allSelected = selectedIds.size === ITEMS.length;

  const handleAll = () => {
    if (allSelected) setSelectedIds(new Set());
    else setSelectedIds(new Set(ITEMS.map((item) => item.id)));
  };

  return (
    <Layout className="flex flex-col items-center justify-center">
      <div className="flex flex-col gap-4 w-fit">
        <div className="">Selected: {selectedIds.size}</div>
        {ITEMS.map((item) => (
          <label htmlFor={item.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              key={item.id}
              id={item.id}
              checked={selectedIds.has(item.id)}
              onChange={handleChange}
            />
            <span>{item.label}</span>
          </label>
        ))}
        <button
          className="bg-slate-800 h-8 text-white cursor-pointer disabled:cursor-not-allowed"
          onClick={handleAll}
          disabled={ITEMS.length === 0}
        >
          {allSelected ? "Deselect" : "Select"} All
        </button>
      </div>
    </Layout>
  );
};

export default DynamicCheckboxCounterPage;
