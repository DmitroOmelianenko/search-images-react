import { useState } from 'react';

export default function Searchbar({ onSubmit }) {
  const [value, setValue] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (value === '') return;
    onSubmit(value);
    setValue('');
  };

  return (
    <header className="searchbar">
      <form className="form" onSubmit={handleSubmit}>
        <button type="submit" className="button">
          Search
        </button>

        <input
          className="input"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Search images and photos"
        />
      </form>
    </header>
  );
}
