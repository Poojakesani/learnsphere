import posts from "../data/posts";
import PostCard from "../components/PostCard";

function Community() {
  return (
    <div className="community-page">
      <h1>Community Feed</h1>

      <div className="posts-list">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            user={post.user}
            message={post.message}
            date={post.date}
          />
        ))}
      </div>
    </div>
  );
}

export default Community;
