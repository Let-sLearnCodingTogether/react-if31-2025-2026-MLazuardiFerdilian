export default function UserProfile({
  avatar = "public/images/6.jpg",
  username = "Tanpa Nama",
  email = "Tanpa Email"
}) {
  return (
    <div className="flex items-center space-x-3">
      <img src={avatar} className="rounded-full size-10" alt={username} />
      <div>
        <div className="font-bold capitalize">{username}</div>
        <div className="text-xs italic">{email}</div>
      </div>
    </div>
  );
}
