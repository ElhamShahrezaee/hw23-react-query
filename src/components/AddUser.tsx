import { useState, type FormEvent } from 'react';
import { useCreateUser } from '../hooks/useCreateUser';

export function AddUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const createUser = useCreateUser();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    createUser.mutate(
      { name: name.trim(), email: email.trim() },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  };

  return (
    <form className="add-user" onSubmit={handleSubmit} aria-label="Add user">
      <label className="add-user__label">
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="add-user__input"
          placeholder="Name"
          required
        />
      </label>
      <label className="add-user__label">
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="add-user__input"
          placeholder="Email"
          required
        />
      </label>
      <button
        type="submit"
        className="add-user__submit"
        disabled={createUser.isPending}
      >
        {createUser.isPending ? 'Adding…' : 'Add user'}
      </button>
      {createUser.isError && (
        <p className="add-user__error" role="alert">
          {createUser.error?.message ?? 'Failed to add user'}
        </p>
      )}
    </form>
  );
}
