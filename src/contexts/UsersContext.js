import { createContext, useEffect, useState } from 'react';

export const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    let url = 'https://dummyjson.com/users';

    if (search.trim()) {
      url = `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error();
        }

        return res.json();
      })
      .then((data) => {
        setUsers(data.users || []);
        setLoading(false);
      })
      .catch(() => {
        setUsers([]);
        setError('Не удалось загрузить пользователей.');
        setLoading(false);
      });
  }, [search]);

  return (
    <UsersContext.Provider value={{ users, search, setSearch, loading }}>
      {children}
    </UsersContext.Provider>
  );
}
