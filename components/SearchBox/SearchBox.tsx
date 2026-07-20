import css from './SearchBox.module.css';

type SearchBoxProps = {
  onChange: (value: string) => void;
};

export default function SearchBox(props: SearchBoxProps) { 
    const { onChange } = props;
    
    return (
        <input
  className={css.input}
  type="text"
  placeholder="Search notes"
  onChange={(e) => onChange(e.target.value)}
 />
    )
}