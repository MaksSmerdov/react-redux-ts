import * as React from "react";
import {useTypedSelector} from "../hooks/useTypedSelector.ts";
import {useEffect} from "react";
import {useActions} from "../hooks/useActions.ts";

export const UserList: React.FC = () => {
  const {users, error, loading} = useTypedSelector(state => state.user)
  const {fetchUsers} = useActions()

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          {user.username}
        </div>
      ))}

    </div>
  )
}

export default UserList;