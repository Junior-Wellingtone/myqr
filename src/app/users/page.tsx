'use client'

import {useEffect, useState} from "react";

interface user {
    id: number;
    email: string;
    user_name: string;
    phone_number: string;
}

export default function usersPage() {
    const [users, setUsers] = useState<user[]>([]);

    useEffect(() => {
        const getUsers = async () => {
            const response = await fetch('/api/users');
            const json = await response.json();
            console.log(json);
            setUsers(json.users);
        }
        getUsers()
    },[])

    return (

      <div>
          <h1>
              Users
          </h1>
          <div>
              {users.map((user) => (
                  <div key={user.id}>
                      <h1>{user.user_name}</h1>
                      <p>{user.email}</p>
                  </div>
              ))}

          </div>
      </div>
    );
}