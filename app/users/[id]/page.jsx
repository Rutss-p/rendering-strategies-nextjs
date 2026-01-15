"use client";

import useSWR from "swr";
import { useParams, useRouter } from "next/navigation";

const fetcher = (...args) => fetch(...args).then(res => res.json());

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();

  const { data, error, isLoading } = useSWR( id ? `https://dummyjson.com/users/${id}` : null, fetcher);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load user data</div>;

  return (
    <div>
      <h2>{data.firstName} {data.lastName}</h2>
      <p>Email: {data.email}</p>
      <button onClick={() => router.push("/users")}>
        Back to Users
      </button>
    </div>
  );
}
