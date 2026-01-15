"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();
      setUsers(data.users);
      console.log(data.users);
    }
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Users Page</h1>
      <h6>{users.length} </h6>
      <ul>
        {users.map((user) => {
          return (
            <Link href={`/users/${user.id}`} key={user.id}>
             <div><h4>{user.firstName} {user.lastName}</h4></div> 
            </Link>
          );
        })}
      </ul>
    </div>
  );
}
