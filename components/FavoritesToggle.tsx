interface Props {
  value: boolean;
  onChange: (v: boolean) => void;
}

export default function FavoritesToggle({ value, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm cursor-pointer">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
      />
      Show Favorites Only
    </label>
  );
}
