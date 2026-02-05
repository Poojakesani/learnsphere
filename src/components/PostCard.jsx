function PostCard({ user, message, date }) {
  return (
    <div className="post-card">
      <h4>{user}</h4>
      <p>{message}</p>
      <small>{date}</small>
    </div>
  );
}

export default PostCard;
