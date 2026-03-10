import React, { useContext, useMemo, useState } from 'react';
import UserCard from '../components/UserCard';
import { UsersContext } from '../contexts/UsersContext';

function UsersPage() {
  const { users, search, setSearch, loading } = useContext(UsersContext);
  const [maxAge, setMaxAge] = useState('');

  const filteredUsers = useMemo(() => {
    if (!maxAge) {
      return users;
    }

    return users.filter((user) => user.age <= Number(maxAge));
  }, [users, maxAge]);

  return (
    <section className="catalog">
      <h2 className="catalog_title">Каталог пользователей</h2>

      <div className="catalog_controls">
        <input
          className="catalog_input"
          type="text"
          placeholder="Поиск по имени"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          className="catalog_input"
          type="number"
          placeholder="Максимальный возраст"
          value={maxAge}
          onChange={(e) => setMaxAge(e.target.value)}
        />
      </div>

      {loading && <div className="catalog_state catalog_state_loading">Загрузка пользователей...</div>}
      {!loading && filteredUsers.length === 0 && (
        <div className="catalog_state">Пользователи не найдены</div>
      )}

      {!loading && filteredUsers.length > 0 && (
        <div className="catalog_grid">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}

export default UsersPage;
