export type DropDownProps = {
  label?: string;
  width?: string;
  placeholder?: string;
  multiple?: boolean;
  value: string[]; // всегда массив
  onChange: (value: string[]) => void; // always array
  options: { label: string; value: string }[];
  quickActions?: boolean;
};
