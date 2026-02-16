import { useUsers } from '../hooks/useUsers';
import type { User } from '../services/user.service';

export function UserList() {
  const { data: users, isLoading, isError, error } = useUsers();

  if (isLoading) {
    return (
      <div className="user-list user-list--loading" role="status" aria-live="polite">
        Loading users…
      </div>
    );
  }

  if (isError) {
    return (
      <div className="user-list user-list--error" role="alert">
        Error loading users: {error?.message ?? 'Unknown error'}
      </div>
    );
  }

  if (!users?.length) {
    return (
      <div className="user-list user-list--empty">
        No users yet. Add one below.
      </div>
    );
  }

  return (
    <div className="user-list-wrapper">
      <ul className="user-list user-list--has-items" aria-label="Users list">
        {users.map((user: User) => (
          <li key={user.id} className="user-list__item">
            <span className="user-list__id">{user.id}</span>
            <span className="user-list__name">{user.name}</span>
            <span className="user-list__email">{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
